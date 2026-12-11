import React, { useState } from 'react';
import { BookOpen } from 'lucide-react';
import type { StoryBook } from '../data/stories';

interface LibraryShelfProps {
  books: StoryBook[];
  activeBookId: string;
  progressByBook: Record<string, number>;
  scoresByBook: Record<string, number>;
  facioneScoresByBook: Record<string, number>;
  onSelectBook: (bookId: string) => void;
  onStartAssessmentForBook: (bookId: string) => void;
  onStartCriticalForBook: (bookId: string) => void;
}

export const LibraryShelf: React.FC<LibraryShelfProps> = ({
  books,
  activeBookId,
  progressByBook,
  scoresByBook,
  facioneScoresByBook,
  onSelectBook,
  onStartAssessmentForBook,
  onStartCriticalForBook,
}) => {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section className="w-full max-w-6xl mx-auto px-5 sm:px-8 py-8 sm:py-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-stone-200 dark:border-zinc-800">
        <div>
          <p className="text-xs font-medium tracking-widest uppercase text-stone-500 dark:text-zinc-400">
            Beranda · Koleksi Cerita Budaya Lembah Baliem
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-stone-900 dark:text-zinc-50 mt-1.5 [text-wrap:balance]">
            Pilih Buku Cerita Bergambar
          </h1>
        </div>
        <p className="text-sm text-stone-600 dark:text-zinc-400 max-w-md leading-relaxed">
          Setiap buku menampilkan gambar di halaman kiri dan teks cerita di halaman kanan, lengkap dengan Uji Pemahaman dan latihan Mari Berpikir Kritis.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-7 mt-8">
        {books.map((book) => {
          const totalSpreads = book.spreads.length;
          const savedSpread = Math.min(totalSpreads, progressByBook[book.id] ?? 0);
          const progressPct = Math.round((savedSpread / totalSpreads) * 100);
          const assessmentScore = scoresByBook[book.id];
          const facioneScore = facioneScoresByBook[book.id];
          const isCurrent = book.id === activeBookId;
          const hasStarted = savedSpread > 0;
          const isFinished = savedSpread >= totalSpreads;

          return (
            <article
              key={book.id}
              className={`group flex flex-col justify-between rounded-xl bg-white dark:bg-zinc-900 border transition-shadow duration-200 overflow-hidden ${
                isCurrent
                  ? 'border-amber-600/70 dark:border-amber-500/70 shadow-md'
                  : 'border-stone-200 dark:border-zinc-800 shadow-xs hover:shadow-md'
              }`}
            >
              <div>
                <button
                  type="button"
                  onClick={() => onSelectBook(book.id)}
                  className="relative block w-full aspect-[3/4] overflow-hidden bg-stone-100 dark:bg-zinc-800 text-left cursor-pointer"
                >
                  {!failedImages[book.id] ? (
                    <img
                      src={book.coverImage}
                      alt={`Sampul cerita ${book.title}`}
                      referrerPolicy="no-referrer"
                      onError={() => setFailedImages((prev) => ({ ...prev, [book.id]: true }))}
                      className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div
                      className="w-full h-full flex items-center justify-center"
                      style={{
                        background: `linear-gradient(150deg, ${book.accentHex}, #18181b)`,
                      }}
                    >
                      <BookOpen className="w-12 h-12 text-white/50" aria-hidden="true" />
                    </div>
                  )}

                  <div
                    className="absolute inset-y-0 left-0 w-3.5 pointer-events-none"
                    style={{
                      background:
                        'linear-gradient(to right, rgba(0,0,0,0.42), rgba(255,255,255,0.22) 45%, transparent)',
                    }}
                  />
                </button>

                <div className="p-5 sm:p-6">
                  <div className="flex flex-wrap items-center gap-1.5 text-xs text-stone-500 dark:text-zinc-400">
                    <span>{book.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{book.readingMinutes} menit</span>
                  </div>

                  <h2 className="font-display text-xl font-bold text-stone-900 dark:text-zinc-50 mt-2 leading-snug [text-wrap:balance]">
                    {book.title}
                  </h2>

                  {book.author.trim() && (
                    <p className="text-xs text-stone-500 dark:text-zinc-400 mt-1">
                      {book.author}
                    </p>
                  )}

                  <p className="mt-3 text-sm text-stone-600 dark:text-zinc-300 leading-relaxed line-clamp-3">
                    {book.synopsis}
                  </p>
                </div>
              </div>

              <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-3 border-t border-stone-100 dark:border-zinc-800/80 space-y-3">
                <div>
                  <div className="flex items-center justify-between text-xs text-stone-500 dark:text-zinc-400 mb-1.5">
                    <span>
                      {isFinished
                        ? 'Selesai dibaca'
                        : hasStarted
                          ? `Halaman ${savedSpread} dari ${totalSpreads}`
                          : 'Belum dibuka'}
                    </span>
                    <span className="font-mono-num">{progressPct}%</span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-stone-100 dark:bg-zinc-800 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-amber-600 dark:bg-amber-500 transition-all duration-300"
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>
                  <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-stone-500 dark:text-zinc-400">
                    <span>
                      Uji Pemahaman:{' '}
                      <span className="font-mono-num font-medium text-stone-700 dark:text-zinc-200">
                        {typeof assessmentScore === 'number' ? `${assessmentScore}%` : '—'}
                      </span>
                    </span>
                    <span>
                      Berpikir Kritis:{' '}
                      <span className="font-mono-num font-medium text-stone-700 dark:text-zinc-200">
                        {typeof facioneScore === 'number' ? `${facioneScore}%` : '—'}
                      </span>
                    </span>
                  </div>
                </div>

                <div className="space-y-2">
                  <button
                    type="button"
                    onClick={() => onSelectBook(book.id)}
                    className="w-full py-2.5 px-3 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap bg-stone-900 hover:bg-stone-800 dark:bg-zinc-100 dark:hover:bg-white text-white dark:text-stone-950"
                  >
                    {isFinished
                      ? 'Baca Ulang Cerita'
                      : hasStarted
                        ? 'Lanjutkan Membaca'
                        : 'Buka Buku'}
                  </button>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => onStartAssessmentForBook(book.id)}
                      className="py-2 px-2.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Uji Pemahaman
                    </button>
                    <button
                      type="button"
                      onClick={() => onStartCriticalForBook(book.id)}
                      className="py-2 px-2.5 rounded-lg border border-stone-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-xs font-medium text-stone-700 dark:text-zinc-200 hover:bg-stone-50 dark:hover:bg-zinc-700 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Berpikir Kritis
                    </button>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};
