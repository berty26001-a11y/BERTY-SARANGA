import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';
import { MsEdgeTTS, OUTPUT_FORMAT } from 'msedge-tts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function getCliPort(): number | undefined {
  const idx = process.argv.findIndex((arg) => arg === '--port' || arg.startsWith('--port='));
  if (idx === -1) return undefined;
  const arg = process.argv[idx];
  const raw = arg.includes('=') ? arg.split('=')[1] : process.argv[idx + 1];
  const parsed = Number(raw);
  return Number.isInteger(parsed) && parsed > 0 ? parsed : undefined;
}

const envPort = Number(process.env.PORT);
const nginxPort = Number(process.env.NGINX_PORT);
const defaultAppPort = Number(process.env.DEFAULT_APP_PORT) || 3000;
const PORT =
  getCliPort() ??
  (envPort && (!nginxPort || envPort !== nginxPort) ? envPort : defaultAppPort);

const builtDistDir = path.resolve(__dirname, 'dist');
const hasBuiltDist = fs.existsSync(path.join(builtDistDir, 'index.html'));
const isDevRunner =
  process.env.npm_lifecycle_event === 'dev' ||
  process.execArgv.some((arg) => arg.includes('tsx')) ||
  process.argv.some((arg) => arg.includes('tsx'));
const IS_PRODUCTION =
  process.env.NODE_ENV === 'production' || (hasBuiltDist && !isDevRunner);

type StorytellerVoice = 'Zephyr' | 'Kore' | 'Charon';

const GEMINI_STYLE_MAP: Record<StorytellerVoice, string> = {
  Zephyr:
    "Gentle, warm, affectionate Indonesian children's storybook narrator (ibu pendongeng) reading aloud to elementary students. Speak natural Bahasa Indonesia with melodic, soothing storytelling intonation, expressive warmth in quoted dialogue, and soft natural pauses at commas and periods—never stiff, flat, or robotic.",
  Kore:
    "Warm, friendly, expressive Indonesian children's storybook narrator (kakak pendongeng) reading aloud to kids. Speak natural Bahasa Indonesia with lively yet gentle storytelling intonation, clear cheerful expression in dialogue, and smooth natural pacing—never stiff or robotic.",
  Charon:
    "Calm, wise, warm-hearted Indonesian elder storyteller (kakek pendongeng) reading a cultural folktale to children. Speak natural Bahasa Indonesia with rich, soothing, unhurried intonation and gentle pauses—never stiff or robotic.",
};

const NEURAL_VOICE_MAP: Record<
  StorytellerVoice,
  { voiceName: string; rate: string; pitch: string }
> = {
  Zephyr: {
    voiceName: 'id-ID-GadisNeural',
    rate: '-8%',
    pitch: '+3%',
  },
  Kore: {
    voiceName: 'id-ID-GadisNeural',
    rate: '-4%',
    pitch: '+6%',
  },
  Charon: {
    voiceName: 'id-ID-ArdiNeural',
    rate: '-9%',
    pitch: '-4%',
  },
};

const DEFAULT_VOICE: StorytellerVoice = 'Zephyr';

function resolveVoice(input: unknown): StorytellerVoice {
  if (input === 'Zephyr' || input === 'Kore' || input === 'Charon') {
    return input;
  }
  return DEFAULT_VOICE;
}

