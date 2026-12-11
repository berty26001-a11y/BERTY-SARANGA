import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  RotateCcw,
} from 'lucide-react';
import type { StoryBook } from '../data/stories';
import {
  BARTHES_ACTIVITIES,
  type BarthesReadingQuestion,
  type BarthesSignOption,
} from '../data/barthesActivities';

interface BarthesActivityViewProps {
  book: StoryBook;
  bestScore?: number;
  onSaveScore: (scorePercent: number) => void;
  onBackToBook: () => void;
  onOpenLibrary: () => void;
}

type StageId = 1 | 2 | 3 | 4;

const PapuaGeometricBand: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`w-full overflow-hidden select-none pointer-events-none ${className}`} aria-hidden="true">
    <svg
      viewBox="0 0 800 22"
      preserveAspectRatio="none"
      className="w-full h-3.5 sm:h-4 block"
    >
      <defs>
        <pattern id="papua-band-pattern" x="0" y="0" width="40" height="22" patternUnits="userSpaceOnUse">
          <rect width="40" height="22" fill="#291d16" />
          <polygon points="0,22 10,3 20,22" fill="#b45309" />
          <polygon points="20,22 30,3 40,22" fill="#9a3412" />
          <polygon points="10,22 20,6 30,22" fill="#3f6212" opacity="0.85" />
          <polygon points="20,4 25,11 20,18 15,11" fill="#fef3c7" />
          <circle cx="20" cy="11" r="1.8" fill="#1c1917" />
          <path d="M0 2 H40 M0 20 H40" stroke="#f59e0b" strokeWidth="1.2" opacity="0.7" />
        </pattern>
      </defs>
      <rect width="800" height="22" fill="url(#papua-band-pattern)" />
    </svg>
  </div>
);

const PapuaHonaiNokenEmblem: React.FC = () => (
  <svg
    viewBox="0 0 120 84"
    className="w-20 h-14 sm:w-24 sm:h-16 shrink-0 select-none pointer-events-none"
    aria-hidden="true"
  >
    <rect x="4" y="4" width="112" height="76" rx="12" fill="#2b1e16" />
    <rect x="8" y="8" width="104" height="68" rx="9" fill="none" stroke="#d97706" strokeWidth="1.4" strokeDasharray="4 3" />
    <path d="M12 64 L36 36 L58 54 L84 30 L108 64 Z" fill="#3f6212" opacity="0.55" />
    <path d="M40 64 L40 44 C40 31 50 22 60 20 C70 22 80 31 80 44 L80 64 Z" fill="#b45309" />
    <path d="M36 45 C42 26 51 18 60 16 C69 18 78 26 84 45 Z" fill="#d97706" />
    <path d="M46 27 L42 44 M54 20 L51 44 M60 18 L60 44 M66 20 L69 44 M74 27 L78 44" stroke="#78350f" strokeWidth="1.4" />
    <path d="M54 64 L54 51 C54 47 66 47 66 51 L66 64 Z" fill="#1c1917" />
    <polygon points="22,22 28,28 22,34 16,28" fill="#fef3c7" opacity="0.9" />
    <polygon points="98,22 104,28 98,34 92,28" fill="#fef3c7" opacity="0.9" />
    <polyline
      points="14,68 24,62 34,68 44,62 54,68 64,62 74,68 84,62 94,68 104,62"
      fill="none"
      stroke="#f59e0b"
      strokeWidth="1.6"
    />
  </svg>
);

interface ReadingQuestionListProps {
  questions: BarthesReadingQuestion[];
  answers: Record<string, string>;
  checked: boolean;
  onSelect: (questionId: string, optionId: string) => void;
}

