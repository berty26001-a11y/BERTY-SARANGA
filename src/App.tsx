import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { STORY_BOOKS } from './data/stories';
import { FlipbookReader } from './components/FlipbookReader';
import { LibraryShelf } from './components/LibraryShelf';
import { BarthesActivityView } from './components/BarthesActivityView';
import { CriticalThinkingView } from './components/CriticalThinkingView';

const STORAGE_PROGRESS_KEY = 'dongeng_kertas_spread_progress_v2';
const STORAGE_ACTIVE_BOOK_KEY = 'dongeng_kertas_active_book_v2';
const STORAGE_SCORES_KEY = 'dongeng_kertas_barthes_scores_v1';
const STORAGE_FACIONE_SCORES_KEY = 'dongeng_kertas_facione_scores_v1';
const STORAGE_FACIONE_REFLECTIONS_KEY = 'dongeng_kertas_facione_reflections_v1';
const STORAGE_FACIONE_REASONS_KEY = 'dongeng_kertas_facione_reasons_v1';
const STORAGE_THEME_KEY = 'dongeng_kertas_dark_v1';

export default function App() {
  const [view, setView] = useState<'reader' | 'library' | 'activity' | 'critical'>('reader');

  const [activeBookId, setActiveBookId] = useState<string>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_ACTIVE_BOOK_KEY);
      if (saved && STORY_BOOKS.some((b) => b.id === saved)) return saved;
      return STORY_BOOKS[0].id;
    } catch {
      return STORY_BOOKS[0].id;
    }
  });

  const [progressByBook, setProgressByBook] = useState<Record<string, number>>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_PROGRESS_KEY);
      return raw ? JSON.parse(raw) : { [STORY_BOOKS[0].id]: 1 };
    } catch {
      return { [STORY_BOOKS[0].id]: 1 };
    }
  });

  const [scoresByBook, setScoresByBook] = useState<Record<string, number>>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_SCORES_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  const [facioneScoresByBook, setFacioneScoresByBook] = useState<Record<string, number>>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_FACIONE_SCORES_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  const [facioneReflectionsByBook, setFacioneReflectionsByBook] = useState<Record<string, string>>(
    () => {
      try {
        const raw = localStorage.getItem(STORAGE_FACIONE_REFLECTIONS_KEY);
        return raw ? JSON.parse(raw) : {};
      } catch {
        return {};
      }
    }
  );

  const [facioneReasonsByBook, setFacioneReasonsByBook] = useState<
    Record<string, Record<string, string>>
  >(() => {
    try {
      const raw = localStorage.getItem(STORAGE_FACIONE_REASONS_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      return localStorage.getItem(STORAGE_THEME_KEY) === 'true';
    } catch {
      return false;
    }
  });

  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const appContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(STORAGE_THEME_KEY, String(isDark));
    } catch {
      // Ignore storage error
    }
  }, [isDark]);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const activeBook = useMemo(
    () => STORY_BOOKS.find((b) => b.id === activeBookId) || STORY_BOOKS[0],
    [activeBookId]
  );

  const currentSpreadIndex = progressByBook[activeBook.id] ?? 0;

  const handleSpreadChange = useCallback(
    (spreadIndex: number) => {
      setProgressByBook((prev) => {
        const next = { ...prev, [activeBook.id]: spreadIndex };
        try {
          localStorage.setItem(STORAGE_PROGRESS_KEY, JSON.stringify(next));
        } catch {
          // Ignore
        }
        return next;
      });
    },
    [activeBook.id]
  );

  const handleSaveScore = useCallback(
    (scorePercent: number) => {
      setScoresByBook((prev) => {
        const prevBest = prev[activeBook.id] ?? 0;
        const nextBest = Math.max(prevBest, scorePercent);
        const next = { ...prev, [activeBook.id]: nextBest };
        try {
          localStorage.setItem(STORAGE_SCORES_KEY, JSON.stringify(next));
        } catch {
          // Ignore
        }
        return next;
      });
    },
    [activeBook.id]
  );

  const handleSaveFacioneResult = useCallback(
    (scorePercent: number, reflectionText: string, reasonsByQuestion: Record<string, string>) => {
      setFacioneScoresByBook((prev) => {
        const prevBest = prev[activeBook.id] ?? 0;
        const nextBest = Math.max(prevBest, scorePercent);
        const next = { ...prev, [activeBook.id]: nextBest };
        try {
          localStorage.setItem(STORAGE_FACIONE_SCORES_KEY, JSON.stringify(next));
        } catch {
          // Ignore
        }
        return next;
      });
      setFacioneReflectionsByBook((prev) => {
        const next = { ...prev, [activeBook.id]: reflectionText };
        try {
          localStorage.setItem(STORAGE_FACIONE_REFLECTIONS_KEY, JSON.stringify(next));
        } catch {
          // Ignore
        }
        return next;
      });
      setFacioneReasonsByBook((prev) => {
        const next = { ...prev, [activeBook.id]: reasonsByQuestion };
        try {
          localStorage.setItem(STORAGE_FACIONE_REASONS_KEY, JSON.stringify(next));
        } catch {
          // Ignore
        }
        return next;
      });
    },
    [activeBook.id]
  );

  const handleSelectBook = useCallback((bookId: string) => {
    setActiveBookId(bookId);
    try {
      localStorage.setItem(STORAGE_ACTIVE_BOOK_KEY, bookId);
    } catch {
      // Ignore
    }
    setView('reader');
  }, []);

  const handleSwitchBookOnly = useCallback((bookId: string) => {
    setActiveBookId(bookId);
    try {
      localStorage.setItem(STORAGE_ACTIVE_BOOK_KEY, bookId);
    } catch {
      // Ignore
    }
  }, []);

  const handleStartActivityForBook = useCallback((bookId: string) => {
    setActiveBookId(bookId);
    try {
      localStorage.setItem(STORAGE_ACTIVE_BOOK_KEY, bookId);
    } catch {
      // Ignore
    }
    setView('activity');
  }, []);

  const handleStartCriticalForBook = useCallback((bookId: string) => {
    setActiveBookId(bookId);
    try {
      localStorage.setItem(STORAGE_ACTIVE_BOOK_KEY, bookId);
    } catch {
      // Ignore
    }
    setView('critical');
  }, []);

  const handleToggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      appContainerRef.current?.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }, []);

  return (
    <div
      ref={appContainerRef}
      className="min-h-screen flex flex-col bg-[#eef1f5] dark:bg-[#0e1116] text-stone-900 dark:text-zinc-100 transition-colors duration-200"
    >
      {/* Top Bar — Clean 3-Zone Contract */}
      <header className="w-full border-b border-stone-200/80 dark:border-zinc-800/80 bg-white/90 dark:bg-zinc-950/90 backdrop-blur-sm z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => setView('library')}
            className="font-display text-lg sm:text-xl font-bold tracking-tight text-stone-900 dark:text-zinc-50 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Dongeng Kertas
          </button>

          <nav
            aria-label="Navigasi Utama"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-stone-600 dark:text-zinc-300"
          >
            <button
              type="button"
              onClick={() => setView('library')}
              className={`whitespace-nowrap shrink-0 transition-colors hover:text-stone-900 dark:hover:text-white cursor-pointer ${
                view === 'library'
                  ? 'text-stone-900 dark:text-white underline underline-offset-4 decoration-amber-600 decoration-2'
                  : ''
              }`}
            >
              Beranda
            </button>
            <button
              type="button"
              onClick={() => setView('reader')}
              className={`whitespace-nowrap shrink-0 transition-colors hover:text-stone-900 dark:hover:text-white cursor-pointer ${
                view === 'reader'
                  ? 'text-stone-900 dark:text-white underline underline-offset-4 decoration-amber-600 decoration-2'
                  : ''
              }`}
            >
              Pembaca Buku
            </button>
            <button
              type="button"
              onClick={() => setView('critical')}
              className={`whitespace-nowrap shrink-0 transition-colors hover:text-stone-900 dark:hover:text-white cursor-pointer ${
                view === 'critical'
                  ? 'text-stone-900 dark:text-white underline underline-offset-4 decoration-amber-600 decoration-2'
                  : ''
              }`}
            >
              Berpikir Kritis
            </button>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setView((v) => (v === 'reader' ? 'library' : 'reader'))}
              className="px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold bg-stone-900 hover:bg-stone-800 dark:bg-zinc-100 dark:hover:bg-white text-white dark:text-stone-950 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {view === 'reader' ? 'Pilih Cerita' : 'Kembali ke Buku'}
            </button>
          </div>
        </div>

        <div className="flex md:hidden items-center justify-center gap-6 px-4 py-2 border-t border-stone-100 dark:border-zinc-800/70 text-xs font-medium text-stone-600 dark:text-zinc-300">
          <button
            type="button"
            onClick={() => setView('library')}
            className={`whitespace-nowrap shrink-0 cursor-pointer ${
              view === 'library'
                ? 'text-stone-900 dark:text-white underline underline-offset-4 decoration-amber-600 decoration-2'
                : ''
            }`}
          >
            Beranda
          </button>
          <button
            type="button"
            onClick={() => setView('reader')}
            className={`whitespace-nowrap shrink-0 cursor-pointer ${
              view === 'reader'
                ? 'text-stone-900 dark:text-white underline underline-offset-4 decoration-amber-600 decoration-2'
                : ''
            }`}
          >
            Pembaca Buku
          </button>
          <button
            type="button"
            onClick={() => setView('critical')}
            className={`whitespace-nowrap shrink-0 cursor-pointer ${
              view === 'critical'
                ? 'text-stone-900 dark:text-white underline underline-offset-4 decoration-amber-600 decoration-2'
                : ''
            }`}
          >
            Berpikir Kritis
          </button>
        </div>
      </header>

      <main className="flex-1 flex flex-col min-h-0">
        {view === 'reader' && (
          <FlipbookReader
            book={activeBook}
            currentSpreadIndex={currentSpreadIndex}
            onSpreadChange={handleSpreadChange}
            isDark={isDark}
            onToggleDark={() => setIsDark((d) => !d)}
            isFullscreen={isFullscreen}
            onToggleFullscreen={handleToggleFullscreen}
            onOpenLibrary={() => setView('library')}
            onStartAssessment={() => setView('activity')}
            onStartCritical={() => setView('critical')}
          />
        )}

        {view === 'library' && (
          <LibraryShelf
            books={STORY_BOOKS}
            activeBookId={activeBook.id}
            progressByBook={progressByBook}
            scoresByBook={scoresByBook}
            facioneScoresByBook={facioneScoresByBook}
            onSelectBook={handleSelectBook}
            onStartAssessmentForBook={handleStartActivityForBook}
            onStartCriticalForBook={handleStartCriticalForBook}
          />
        )}

        {view === 'activity' && (
          <BarthesActivityView
            key={activeBook.id}
            book={activeBook}
            bestScore={scoresByBook[activeBook.id]}
            onSaveScore={handleSaveScore}
            onBackToBook={() => setView('reader')}
            onOpenLibrary={() => setView('library')}
          />
        )}

        {view === 'critical' && (
          <CriticalThinkingView
            key={activeBook.id}
            book={activeBook}
            books={STORY_BOOKS}
            bestScore={facioneScoresByBook[activeBook.id]}
            savedReflection={facioneReflectionsByBook[activeBook.id]}
            savedReasons={facioneReasonsByBook[activeBook.id]}
            onSelectBook={handleSwitchBookOnly}
            onSaveResult={handleSaveFacioneResult}
            onBackToBook={() => setView('reader')}
            onOpenHome={() => setView('library')}
          />
        )}
      </main>
    </div>
  );
}