// Lazily initialize Gemini TTS client only if GEMINI_API_KEY is configured.
let ttsAiInstance: GoogleGenAI | null = null;
function getGeminiTtsClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return null;
  if (!ttsAiInstance) {
    // speechMetadata and speechConfig require v1beta (SDK 3.0+ defaults to v1).
    ttsAiInstance = new GoogleGenAI({
      apiKey,
      apiVersion: 'v1beta',
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return ttsAiInstance;
}

interface CachedAudio {
  buffer: Buffer;
  contentType: 'audio/wav' | 'audio/mpeg';
}

const TTS_CACHE_LIMIT = 180;
const ttsAudioCache = new Map<string, CachedAudio>();
const inFlightSynthesis = new Map<string, Promise<CachedAudio>>();

function getCachedAudio(key: string): CachedAudio | undefined {
  const cached = ttsAudioCache.get(key);
  if (!cached) return undefined;
  ttsAudioCache.delete(key);
  ttsAudioCache.set(key, cached);
  return cached;
}

function setCachedAudio(key: string, entry: CachedAudio): void {
  if (ttsAudioCache.size >= TTS_CACHE_LIMIT) {
    const oldestKey = ttsAudioCache.keys().next().value;
    if (oldestKey) ttsAudioCache.delete(oldestKey);
  }
  ttsAudioCache.set(key, entry);
}

function normalizeStoryText(text: string): string {
  return text
    .replace(/[\u0000-\u001f\u007f]/g, ' ')
    .replace(/\s*—\s*/g, ', ')
    .replace(/\s*–\s*/g, ', ')
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

function escapeXmlForSsml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function splitIntoChunks(text: string, maxLen: number): string[] {
  const sentences = text
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);

  const chunks: string[] = [];
  let current = '';

  for (const sentence of sentences) {
    if (!current) {
      if (sentence.length <= maxLen) {
        current = sentence;
      } else {
        // Split overly long sentence along commas or spaces
        const words = sentence.split(/\s+/);
        for (const word of words) {
          if ((current + ' ' + word).trim().length > maxLen) {
            if (current) chunks.push(current);
            current = word;
          } else {
            current = current ? `${current} ${word}` : word;
          }
        }
      }
      continue;
    }

    if (`${current} ${sentence}`.length <= maxLen) {
      current = `${current} ${sentence}`;
    } else {
      chunks.push(current);
      current = sentence;
    }
  }

  if (current) chunks.push(current);
  return chunks.length > 0 ? chunks : [text];
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function synthesizeWithGemini(
  text: string,
  voiceName: StorytellerVoice
): Promise<Buffer | null> {
  const client = getGeminiTtsClient();
  if (!client) return null;

  const modelsToTry = ['gemini-3.8-flash-tts', 'gemini-3.8-flash-lite-tts'] as const;
  const stylePrompt = GEMINI_STYLE_MAP[voiceName];

  for (const model of modelsToTry) {
    try {
      const response = await client.models.generateContent({
        model,
        contents: [
          {
            role: 'user',
            parts: [
              {
                text,
                speechMetadata: {
                  style: stylePrompt,
                },
              },
            ],
          },
        ],
        config: {
          responseModalities: ['AUDIO'],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: {
                voiceName,
              },
            },
          },
        },
      });

      const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
      if (base64Audio) {
        return Buffer.from(base64Audio, 'base64');
      }
    } catch {
      // Try next model or fall through to natural neural storyteller TTS
    }
  }

  return null;
}

async function synthesizeSingleNeuralChunk(
  plainChunk: string,
  profile: { voiceName: string; rate: string; pitch: string }
): Promise<Buffer> {
  const safeXml = escapeXmlForSsml(plainChunk);
  const tts = new MsEdgeTTS({ connectionTimeoutMs: 15000, synthesisTimeoutMs: 30000 });

  try {
    await tts.setMetadata(
      profile.voiceName,
      OUTPUT_FORMAT.AUDIO_24KHZ_96KBITRATE_MONO_MP3
    );

    const { audioStream } = tts.toStream(safeXml, {
      rate: profile.rate,
      pitch: profile.pitch,
    });

    const chunks: Buffer[] = [];
    for await (const chunk of audioStream) {
      chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
    }

    const mp3Buffer = Buffer.concat(chunks);
    if (mp3Buffer.length === 0) {
      throw new Error('Data audio kosong dari layanan suara.');
    }
    return mp3Buffer;
  } finally {
    tts.close();
  }
}

async function synthesizeNeuralChunkWithRetry(
  plainChunk: string,
  profile: { voiceName: string; rate: string; pitch: string },
  attempts = 3
): Promise<Buffer> {
  let lastError: unknown;
  for (let i = 0; i < attempts; i++) {
    try {
      return await synthesizeSingleNeuralChunk(plainChunk, profile);
    } catch (err) {
      lastError = err;
      if (i < attempts - 1) {
        await sleep(250 * (i + 1));
      }
    }
  }
  throw lastError instanceof Error
    ? lastError
    : new Error('Gagal menghasilkan potongan audio.');
}

async function synthesizeWithNeuralStoryteller(
  text: string,
  voiceName: StorytellerVoice
): Promise<Buffer> {
  const profile = NEURAL_VOICE_MAP[voiceName];
  const normalized = normalizeStoryText(text);

  // Try continuous full-passage synthesis first for smooth cross-sentence intonation.
  try {
    return await synthesizeNeuralChunkWithRetry(normalized, profile, 2);
  } catch {
    // If a long single WebSocket stream dropped, fall back to sentence chunks.
    const sentenceChunks = splitIntoChunks(normalized, 180);
    const buffers: Buffer[] = [];
    for (const chunk of sentenceChunks) {
      const buf = await synthesizeNeuralChunkWithRetry(chunk, profile, 3);
      buffers.push(buf);
    }
    return Buffer.concat(buffers);
  }
}

async function synthesizeWithFallbackTts(text: string): Promise<Buffer> {
  const normalized = normalizeStoryText(text);
  const chunks = splitIntoChunks(normalized, 175);
  const buffers: Buffer[] = [];

  for (const chunk of chunks) {
    const url = new URL('https://translate.google.com/translate_tts');
    url.searchParams.set('ie', 'UTF-8');
    url.searchParams.set('q', chunk);
    url.searchParams.set('tl', 'id');
    url.searchParams.set('client', 'tw-ob');

    const response = await fetch(url.toString(), {
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
      },
    });
    if (!response.ok) {
      throw new Error(`Layanan suara cadangan mengembalikan status ${response.status}`);
    }
    const arrBuf = await response.arrayBuffer();
    if (arrBuf.byteLength === 0) {
      throw new Error('Data audio cadangan kosong.');
    }
    buffers.push(Buffer.from(arrBuf));
  }

  return Buffer.concat(buffers);
}