const ReadingQuestionList: React.FC<ReadingQuestionListProps> = ({
  questions,
  answers,
  checked,
  onSelect,
}) => {
  return (
    <div className="space-y-5">
      {questions.map((q, idx) => {
        const chosenId = answers[q.id];
        return (
          <div
            key={q.id}
            className="p-4 sm:p-5 rounded-xl bg-[#f9f4eb] dark:bg-zinc-950/60 border border-amber-900/15 dark:border-amber-500/20 space-y-3"
          >
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-mono-num font-semibold text-amber-900 dark:text-amber-400">
                Bagian Bacaan 0{idx + 1}
              </p>
              <svg viewBox="0 0 48 10" className="w-10 h-2.5 opacity-60" aria-hidden="true">
                <polygon points="4,5 9,1 14,5 9,9" fill="#b45309" />
                <polygon points="19,5 24,1 29,5 24,9" fill="#9a3412" />
                <polygon points="34,5 39,1 44,5 39,9" fill="#3f6212" />
              </svg>
            </div>
            <blockquote className="font-book italic text-sm sm:text-[15px] text-stone-800 dark:text-zinc-200 leading-relaxed p-3.5 rounded-lg bg-[#fffdf9] dark:bg-zinc-900 border border-amber-900/15 dark:border-zinc-800">
              {q.excerpt}
            </blockquote>
            <p className="text-sm font-semibold text-stone-900 dark:text-zinc-100">{q.question}</p>

            <div className="space-y-2 pt-1">
              {q.options.map((opt) => {
                const isChosen = chosenId === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={checked}
                    onClick={() => onSelect(q.id, opt.id)}
                    className={`w-full p-3.5 rounded-lg border text-left text-sm transition-all cursor-pointer disabled:cursor-default ${
                      checked && isChosen
                        ? opt.isCorrect
                          ? 'border-emerald-500 bg-emerald-50/80 dark:bg-emerald-950/35 dark:border-emerald-700'
                          : 'border-rose-500 bg-rose-50/80 dark:bg-rose-950/35 dark:border-rose-700'
                        : isChosen
                          ? 'border-amber-700 dark:border-amber-500 bg-amber-50/60 dark:bg-zinc-800'
                          : 'border-stone-200 dark:border-zinc-700 bg-[#fffdf9] dark:bg-zinc-900 hover:border-amber-600/60'
                    }`}
                  >
                    <p className="text-stone-800 dark:text-zinc-100">{opt.text}</p>
                    {checked && isChosen && (
                      <div className="mt-2 pt-2 border-t border-stone-200/70 dark:border-zinc-700 flex items-start gap-2 text-xs">
                        {opt.isCorrect ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
                        ) : (
                          <AlertCircle className="w-4 h-4 text-rose-700 dark:text-rose-400 shrink-0 mt-0.5" />
                        )}
                        <span className="text-stone-700 dark:text-zinc-300">
                          <strong>{opt.isCorrect ? 'Benar: ' : 'Belum tepat: '}</strong>
                          {opt.feedback}
                        </span>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export const BarthesActivityView: React.FC<BarthesActivityViewProps> = ({
  book,
  bestScore,
  onSaveScore,
  onBackToBook,
  onOpenLibrary,
}) => {
  const activity = BARTHES_ACTIVITIES[book.id] ?? Object.values(BARTHES_ACTIVITIES)[0];

  const [stage, setStage] = useState<StageId>(1);

  const [denotativeAnswers, setDenotativeAnswers] = useState<Record<string, string>>({});
  const [stage1Checked, setStage1Checked] = useState<boolean>(false);

  const [connotativeAnswers, setConnotativeAnswers] = useState<Record<string, string>>({});
  const [stage2Checked, setStage2Checked] = useState<boolean>(false);

  const [selectedSignifiedId, setSelectedSignifiedId] = useState<string | null>(null);
  const [stage3SignifiedChecked, setStage3SignifiedChecked] = useState<boolean>(false);
  const [selectedMythId, setSelectedMythId] = useState<string | null>(null);
  const [stage3MythChecked, setStage3MythChecked] = useState<boolean>(false);

  const stage1CorrectCount = useMemo(() => {
    return activity.denotativeQuestions.filter((q) => {
      const chosenId = denotativeAnswers[q.id];
      return q.options.find((o) => o.id === chosenId)?.isCorrect;
    }).length;
  }, [activity.denotativeQuestions, denotativeAnswers]);

  const stage2CorrectCount = useMemo(() => {
    return activity.connotativeQuestions.filter((q) => {
      const chosenId = connotativeAnswers[q.id];
      return q.options.find((o) => o.id === chosenId)?.isCorrect;
    }).length;
  }, [activity.connotativeQuestions, connotativeAnswers]);

  const stage3CorrectCount = useMemo(() => {
    let count = 0;
    if (activity.signifiedOptions.find((o) => o.id === selectedSignifiedId)?.isCorrect) count += 1;
    if (activity.mythOptions.find((o) => o.id === selectedMythId)?.isCorrect) count += 1;
    return count;
  }, [activity.mythOptions, activity.signifiedOptions, selectedMythId, selectedSignifiedId]);

  const totalItems =
    activity.denotativeQuestions.length + activity.connotativeQuestions.length + 2; // 6
  const totalCorrect = stage1CorrectCount + stage2CorrectCount + stage3CorrectCount;
  const totalPercent = Math.round((totalCorrect / totalItems) * 100);

  const handleResetAll = () => {
    setStage(1);
    setDenotativeAnswers({});
    setStage1Checked(false);
    setConnotativeAnswers({});
    setStage2Checked(false);
    setSelectedSignifiedId(null);
    setStage3SignifiedChecked(false);
    setSelectedMythId(null);
    setStage3MythChecked(false);
  };

  const handleCompleteStage3 = () => {
    onSaveScore(totalPercent);
    setStage(4);
  };

  const selectedSignifiedOption: BarthesSignOption | undefined = activity.signifiedOptions.find(
    (o) => o.id === selectedSignifiedId
  );
  const selectedMythOption: BarthesSignOption | undefined = activity.mythOptions.find(
    (o) => o.id === selectedMythId
  );

  return (
    <div className="w-full flex-1 papua-canvas-pattern">
      <section className="w-full max-w-5xl mx-auto px-4 sm:px-8 py-6 sm:py-8">
        {/* Top Cultural Header */}
        <div className="rounded-2xl overflow-hidden bg-[#fffcf7] dark:bg-zinc-900 border border-amber-900/20 dark:border-amber-500/25 shadow-sm">
          <PapuaGeometricBand />
          <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start sm:items-center gap-4">
              <div className="hidden sm:block">
                <PapuaHonaiNokenEmblem />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-amber-900/80 dark:text-amber-300/90 font-medium">
                  <span>Uji Pemahaman Isi &amp; Pesan Cerita</span>
                  <span aria-hidden="true">·</span>
                  <span className="truncate max-w-xs text-stone-600 dark:text-zinc-400">
                    {book.title}
                  </span>
                  {typeof bestScore === 'number' && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-num text-amber-700 dark:text-amber-400 font-semibold">
                        Nilai Terbaik: {bestScore}%
                      </span>
                    </>
                  )}
                </div>
                <h1 className="font-display text-2xl sm:text-3xl font-bold text-stone-900 dark:text-zinc-50 mt-1 [text-wrap:balance]">
                  Belajar Arti Cerita: {activity.symbolTitle}
                </h1>
              </div>
            </div>

            <button
              type="button"
              onClick={onBackToBook}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-amber-900/20 dark:border-zinc-700 bg-[#f9f4eb] dark:bg-zinc-800 text-xs sm:text-sm font-medium text-stone-800 dark:text-zinc-200 hover:bg-amber-100/70 dark:hover:bg-zinc-700 transition-colors cursor-pointer self-start sm:self-auto shrink-0 whitespace-nowrap"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Kembali ke Buku</span>
            </button>
          </div>
        </div>

        {/* Stage Stepper */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-5 p-1.5 rounded-xl bg-[#ebe0cf] dark:bg-zinc-900 border border-amber-900/15 dark:border-zinc-800">
          {[
            { id: 1 as StageId, label: '01. Arti Langsung (Denotatif)' },
            { id: 2 as StageId, label: '02. Arti Kiasan (Konotatif)' },
            { id: 3 as StageId, label: '03. Peta Pesan Cerita' },
            { id: 4 as StageId, label: '04. Hasil Nilaimu' },
          ].map((item) => {
            const isActive = stage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  if (item.id === 4 && !(stage3SignifiedChecked && stage3MythChecked)) return;
                  setStage(item.id);
                }}
                disabled={item.id === 4 && !(stage3SignifiedChecked && stage3MythChecked)}
                className={`px-3 py-2 rounded-lg text-xs font-medium text-left sm:text-center transition-colors truncate ${
                  isActive
                    ? 'bg-[#fffcf7] dark:bg-zinc-800 text-amber-950 dark:text-amber-300 shadow-xs font-semibold'
                    : 'text-stone-700 dark:text-zinc-400 hover:text-stone-900 dark:hover:text-zinc-200'
                } disabled:opacity-45 cursor-pointer disabled:cursor-not-allowed`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Main Workspace Card */}
        <div className="mt-6 rounded-2xl overflow-hidden bg-[#fffcf7] dark:bg-zinc-900 border border-amber-900/20 dark:border-amber-500/25 shadow-sm">
          <div className="p-5 sm:p-8">
            {/* STAGE 1 */}
            {stage === 1 && (
              <div className="space-y-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-amber-800 dark:text-amber-400">
                    Tahap 1 · Arti Langsung (Denotatif)
                  </p>
                  <h2 className="font-display text-xl font-bold text-stone-900 dark:text-zinc-50 mt-1">
                    Baca Cerita dan Pilih Kejadian yang Langsung Tertulis
                  </h2>
                  <p className="mt-1.5 text-xs sm:text-sm text-stone-600 dark:text-zinc-400 leading-relaxed">
                    {activity.introSummary}
                  </p>
                </div>

                <ReadingQuestionList
                  questions={activity.denotativeQuestions}
                  answers={denotativeAnswers}
                  checked={stage1Checked}
                  onSelect={(questionId, optionId) =>
                    setDenotativeAnswers((prev) => ({ ...prev, [questionId]: optionId }))
                  }
                />

                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-amber-900/10 dark:border-zinc-800">
                  <div className="text-xs text-stone-600 dark:text-zinc-400">
                    {stage1Checked ? (
                      <span className="font-semibold text-stone-900 dark:text-zinc-100">
                        Skor Tahap 1:{' '}
                        <span className="font-mono-num">
                          {stage1CorrectCount} / {activity.denotativeQuestions.length}
                        </span>{' '}
                        benar
                      </span>
                    ) : (
                      <span>Pilih jawaban yang paling tepat, lalu tekan tombol periksa.</span>
                    )}
                  </div>

                  {!stage1Checked ? (
                    <button
                      type="button"
                      disabled={
                        Object.keys(denotativeAnswers).length < activity.denotativeQuestions.length
                      }
                      onClick={() => setStage1Checked(true)}
                      className="px-5 py-2.5 rounded-lg bg-amber-800 hover:bg-amber-900 dark:bg-amber-500 dark:hover:bg-amber-400 text-white dark:text-stone-950 text-sm font-semibold disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed transition-colors"
                    >
                      Periksa Jawabanmu
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setStage(2)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-amber-800 hover:bg-amber-900 dark:bg-amber-500 dark:hover:bg-amber-400 text-white dark:text-stone-950 text-sm font-semibold cursor-pointer transition-colors"
                    >
                      <span>Lanjut ke Tahap 2</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* STAGE 2 */}
            {stage === 2 && (
              <div className="space-y-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-amber-800 dark:text-amber-400">
                    Tahap 2 · Arti Kiasan &amp; Pesan Cerita (Konotatif)
                  </p>
                  <h2 className="font-display text-xl font-bold text-stone-900 dark:text-zinc-50 mt-1">
                    Baca Cerita dan Pilih Pesan Baik di Baliknya
                  </h2>
                  <p className="mt-1.5 text-xs sm:text-sm text-stone-600 dark:text-zinc-400 leading-relaxed">
                    Sekarang coba tebak pesan kebaikan atau arti kiasan yang ingin disampaikan oleh cerita ini.
                  </p>
                </div>

                <ReadingQuestionList
                  questions={activity.connotativeQuestions}
                  answers={connotativeAnswers}
                  checked={stage2Checked}
                  onSelect={(questionId, optionId) =>
                    setConnotativeAnswers((prev) => ({ ...prev, [questionId]: optionId }))
                  }
                />

                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-amber-900/10 dark:border-zinc-800">
                  <button
                    type="button"
                    onClick={() => setStage(1)}
                    className="px-4 py-2 rounded-lg border border-amber-900/20 dark:border-zinc-700 text-xs sm:text-sm font-medium text-stone-700 dark:text-zinc-300 cursor-pointer"
                  >
                    Kembali ke Tahap 1
                  </button>

                  {!stage2Checked ? (
                    <button
                      type="button"
                      disabled={
                        Object.keys(connotativeAnswers).length <
                        activity.connotativeQuestions.length
                      }
                      onClick={() => setStage2Checked(true)}
                      className="px-5 py-2.5 rounded-lg bg-amber-800 hover:bg-amber-900 dark:bg-amber-500 dark:hover:bg-amber-400 text-white dark:text-stone-950 text-sm font-semibold disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed transition-colors"
                    >
                      Periksa Jawabanmu
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setStage(3)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-amber-800 hover:bg-amber-900 dark:bg-amber-500 dark:hover:bg-amber-400 text-white dark:text-stone-950 text-sm font-semibold cursor-pointer transition-colors"
                    >
                      <span>Lanjut ke Tahap 3</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* STAGE 3 */}
            {stage === 3 && (
              <div className="space-y-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-amber-800 dark:text-amber-400">
                    Tahap 3 · Menyusun Peta Pesan Cerita
                  </p>
                  <h2 className="font-display text-xl font-bold text-stone-900 dark:text-zinc-50 mt-1">
                    Lengkapi Arti Langsung dan Pesan Kebaikan Cerita
                  </h2>
                </div>

                {/* Live Visual Flow Diagram framed with Papuan geometric top strip */}
                <div className="rounded-xl overflow-hidden border border-amber-900/20 dark:border-amber-500/25 bg-[#f9f4eb] dark:bg-zinc-950/60">
                  <PapuaGeometricBand />
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 p-4">
                    <div className="p-3.5 rounded-lg bg-[#fffdf9] dark:bg-zinc-900 border border-amber-900/15 dark:border-zinc-800">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-stone-500 dark:text-zinc-400">
                        1. {activity.signifierLabel}
                      </p>
                      <p className="mt-1.5 text-xs sm:text-sm text-stone-800 dark:text-zinc-100 leading-relaxed">
                        {activity.signifierDescription}
                      </p>
                    </div>

                    <div
                      className={`p-3.5 rounded-lg border transition-colors ${
                        selectedSignifiedOption
                          ? 'bg-[#fffdf9] dark:bg-zinc-900 border-sky-400 dark:border-sky-800'
                          : 'bg-amber-50/40 dark:bg-zinc-900/40 border-dashed border-amber-900/25 dark:border-zinc-700'
                      }`}
                    >
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-sky-700 dark:text-sky-400">
                        2. Arti Langsung
                      </p>
                      <p className="mt-1.5 text-xs sm:text-sm text-stone-700 dark:text-zinc-200 leading-relaxed">
                        {selectedSignifiedOption
                          ? selectedSignifiedOption.text
                          : 'Pilih jawaban A di bawah untuk melengkapi kotak ini.'}
                      </p>
                    </div>

                    <div
                      className={`p-3.5 rounded-lg border transition-colors ${
                        selectedMythOption
                          ? 'bg-[#fffdf9] dark:bg-zinc-900 border-amber-400 dark:border-amber-800'
                          : 'bg-amber-50/40 dark:bg-zinc-900/40 border-dashed border-amber-900/25 dark:border-zinc-700'
                      }`}
                    >
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-amber-800 dark:text-amber-400">
                        3. Pesan Kebaikan
                      </p>
                      <p className="mt-1.5 text-xs sm:text-sm text-stone-700 dark:text-zinc-200 leading-relaxed">
                        {selectedMythOption
                          ? selectedMythOption.text
                          : 'Selesaikan bagian A, lalu pilih pesan kebaikan pada bagian B.'}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Step 3A */}
                <div className="space-y-3 pt-2">
                  <h3 className="text-sm font-semibold text-stone-900 dark:text-zinc-100">
                    A. {activity.signifiedQuestion}
                  </h3>
                  <div className="space-y-2">
                    {activity.signifiedOptions.map((opt) => {
                      const chosen = selectedSignifiedId === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          disabled={stage3SignifiedChecked}
                          onClick={() => setSelectedSignifiedId(opt.id)}
                          className={`w-full p-3.5 rounded-xl border text-left text-sm transition-all cursor-pointer disabled:cursor-default ${
                            stage3SignifiedChecked && chosen
                              ? opt.isCorrect
                                ? 'border-emerald-500 bg-emerald-50/80 dark:bg-emerald-950/35 dark:border-emerald-700'
                                : 'border-rose-500 bg-rose-50/80 dark:bg-rose-950/35 dark:border-rose-700'
                              : chosen
                                ? 'border-amber-700 dark:border-amber-500 bg-amber-50/60 dark:bg-zinc-800'
                                : 'border-stone-200 dark:border-zinc-700 bg-[#fffdf9] dark:bg-zinc-900 hover:border-amber-600/60'
                          }`}
                        >
                          <p className="text-stone-800 dark:text-zinc-100">{opt.text}</p>
                          {stage3SignifiedChecked && chosen && (
                            <div className="mt-2 pt-2 border-t border-stone-200/70 dark:border-zinc-700 flex items-start gap-2 text-xs">
                              {opt.isCorrect ? (
                                <CheckCircle2 className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
                              ) : (
                                <AlertCircle className="w-4 h-4 text-rose-700 dark:text-rose-400 shrink-0 mt-0.5" />
                              )}
                              <span className="text-stone-700 dark:text-zinc-300">
                                <strong>{opt.isCorrect ? 'Benar: ' : 'Belum tepat: '}</strong>
                                {opt.feedback}
                              </span>
                            </div>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {!stage3SignifiedChecked && (
                    <button
                      type="button"
                      disabled={!selectedSignifiedId}
                      onClick={() => setStage3SignifiedChecked(true)}
                      className="px-4 py-2 rounded-lg bg-amber-800 dark:bg-zinc-100 text-white dark:text-stone-950 text-xs font-semibold disabled:opacity-40 cursor-pointer"
                    >
                      Periksa Bagian A
                    </button>
                  )}
                </div>

                {/* Step 3B */}
                {stage3SignifiedChecked && (
                  <div className="space-y-3 pt-4 border-t border-amber-900/10 dark:border-zinc-800">
                    <h3 className="text-sm font-semibold text-stone-900 dark:text-zinc-100">
                      B. {activity.mythQuestion}
                    </h3>
                    <div className="space-y-2">
                      {activity.mythOptions.map((opt) => {
                        const chosen = selectedMythId === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            disabled={stage3MythChecked}
                            onClick={() => setSelectedMythId(opt.id)}
                            className={`w-full p-3.5 rounded-xl border text-left text-sm transition-all cursor-pointer disabled:cursor-default ${
                              stage3MythChecked && chosen
                                ? opt.isCorrect
                                  ? 'border-emerald-500 bg-emerald-50/80 dark:bg-emerald-950/35 dark:border-emerald-700'
                                  : 'border-rose-500 bg-rose-50/80 dark:bg-rose-950/35 dark:border-rose-700'
                                : chosen
                                  ? 'border-amber-700 dark:border-amber-500 bg-amber-50/60 dark:bg-zinc-800'
                                  : 'border-stone-200 dark:border-zinc-700 bg-[#fffdf9] dark:bg-zinc-900 hover:border-amber-600/60'
                            }`}
                          >
                            <p className="text-stone-800 dark:text-zinc-100">{opt.text}</p>
                            {stage3MythChecked && chosen && (
                              <div className="mt-2 pt-2 border-t border-stone-200/70 dark:border-zinc-700 flex items-start gap-2 text-xs">
                                {opt.isCorrect ? (
                                  <CheckCircle2 className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
                                ) : (
                                  <AlertCircle className="w-4 h-4 text-rose-700 dark:text-rose-400 shrink-0 mt-0.5" />
                                )}
                                <span className="text-stone-700 dark:text-zinc-300">
                                  <strong>{opt.isCorrect ? 'Benar: ' : 'Belum tepat: '}</strong>
                                  {opt.feedback}
                                </span>
                              </div>
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {!stage3MythChecked && (
                      <button
                        type="button"
                        disabled={!selectedMythId}
                        onClick={() => setStage3MythChecked(true)}
                        className="px-4 py-2 rounded-lg bg-amber-800 dark:bg-zinc-100 text-white dark:text-stone-950 text-xs font-semibold disabled:opacity-40 cursor-pointer"
                      >
                        Periksa Bagian B
                      </button>
                    )}
                  </div>
                )}

                <div className="flex items-center justify-between pt-4 border-t border-amber-900/10 dark:border-zinc-800">
                  <button
                    type="button"
                    onClick={() => setStage(2)}
                    className="px-4 py-2 rounded-lg border border-amber-900/20 dark:border-zinc-700 text-xs sm:text-sm font-medium text-stone-700 dark:text-zinc-300 cursor-pointer"
                  >
                    Kembali ke Tahap 2
                  </button>

                  {stage3SignifiedChecked && stage3MythChecked && (
                    <button
                      type="button"
                      onClick={handleCompleteStage3}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-amber-800 hover:bg-amber-900 dark:bg-amber-500 dark:hover:bg-amber-400 text-white dark:text-stone-950 text-sm font-semibold cursor-pointer"
                    >
                      <span>Lihat Nilaimu</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* STAGE 4 */}
            {stage === 4 && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-amber-900/15 dark:border-zinc-800">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-emerald-800 dark:text-emerald-400">
                      Bagus! Kamu Sudah Selesai
                    </p>
                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-stone-900 dark:text-zinc-50 mt-1">
                      Hasil Uji Pemahaman
                    </h2>
                  </div>
                  <div className="px-5 py-3 rounded-xl bg-[#f9f4eb] dark:bg-zinc-800 border border-amber-900/20 dark:border-amber-500/30 text-left sm:text-right">
                    <p className="text-xs text-stone-500 dark:text-zinc-400">Nilai Kamu</p>
                    <p className="font-mono-num text-2xl font-bold text-amber-900 dark:text-amber-300">
                      {totalPercent}% ({totalCorrect}/{totalItems})
                    </p>
                  </div>
                </div>

                {/* Score Breakdown */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="p-4 rounded-xl border border-amber-900/15 dark:border-zinc-800 bg-[#f9f4eb] dark:bg-zinc-950/50">
                    <p className="text-xs text-stone-500 dark:text-zinc-400">
                      Tahap 1 · Arti Langsung
                    </p>
                    <p className="font-mono-num text-lg font-bold text-stone-900 dark:text-zinc-100 mt-1">
                      {stage1CorrectCount} / {activity.denotativeQuestions.length}
                    </p>
                  </div>
                  <div className="p-4 rounded-xl border border-amber-900/15 dark:border-zinc-800 bg-[#f9f4eb] dark:bg-zinc-950/50">
                    <p className="text-xs text-stone-500 dark:text-zinc-400">
                      Tahap 2 · Arti Kiasan
                    </p>
                    <p className="font-mono-num text-lg font-bold text-stone-900 dark:text-zinc-100 mt-1">
                      {stage2CorrectCount} / {activity.connotativeQuestions.length}
                    </p>
                  </div>
                  <div className="p-4 rounded-xl border border-amber-900/15 dark:border-zinc-800 bg-[#f9f4eb] dark:bg-zinc-950/50">
                    <p className="text-xs text-stone-500 dark:text-zinc-400">
                      Tahap 3 · Peta Pesan Cerita
                    </p>
                    <p className="font-mono-num text-lg font-bold text-stone-900 dark:text-zinc-100 mt-1">
                      {stage3CorrectCount} / 2
                    </p>
                  </div>
                </div>

                {/* Simple Takeaways */}
                <div className="space-y-3">
                  <h3 className="text-sm font-semibold text-stone-900 dark:text-zinc-100">
                    Ringkasan Pesan dari Cerita Ini
                  </h3>
                  <dl className="divide-y divide-amber-900/10 dark:divide-zinc-800 rounded-xl border border-amber-900/15 dark:border-zinc-800 overflow-hidden">
                    <div className="p-4 bg-[#fffdf9] dark:bg-zinc-900">
                      <dt className="text-xs font-semibold uppercase tracking-wider text-sky-700 dark:text-sky-400">
                        Arti Langsung (Denotatif)
                      </dt>
                      <dd className="mt-1 text-sm text-stone-700 dark:text-zinc-300">
                        {activity.takeawaySummary.denotasi}
                      </dd>
                    </div>
                    <div className="p-4 bg-[#fffdf9] dark:bg-zinc-900">
                      <dt className="text-xs font-semibold uppercase tracking-wider text-amber-800 dark:text-amber-400">
                        Arti Kiasan (Konotatif)
                      </dt>
                      <dd className="mt-1 text-sm text-stone-700 dark:text-zinc-300">
                        {activity.takeawaySummary.konotasi}
                      </dd>
                    </div>
                    <div className="p-4 bg-[#fffdf9] dark:bg-zinc-900">
                      <dt className="text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                        Pesan Kebaikan
                      </dt>
                      <dd className="mt-1 text-sm text-stone-700 dark:text-zinc-300">
                        {activity.takeawaySummary.mitos}
                      </dd>
                    </div>
                  </dl>
                </div>

                {/* Actions */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-amber-900/10 dark:border-zinc-800">
                  <button
                    type="button"
                    onClick={handleResetAll}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-amber-900/20 dark:border-zinc-700 text-xs sm:text-sm font-medium text-stone-700 dark:text-zinc-200 hover:bg-amber-50 dark:hover:bg-zinc-800 cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" aria-hidden="true" />
                    <span>Coba Lagi</span>
                  </button>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={onBackToBook}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-amber-900/20 dark:border-zinc-700 text-xs sm:text-sm font-medium text-stone-700 dark:text-zinc-200 hover:bg-amber-50 dark:hover:bg-zinc-800 cursor-pointer"
                    >
                      <BookOpen className="w-4 h-4" aria-hidden="true" />
                      <span>Kembali ke Cerita</span>
                    </button>
                    <button
                      type="button"
                      onClick={onOpenLibrary}
                      className="px-5 py-2.5 rounded-lg bg-amber-800 hover:bg-amber-900 dark:bg-amber-500 dark:hover:bg-amber-400 text-white dark:text-stone-950 text-xs sm:text-sm font-semibold cursor-pointer"
                    >
                      Pilih Cerita Lain
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
          <PapuaGeometricBand />
        </div>
      </section>
    </div>
  );
};
