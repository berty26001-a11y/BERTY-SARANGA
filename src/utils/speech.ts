// Expressive Indonesian children's storybook narration via /api/tts

export type StorytellerVoiceId = 'Zephyr' | 'Kore' | 'Charon';

export const STORYTELLER_VOICES: { id: StorytellerVoiceId; label: string }[] = [
  { id: 'Zephyr', label: 'Suara Ibu (Lembut & Hangat)' },
  { id: 'Kore', label: 'Suara Kakak (Ramah & Ceria)' },
  { id: 'Charon', label: 'Suara Kakek (Teduh & Tenang)' },
];

export interface NarrationCallbacks {
  voice?: StorytellerVoiceId;
  onStart?: () => void;
  onEnd?: () => void;
  onError?: (message: string) => void;
}

const CLIENT_AUDIO_CACHE_LIMIT = 40;
const audioUrlCache = new Map<string, string>();

let activeAudio: HTMLAudioElement | null = null;
let activeAbortController: AbortController | null = null;

function rememberAudioUrl(cacheKey: string, objectUrl: string): void {
  if (audioUrlCache.size >= CLIENT_AUDIO_CACHE_LIMIT) {
    const oldestKey = audioUrlCache.keys().next().value;
    if (oldestKey) {
      const oldestUrl = audioUrlCache.get(oldestKey);
      if (oldestUrl) URL.revokeObjectURL(oldestUrl);
      audioUrlCache.delete(oldestKey);
    }
  }
  audioUrlCache.set(cacheKey, objectUrl);
}

export function isSpeechSupported(): boolean {
  return typeof window !== 'undefined' && typeof Audio !== 'undefined';
}

export function stopNarration(): void {
  if (activeAbortController) {
    activeAbortController.abort();
    activeAbortController = null;
  }

  if (activeAudio) {
    activeAudio.onended = null;
    activeAudio.onerror = null;
    activeAudio.pause();
    activeAudio.currentTime = 0;
    activeAudio = null;
  }

  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

export async function speakIndonesian(
  text: string,
  callbacks?: NarrationCallbacks
): Promise<void> {
  if (!isSpeechSupported()) {
    callbacks?.onError?.('Perangkat ini belum mendukung pemutaran suara.');
    return;
  }

  const trimmed = text.trim();
  if (!trimmed) {
    callbacks?.onError?.('Tidak ada teks cerita untuk dibacakan.');
    return;
  }

  const voice: StorytellerVoiceId = callbacks?.voice ?? 'Zephyr';
  const cacheKey = `${voice}:${trimmed}`;

  stopNarration();

  const controller = new AbortController();
  activeAbortController = controller;

  try {
    let objectUrl = audioUrlCache.get(cacheKey);

    if (!objectUrl) {
      const response = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: trimmed, voice }),
        signal: controller.signal,
      });

      if (!response.ok) {
        let errorMessage = 'Suara pendongeng belum dapat diputar saat ini.';
        try {
          const data = (await response.json()) as { error?: string };
          if (data?.error) errorMessage = data.error;
        } catch {
          // Keep default Indonesian error message
        }
        if (controller.signal.aborted) return;
        callbacks?.onError?.(errorMessage);
        return;
      }

      const wavBlob = await response.blob();
      if (controller.signal.aborted) return;
      objectUrl = URL.createObjectURL(wavBlob);
      rememberAudioUrl(cacheKey, objectUrl);
    }

    if (controller.signal.aborted) return;

    const audio = new Audio(objectUrl);
    activeAudio = audio;

    audio.onended = () => {
      if (activeAudio === audio) {
        activeAudio = null;
      }
      callbacks?.onEnd?.();
    };

    audio.onerror = () => {
      if (activeAudio === audio) {
        activeAudio = null;
      }
      callbacks?.onError?.('Suara cerita gagal diputar. Silakan coba lagi.');
    };

    await audio.play();
    if (controller.signal.aborted) {
      audio.pause();
      return;
    }

    callbacks?.onStart?.();
  } catch (err) {
    if (controller.signal.aborted) return;
    const message =
      err instanceof Error && err.name === 'NotAllowedError'
        ? 'Klik tombol Bacakan Cerita sekali lagi untuk memutar suara.'
        : 'Gagal terhubung ke layanan suara pendongeng.';
    callbacks?.onError?.(message);
  } finally {
    if (activeAbortController === controller) {
      activeAbortController = null;
    }
  }
}
