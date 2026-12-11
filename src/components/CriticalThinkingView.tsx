import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Brain,
  CheckCircle2,
  RotateCcw,
} from 'lucide-react';
import type { StoryBook } from '../data/stories';
import {
  FACIONE_ACTIVITIES,
  type FacioneQuestion,
} from '../data/facioneActivities';

interface CriticalThinkingViewProps {
  book: StoryBook;
  books: StoryBook[];
  bestScore?: number;
  savedReflection?: string;
  savedReasons?: Record<string, string>;
  onSelectBook: (bookId: string) => void;
  onSaveResult: (
    scorePercent: number,
    reflectionText: string,
    reasonsByQuestion: Record<string, string>
  ) => void;
  onBackToBook: () => void;
  onOpenHome: () => void;
}

type StageId = 1 | 2 | 3 | 4;

const PapuaGeometricBand: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`w-full overflow-hidden select-none pointer-events-none ${className}`} aria-hidden="true">
    <svg viewBox="0 0 800 22" preserveAspectRatio="none" className="w-full h-3.5 sm:h-4 block">
      <defs>
        <pattern id="facione-papua-band" x="0" y="0" width="40" height="22" patternUnits="userSpaceOnUse">
          <rect width="40" height="22" fill="#291d16" />
          <polygon points="0,22 10,3 20,22" fill="#b45309" />
          <polygon points="20,22 30,3 40,22" fill="#9a3412" />
          <polygon points="10,22 20,6 30,22" fill="#3f6212" opacity="0.85" />
          <polygon points="20,4 25,11 20,18 15,11" fill="#fef3c7" />
          <circle cx="20" cy="11" r="1.8" fill="#1c1917" />
          <path d="M0 2 H40 M0 20 H40" stroke="#f59e0b" strokeWidth="1.2" opacity="0.7" />
        </pattern>
      </defs>
      <rect width="800" height="22" fill="url(#facione-papua-band)" />
    </svg>
  </div>
);

interface FacioneQuestionCardProps {
  questionData: FacioneQuestion;
  selectedOptionId?: string;
  reasonText: string;
  checked: boolean;
  onSelect: (optionId: string) => void;
  onReasonChange: (value: string) => void;
}