async function synthesizeStorytellerAudio(
  text: string,
  voiceName: StorytellerVoice
): Promise<CachedAudio> {
  const geminiWav = await synthesizeWithGemini(text, voiceName);
  if (geminiWav) {
    return { buffer: geminiWav, contentType: 'audio/wav' };
  }

  try {
    const neuralMp3 = await synthesizeWithNeuralStoryteller(text, voiceName);
    return { buffer: neuralMp3, contentType: 'audio/mpeg' };
  } catch (neuralErr) {
    console.warn(
      '[/api/tts] Neural storyteller fallback triggered:',
      neuralErr instanceof Error ? neuralErr.message : neuralErr
    );
    const fallbackMp3 = await synthesizeWithFallbackTts(text);
    return { buffer: fallbackMp3, contentType: 'audio/mpeg' };
  }
}

async function startServer(): Promise<void> {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  app.post('/api/tts', async (req: Request, res: Response) => {
    try {
      const rawText = typeof req.body?.text === 'string' ? req.body.text.trim() : '';
      if (!rawText) {
        res.status(400).json({ error: 'Teks bacaan tidak boleh kosong.' });
        return;
      }
      if (rawText.length > 2500) {
        res.status(400).json({ error: 'Teks bacaan terlalu panjang untuk sekali baca.' });
        return;
      }

      const voice = resolveVoice(req.body?.voice);
      const cacheKey = `${voice}:${rawText}`;

      const cached = getCachedAudio(cacheKey);
      if (cached) {
        res.setHeader('Content-Type', cached.contentType);
        res.setHeader('Cache-Control', 'public, max-age=86400');
        res.send(cached.buffer);
        return;
      }

      let pending = inFlightSynthesis.get(cacheKey);
      if (!pending) {
        pending = synthesizeStorytellerAudio(rawText, voice).finally(() => {
          inFlightSynthesis.delete(cacheKey);
        });
        inFlightSynthesis.set(cacheKey, pending);
      }

      const synthesized = await pending;
      setCachedAudio(cacheKey, synthesized);

      res.setHeader('Content-Type', synthesized.contentType);
      res.setHeader('Cache-Control', 'public, max-age=86400');
      res.send(synthesized.buffer);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Gagal memutar suara pendongeng.';
      console.error('[/api/tts] Error:', message);
      res.status(502).json({
        error: 'Layanan suara pendongeng sedang sibuk. Silakan coba lagi sebentar.',
      });
    }
  });

  if (!IS_PRODUCTION) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (req: Request, res: Response, next) => {
      if (req.path.startsWith('/api/')) {
        next();
        return;
      }
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server berjalan pada http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Gagal memulai server:', err);
  process.exit(1);
});