const FacioneQuestionCard: React.FC<FacioneQuestionCardProps> = ({
  questionData,
  selectedOptionId,
  reasonText,
  checked,
  onSelect,
  onReasonChange,
}) => {
  return (
    <div className="p-4 sm:p-5 rounded-xl bg-[#f9f4eb] dark:bg-zinc-950/60 border border-amber-900/15 dark:border-amber-500/20 space-y-3">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-amber-800 dark:text-amber-400">
          Latihan: {questionData.skill}
        </span>
        <svg viewBox="0 0 48 10" className="w-10 h-2.5 opacity-60" aria-hidden="true">
          <polygon points="4,5 9,1 14,5 9,9" fill="#b45309" />
          <polygon points="19,5 24,1 29,5 24,9" fill="#9a3412" />
          <polygon points="34,5 39,1 44,5 39,9" fill="#3f6212" />
        </svg>
      </div>

      <blockquote className="font-book italic text-sm sm:text-[15px] text-stone-800 dark:text-zinc-200 leading-relaxed p-3.5 rounded-lg bg-[#fffdf9] dark:bg-zinc-900 border border-amber-900/15 dark:border-zinc-800">
        {questionData.promptContext}
      </blockquote>

      <p className="text-sm font-semibold text-stone-900 dark:text-zinc-100">
        {questionData.question}
      </p>

      <div className="space-y-2 pt-1">
        {questionData.options.map((opt) => {
          const isChosen = selectedOptionId === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              disabled={checked}
              onClick={() => onSelect(opt.id)}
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

      {/* Kolom Alasan Memilih Jawaban */}
      <div className="pt-2 space-y-1.5">
        <label
          htmlFor={`reason-${questionData.id}`}
          className="block text-xs font-semibold text-stone-700 dark:text-zinc-300"
        >
          Alasan memilih jawaban tersebut:
        </label>
        <textarea
          id={`reason-${questionData.id}`}
          rows={2}
          disabled={checked}
          value={reasonText}
          onChange={(e) => onReasonChange(e.target.value)}
          placeholder="Tulis alasan singkatmu di sini, misalnya: Karena di cerita tadi tertulis..."
          className="w-full rounded-lg border border-stone-300 dark:border-zinc-700 bg-[#fffdf9] dark:bg-zinc-900 px-3.5 py-2 text-sm text-stone-800 dark:text-zinc-100 placeholder:text-stone-400 dark:placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-amber-600 disabled:opacity-80 disabled:bg-stone-50 dark:disabled:bg-zinc-900/60"
        />
        {!checked && reasonText.trim().length > 0 && reasonText.trim().length < 3 && (
          <p className="text-[11px] text-amber-800 dark:text-amber-400">
            Tulis alasanmu sedikit lebih jelas lagi, ya.
          </p>
        )}
      </div>
    </div>
  );
};

export const CriticalThinkingView: React.FC<CriticalThinkingViewProps> = ({
  book,
  books,
  bestScore,
  savedReflection = '',
  savedReasons = {},
  onSelectBook,
  onSaveResult,
  onBackToBook,
  onOpenHome,
}) => {
  const activity = FACIONE_ACTIVITIES[book.id] ?? Object.values(FACIONE_ACTIVITIES)[0];

  const [stage, setStage] = useState<StageId>(1);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [reasons, setReasons] = useState<Record<string, string>>(savedReasons);
  const [stage1Checked, setStage1Checked] = useState<boolean>(false);
  const [stage2Checked, setStage2Checked] = useState<boolean>(false);
  const [stage3Checked, setStage3Checked] = useState<boolean>(false);
  const [reflectionText, setReflectionText] = useState<string>(savedReflection);

  const stage1Questions = [activity.interpretation, activity.analysis];
  const stage2Questions = [activity.evaluation, activity.inference];
  const stage3Question = activity.explanation;

  const allQuestions = useMemo(
    () => [
      activity.interpretation,
      activity.analysis,
      activity.evaluation,
      activity.inference,
      activity.explanation,
    ],
    [activity]
  );

  const stage1Ready =
    Boolean(answers[activity.interpretation.id]) &&
    Boolean(answers[activity.analysis.id]) &&
    (reasons[activity.interpretation.id]?.trim().length ?? 0) >= 3 &&
    (reasons[activity.analysis.id]?.trim().length ?? 0) >= 3;

  const stage2Ready =
    Boolean(answers[activity.evaluation.id]) &&
    Boolean(answers[activity.inference.id]) &&
    (reasons[activity.evaluation.id]?.trim().length ?? 0) >= 3 &&
    (reasons[activity.inference.id]?.trim().length ?? 0) >= 3;

  const stage3Ready =
    Boolean(answers[stage3Question.id]) &&
    (reasons[stage3Question.id]?.trim().length ?? 0) >= 3 &&
    reflectionText.trim().length >= 12;

  const skillResults = useMemo(() => {
    const check = (q: FacioneQuestion) =>
      Boolean(q.options.find((o) => o.id === answers[q.id])?.isCorrect);
    return {
      'Memahami Arti (Interpretasi)': check(activity.interpretation),
      'Mencari Bukti (Analisis)': check(activity.analysis),
      'Menilai Pendapat (Evaluasi)': check(activity.evaluation),
      'Menebak Akibat (Inferensi)': check(activity.inference),
      'Menjelaskan Alasan (Eksplanasi)': check(activity.explanation),
      'Bercermin pada Diri (Regulasi Diri)': reflectionText.trim().length >= 12,
    };
  }, [activity, answers, reflectionText]);

  const correctQuizCount = useMemo(() => {
    return [
      skillResults['Memahami Arti (Interpretasi)'],
      skillResults['Mencari Bukti (Analisis)'],
      skillResults['Menilai Pendapat (Evaluasi)'],
      skillResults['Menebak Akibat (Inferensi)'],
      skillResults['Menjelaskan Alasan (Eksplanasi)'],
    ].filter(Boolean).length;
  }, [skillResults]);

  const totalScorePercent = useMemo(() => {
    const achieved =
      correctQuizCount + (skillResults['Bercermin pada Diri (Regulasi Diri)'] ? 1 : 0);
    return Math.round((achieved / 6) * 100);
  }, [correctQuizCount, skillResults]);

  const handleSelectOption = (questionId: string, optionId: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: optionId }));
  };

  const handleReasonChange = (questionId: string, value: string) => {
    setReasons((prev) => ({ ...prev, [questionId]: value }));
  };

  const handleCompleteStage3 = () => {
    setStage3Checked(true);
  };

  const handleFinishToSummary = () => {
    const trimmedReasons: Record<string, string> = {};
    for (const q of allQuestions) {
      const val = (reasons[q.id] ?? '').trim();
      if (val) trimmedReasons[q.id] = val;
    }
    onSaveResult(totalScorePercent, reflectionText.trim(), trimmedReasons);
    setStage(4);
  };

  const handleReset = () => {
    setStage(1);
    setAnswers({});
    setReasons({});
    setStage1Checked(false);
    setStage2Checked(false);
    setStage3Checked(false);
  };

  return (
    <div className="w-full flex-1 papua-canvas-pattern">
      <section className="w-full max-w-5xl mx-auto px-4 sm:px-8 py-6 sm:py-8">
        {/* Top Banner + Story Switcher */}
        <div className="rounded-2xl overflow-hidden bg-[#fffcf7] dark:bg-zinc-900 border border-amber-900/20 dark:border-amber-500/25 shadow-sm">
          <PapuaGeometricBand />
          <div className="p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <div className="p-2.5 rounded-xl bg-amber-800 text-amber-50 dark:bg-amber-500 dark:text-stone-950 shrink-0 mt-0.5">
                <Brain className="w-6 h-6" aria-hidden="true" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-amber-900/80 dark:text-amber-300/90 font-medium">
                  <span>Mari Berpikir Kritis (6 Langkah Pintar)</span>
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
                  {activity.topicTitle}
                </h1>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 self-start lg:self-auto">
              <label htmlFor="facione-book-select" className="sr-only">
                Pilih bacaan cerita
              </label>
              <select
                id="facione-book-select"
                value={book.id}
                onChange={(e) => onSelectBook(e.target.value)}
                className="px-3 py-2 rounded-lg border border-amber-900/20 dark:border-zinc-700 bg-[#f9f4eb] dark:bg-zinc-800 text-xs sm:text-sm font-medium text-stone-800 dark:text-zinc-100 max-w-[260px] cursor-pointer focus:outline-none focus:ring-2 focus:ring-amber-600"
              >
                {books.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.title}
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={onBackToBook}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-amber-900/20 dark:border-zinc-700 bg-[#f9f4eb] dark:bg-zinc-800 text-xs sm:text-sm font-medium text-stone-800 dark:text-zinc-200 hover:bg-amber-100/70 dark:hover:bg-zinc-700 transition-colors cursor-pointer whitespace-nowrap"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>Baca Cerita</span>
              </button>
            </div>
          </div>
        </div>

        {/* Stepper */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-5 p-1.5 rounded-xl bg-[#ebe0cf] dark:bg-zinc-900 border border-amber-900/15 dark:border-zinc-800">
          {[
            { id: 1 as StageId, label: '01. Arti & Bukti' },
            { id: 2 as StageId, label: '02. Pendapat & Akibat' },
            { id: 3 as StageId, label: '03. Alasan & Diri' },
            { id: 4 as StageId, label: '04. Hasil Nilaimu' },
          ].map((item) => {
            const isActive = stage === item.id;
            const locked = item.id === 4 && !stage3Checked;
            return (
              <button
                key={item.id}
                type="button"
                disabled={locked}
                onClick={() => setStage(item.id)}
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
            {/* STAGE 1: MEMAHAMI ARTI & MENCARI BUKTI */}
            {stage === 1 && (
              <div className="space-y-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-amber-800 dark:text-amber-400">
                    Langkah 1 · Memahami Arti &amp; Mencari Bukti
                  </p>
                  <h2 className="font-display text-xl font-bold text-stone-900 dark:text-zinc-50 mt-1">
                    Mengerti Maksud Kalimat dan Bukti dari Cerita
                  </h2>
                  <p className="mt-1.5 text-xs sm:text-sm text-stone-600 dark:text-zinc-400 leading-relaxed">
                    {activity.introNote}
                  </p>
                </div>

                <div className="space-y-5">
                  {stage1Questions.map((q) => (
                    <FacioneQuestionCard
                      key={q.id}
                      questionData={q}
                      selectedOptionId={answers[q.id]}
                      reasonText={reasons[q.id] ?? ''}
                      checked={stage1Checked}
                      onSelect={(optId) => handleSelectOption(q.id, optId)}
                      onReasonChange={(val) => handleReasonChange(q.id, val)}
                    />
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-amber-900/10 dark:border-zinc-800">
                  <span className="text-xs text-stone-600 dark:text-zinc-400">
                    {stage1Checked
                      ? 'Lihat penjelasan jawabanmu di atas sebelum lanjut.'
                      : 'Pilih satu jawaban dan tulis alasanmu di bawah opsi pada setiap soal.'}
                  </span>

                  {!stage1Checked ? (
                    <button
                      type="button"
                      disabled={!stage1Ready}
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
                      <span>Lanjut ke Langkah 2</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* STAGE 2: MENILAI PENDAPAT & MENEBAK AKIBAT */}
            {stage === 2 && (
              <div className="space-y-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-amber-800 dark:text-amber-400">
                    Langkah 2 · Menilai Pendapat &amp; Menebak Akibat
                  </p>
                  <h2 className="font-display text-xl font-bold text-stone-900 dark:text-zinc-50 mt-1">
                    Menilai Pendapat Teman dan Memikirkan Akibatnya
                  </h2>
                </div>

                <div className="space-y-5">
                  {stage2Questions.map((q) => (
                    <FacioneQuestionCard
                      key={q.id}
                      questionData={q}
                      selectedOptionId={answers[q.id]}
                      reasonText={reasons[q.id] ?? ''}
                      checked={stage2Checked}
                      onSelect={(optId) => handleSelectOption(q.id, optId)}
                      onReasonChange={(val) => handleReasonChange(q.id, val)}
                    />
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-amber-900/10 dark:border-zinc-800">
                  <button
                    type="button"
                    onClick={() => setStage(1)}
                    className="px-4 py-2 rounded-lg border border-amber-900/20 dark:border-zinc-700 text-xs sm:text-sm font-medium text-stone-700 dark:text-zinc-300 cursor-pointer"
                  >
                    Kembali ke Langkah 1
                  </button>

                  {!stage2Checked ? (
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="text-xs text-stone-600 dark:text-zinc-400">
                        Pilih jawaban dan isi kolom alasan pada semua soal.
                      </span>
                      <button
                        type="button"
                        disabled={!stage2Ready}
                        onClick={() => setStage2Checked(true)}
                        className="px-5 py-2.5 rounded-lg bg-amber-800 hover:bg-amber-900 dark:bg-amber-500 dark:hover:bg-amber-400 text-white dark:text-stone-950 text-sm font-semibold disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed transition-colors"
                      >
                        Periksa Jawabanmu
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setStage(3)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-amber-800 hover:bg-amber-900 dark:bg-amber-500 dark:hover:bg-amber-400 text-white dark:text-stone-950 text-sm font-semibold cursor-pointer transition-colors"
                    >
                      <span>Lanjut ke Langkah 3</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* STAGE 3: MENJELASKAN ALASAN & BERCERMIN PADA DIRI */}
            {stage === 3 && (
              <div className="space-y-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-amber-800 dark:text-amber-400">
                    Langkah 3 · Menjelaskan Alasan &amp; Bercermin pada Diri
                  </p>
                  <h2 className="font-display text-xl font-bold text-stone-900 dark:text-zinc-50 mt-1">
                    Memberi Penjelasan Jelas dan Mengingat Sikap Baik
                  </h2>
                </div>

                <FacioneQuestionCard
                  questionData={stage3Question}
                  selectedOptionId={answers[stage3Question.id]}
                  reasonText={reasons[stage3Question.id] ?? ''}
                  checked={stage3Checked}
                  onSelect={(optId) => handleSelectOption(stage3Question.id, optId)}
                  onReasonChange={(val) => handleReasonChange(stage3Question.id, val)}
                />

                {/* Self-Regulation Guided Reflection Box */}
                <div className="p-4 sm:p-5 rounded-xl bg-[#f9f4eb] dark:bg-zinc-950/60 border border-amber-900/15 dark:border-amber-500/20 space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-wider text-emerald-800 dark:text-emerald-400">
                    Latihan: Bercermin pada Diri (Regulasi Diri)
                  </p>
                  <p className="text-sm font-medium text-stone-900 dark:text-zinc-100 leading-relaxed">
                    {activity.selfRegulation.prompt}
                  </p>

                  <div className="space-y-1.5 pt-1">
                    <p className="text-xs text-stone-500 dark:text-zinc-400">
                      Kamu boleh memilih salah satu contoh jawaban di bawah ini atau menulis sendiri:
                    </p>
                    <div className="flex flex-col gap-1.5">
                      {activity.selfRegulation.guidingChoices.map((choice, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setReflectionText(choice)}
                          className={`text-left text-xs px-3 py-2 rounded-lg border transition-colors cursor-pointer ${
                            reflectionText.trim() === choice
                              ? 'border-amber-700 bg-amber-50 dark:bg-zinc-800 dark:border-amber-500 text-stone-900 dark:text-zinc-100 font-medium'
                              : 'border-stone-200 dark:border-zinc-700 bg-[#fffdf9] dark:bg-zinc-900 text-stone-700 dark:text-zinc-300 hover:border-amber-600/60'
                          }`}
                        >
                          {choice}
                        </button>
                      ))}
                    </div>
                  </div>

                  <textarea
                    rows={3}
                    value={reflectionText}
                    onChange={(e) => setReflectionText(e.target.value)}
                    placeholder={activity.selfRegulation.placeholder}
                    className="w-full rounded-lg border border-stone-300 dark:border-zinc-700 bg-[#fffdf9] dark:bg-zinc-900 px-3.5 py-2.5 text-sm text-stone-800 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-amber-600"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-amber-900/10 dark:border-zinc-800">
                  <button
                    type="button"
                    onClick={() => setStage(2)}
                    className="px-4 py-2 rounded-lg border border-amber-900/20 dark:border-zinc-700 text-xs sm:text-sm font-medium text-stone-700 dark:text-zinc-300 cursor-pointer"
                  >
                    Kembali ke Langkah 2
                  </button>

                  {!stage3Checked ? (
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="text-xs text-stone-600 dark:text-zinc-400">
                        Lengkapi jawaban, kolom alasan, dan catatan sikap baikmu.
                      </span>
                      <button
                        type="button"
                        disabled={!stage3Ready}
                        onClick={handleCompleteStage3}
                        className="px-5 py-2.5 rounded-lg bg-amber-800 hover:bg-amber-900 dark:bg-amber-500 dark:hover:bg-amber-400 text-white dark:text-stone-950 text-sm font-semibold disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed transition-colors"
                      >
                        Periksa Jawabanmu
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={handleFinishToSummary}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-amber-800 hover:bg-amber-900 dark:bg-amber-500 dark:hover:bg-amber-400 text-white dark:text-stone-950 text-sm font-semibold cursor-pointer transition-colors"
                    >
                      <span>Lihat Hasil Nilaimu</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* STAGE 4: HASIL NILAI 6 LANGKAH BERPIKIR KRITIS */}
            {stage === 4 && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-amber-900/15 dark:border-zinc-800">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-emerald-800 dark:text-emerald-400">
                      Latihan Selesai
                    </p>
                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-stone-900 dark:text-zinc-50 mt-1">
                      Hasil Berpikir Kritismu
                    </h2>
                  </div>
                  <div className="px-5 py-3 rounded-xl bg-[#f9f4eb] dark:bg-zinc-800 border border-amber-900/20 dark:border-amber-500/30 text-left sm:text-right">
                    <p className="text-xs text-stone-500 dark:text-zinc-400">Skor 6 Langkah</p>
                    <p className="font-mono-num text-2xl font-bold text-amber-900 dark:text-amber-300">
                      {totalScorePercent}%
                    </p>
                  </div>
                </div>

                {/* 6 Facione Skills Matrix */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {Object.entries(skillResults).map(([skillName, isMet]) => (
                    <div
                      key={skillName}
                      className={`p-4 rounded-xl border flex items-start gap-2.5 ${
                        isMet
                          ? 'bg-emerald-50/60 dark:bg-emerald-950/25 border-emerald-300 dark:border-emerald-800'
                          : 'bg-[#f9f4eb] dark:bg-zinc-950/50 border-amber-900/15 dark:border-zinc-800'
                      }`}
                    >
                      {isMet ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
                      ) : (
                        <AlertCircle className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" />
                      )}
                      <div>
                        <p className="text-sm font-semibold text-stone-900 dark:text-zinc-100">
                          {skillName}
                        </p>
                        <p className="text-xs text-stone-600 dark:text-zinc-400 mt-0.5">
                          {isMet ? 'Sudah benar' : 'Masih bisa dicoba lagi'}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Saved Reasons per Question */}
                <div className="p-4 sm:p-5 rounded-xl bg-[#f9f4eb] dark:bg-zinc-950/60 border border-amber-900/15 dark:border-zinc-800 space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-wider text-amber-800 dark:text-amber-400">
                    Ringkasan Alasanmu pada Tiap Soal
                  </p>
                  <div className="space-y-2.5">
                    {allQuestions.map((q) => {
                      const chosenOpt = q.options.find((o) => o.id === answers[q.id]);
                      const writtenReason = (reasons[q.id] ?? '').trim();
                      return (
                        <div
                          key={q.id}
                          className="p-3 rounded-lg bg-[#fffdf9] dark:bg-zinc-900 border border-amber-900/10 dark:border-zinc-800"
                        >
                          <p className="text-xs font-semibold text-amber-900 dark:text-amber-400">
                            {q.skill}
                          </p>
                          <p className="text-xs text-stone-600 dark:text-zinc-400 mt-0.5">
                            {q.question}
                          </p>
                          {chosenOpt && (
                            <p className="text-xs text-stone-700 dark:text-zinc-300 mt-1.5">
                              <span className="font-semibold">Jawabanmu: </span>
                              {chosenOpt.text}
                            </p>
                          )}
                          <p className="text-sm text-stone-800 dark:text-zinc-200 mt-1">
                            <span className="font-semibold">Alasanmu: </span>
                            {writtenReason || '—'}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Saved Personal Reflection */}
                <div className="p-4 sm:p-5 rounded-xl bg-[#f9f4eb] dark:bg-zinc-950/60 border border-amber-900/15 dark:border-zinc-800">
                  <p className="text-xs font-semibold uppercase tracking-wider text-amber-800 dark:text-amber-400">
                    Catatan Sikap Baikmu
                  </p>
                  <p className="mt-2 font-book italic text-sm sm:text-[15px] text-stone-800 dark:text-zinc-200 leading-relaxed">
                    “{reflectionText}”
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-amber-900/10 dark:border-zinc-800">
                  <button
                    type="button"
                    onClick={handleReset}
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
                      onClick={onOpenHome}
                      className="px-5 py-2.5 rounded-lg bg-amber-800 hover:bg-amber-900 dark:bg-amber-500 dark:hover:bg-amber-400 text-white dark:text-stone-950 text-xs sm:text-sm font-semibold cursor-pointer"
                    >
                      Ke Beranda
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
