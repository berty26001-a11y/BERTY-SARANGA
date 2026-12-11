import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Brain,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  ClipboardCheck,
  Columns2,
  FileText,
  LayoutGrid,
  Loader2,
  Maximize2,
  Minimize2,
  Moon,
  Pause,
  Play,
  Sun,
  Type,
  Volume2,
  VolumeX,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import type { StoryBook } from '../data/stories';
import { BookPageView, type BookFaceModel } from './BookPageView';
import { playPageFlipSound } from '../utils/sound';
import {
  isSpeechSupported,
  speakIndonesian,
  stopNarration,
  STORYTELLER_VOICES,
  type StorytellerVoiceId,
} from '../utils/speech';

interface FlipbookReaderProps {
  book: StoryBook;
  currentSpreadIndex: number; // 0 = Cover, 1..10 = Spreads 1..10, 11 = Back Cover
  onSpreadChange: (spreadIndex: number) => void;
  isDark: boolean;
  onToggleDark: () => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
  onOpenLibrary: () => void;
  onStartAssessment: () => void;
  onStartCritical: () => void;
}

interface SheetPair {
  sheetIndex: number;
  front: BookFaceModel;
  back: BookFaceModel;
  frontSpreadIndex: number; // spread index represented when front is visible on right
  backSpreadIndex: number; // spread index represented when back is visible on left
}

interface DragState {
  sheetIndex: number;
  direction: 'next' | 'prev';
  startX: number;
  progress: number;
  moved: boolean;
}

export const FlipbookReader: React.FC<FlipbookReaderProps> = ({
  book,
  currentSpreadIndex,
  onSpreadChange,
  isDark,
  onToggleDark,
  isFullscreen,
  onToggleFullscreen,
  onOpenLibrary,
  onStartAssessment,
  onStartCritical,
}) => {
  const [isMobileViewport, setIsMobileViewport] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 820 : false
  );
  const [spreadModePref, setSpreadModePref] = useState<'double' | 'single'>('double');
  const effectiveMode: 'double' | 'single' = isMobileViewport ? 'single' : spreadModePref;

  const [zoom, setZoom] = useState<number>(1);
  const [largeText, setLargeText] = useState<boolean>(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [autoFlip, setAutoFlip] = useState<boolean>(false);
  const [showThumbnails, setShowThumbnails] = useState<boolean>(false);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [isLoadingSpeech, setIsLoadingSpeech] = useState<boolean>(false);
  const [speechError, setSpeechError] = useState<string | null>(null);
  const [storytellerVoice, setStorytellerVoice] = useState<StorytellerVoiceId>('Zephyr');
  const [cornerHover, setCornerHover] = useState<'next' | 'prev' | null>(null);
  const [animatingSheet, setAnimatingSheet] = useState<number | null>(null);
  const [dragState, setDragState] = useState<DragState | null>(null);
  const [pageInput, setPageInput] = useState<string>('');
  const [showJumpInput, setShowJumpInput] = useState<boolean>(false);
  const [singleFlipDir, setSingleFlipDir] = useState<'next' | 'prev' | null>(null);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const animTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    const handleResize = () => {
      setIsMobileViewport(window.innerWidth < 820);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const totalSpreads = book.spreads.length; // 10
  const maxIndex = totalSpreads + 1; // 11 (Back cover)

  // Build physical sheets so every open spread has Left = Image, Right = Text!
  const sheets: SheetPair[] = useMemo(() => {
    const result: SheetPair[] = [];
    // Sheet 0: Front = Cover, Back = Spread 1 Image
    result.push({
      sheetIndex: 0,
      front: { kind: 'cover', book },
      back: { kind: 'illustration', book, spread: book.spreads[0] },
      frontSpreadIndex: 0,
      backSpreadIndex: 1,
    });

    // Sheets 1..9: Front = Spread i Text, Back = Spread (i+1) Image
    for (let i = 1; i < totalSpreads; i++) {
      result.push({
        sheetIndex: i,
        front: { kind: 'text', book, spread: book.spreads[i - 1] },
        back: { kind: 'illustration', book, spread: book.spreads[i] },
        frontSpreadIndex: i,
        backSpreadIndex: i + 1,
      });
    }

    // Sheet 10: Front = Spread 10 Text, Back = Back Cover
    result.push({
      sheetIndex: totalSpreads,
      front: { kind: 'text', book, spread: book.spreads[totalSpreads - 1] },
      back: { kind: 'backcover', book },
      frontSpreadIndex: totalSpreads,
      backSpreadIndex: maxIndex,
    });

    return result;
  }, [book, maxIndex, totalSpreads]);

  const totalSheets = sheets.length; // 11
  const flippedCount = Math.max(0, Math.min(totalSheets, currentSpreadIndex));

  const triggerFlipSound = useCallback(() => {
    if (soundEnabled) {
      playPageFlipSound();
    }
  }, [soundEnabled]);

  const stopSpeechIfActive = useCallback(() => {
    stopNarration();
    setIsSpeaking(false);
    setIsLoadingSpeech(false);
    setSpeechError(null);
  }, []);

  useEffect(() => {
    return () => {
      stopNarration();
      if (animTimeoutRef.current) window.clearTimeout(animTimeoutRef.current);
    };
  }, []);

  useEffect(() => {
    stopSpeechIfActive();
    setZoom(1);
    setAnimatingSheet(null);
    setDragState(null);
  }, [book.id, stopSpeechIfActive]);

  const goToSpread = useCallback(
    (targetSpread: number, sheetJustMoved?: number) => {
      const clamped = Math.max(0, Math.min(maxIndex, targetSpread));
      if (clamped === currentSpreadIndex) return;

      stopSpeechIfActive();
      triggerFlipSound();

      if (effectiveMode === 'single') {
        setSingleFlipDir(clamped > currentSpreadIndex ? 'next' : 'prev');
        if (animTimeoutRef.current) window.clearTimeout(animTimeoutRef.current);
        animTimeoutRef.current = window.setTimeout(() => {
          setSingleFlipDir(null);
        }, 400);
      } else if (typeof sheetJustMoved === 'number') {
        setAnimatingSheet(sheetJustMoved);
        if (animTimeoutRef.current) window.clearTimeout(animTimeoutRef.current);
        animTimeoutRef.current = window.setTimeout(() => {
          setAnimatingSheet(null);
        }, 680);
      }

      onSpreadChange(clamped);
    },
    [currentSpreadIndex, effectiveMode, maxIndex, onSpreadChange, stopSpeechIfActive, triggerFlipSound]
  );

  const handleNext = useCallback(() => {
    goToSpread(flippedCount + 1, flippedCount);
  }, [flippedCount, goToSpread]);

  const handlePrev = useCallback(() => {
    goToSpread(flippedCount - 1, flippedCount - 1);
  }, [flippedCount, goToSpread]);

  const handleFirst = useCallback(() => {
    goToSpread(0, Math.max(0, flippedCount - 1));
  }, [flippedCount, goToSpread]);

  const handleLast = useCallback(() => {
    goToSpread(totalSpreads, Math.min(totalSheets - 1, flippedCount));
  }, [flippedCount, goToSpread, totalSheets, totalSpreads]);

  // Keyboard navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        document.activeElement &&
        ['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)
      ) {
        return;
      }
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
      } else if (e.key === 'Home') {
        e.preventDefault();
        handleFirst();
      } else if (e.key === 'End') {
        e.preventDefault();
        handleLast();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleFirst, handleLast, handleNext, handlePrev]);

  // Auto-flip timer
  useEffect(() => {
    if (!autoFlip) return;
    if (flippedCount >= totalSpreads) {
      setAutoFlip(false);
      return;
    }
    const timer = window.setInterval(() => {
      handleNext();
    }, 7500);
    return () => window.clearInterval(timer);
  }, [autoFlip, flippedCount, handleNext, totalSpreads]);

  // Pointer drag-to-flip physics for Double-Spread Mode
  const handleBookPointerDown = (side: 'left' | 'right', e: React.PointerEvent<HTMLDivElement>) => {
    if (effectiveMode !== 'double' || zoom > 1.05) return;
    if (e.button !== 0) return;

    if (side === 'right' && flippedCount < totalSheets) {
      e.currentTarget.setPointerCapture(e.pointerId);
      setDragState({
        sheetIndex: flippedCount,
        direction: 'next',
        startX: e.clientX,
        progress: 0.02,
        moved: false,
      });
    } else if (side === 'left' && flippedCount > 0) {
      e.currentTarget.setPointerCapture(e.pointerId);
      setDragState({
        sheetIndex: flippedCount - 1,
        direction: 'prev',
        startX: e.clientX,
        progress: 0.98,
        moved: false,
      });
    }
  };

  const handleBookPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragState) return;
    const stageWidth = stageRef.current?.clientWidth || 720;
    const halfBookWidth = Math.max(220, stageWidth * 0.42);
    const deltaX = e.clientX - dragState.startX;
    const hasMoved = dragState.moved || Math.abs(deltaX) > 6;

    if (dragState.direction === 'next') {
      const raw = Math.max(0, Math.min(1, -deltaX / halfBookWidth));
      setDragState({ ...dragState, progress: raw, moved: hasMoved });
    } else {
      const raw = Math.max(0, Math.min(1, 1 - deltaX / halfBookWidth));
      setDragState({ ...dragState, progress: raw, moved: hasMoved });
    }
  };

  const handleBookPointerUp = () => {
    if (!dragState) return;
    const { sheetIndex, direction, progress, moved } = dragState;
    setDragState(null);

    if (!moved) {
      if (direction === 'next') {
        goToSpread(flippedCount + 1, sheetIndex);
      } else {
        goToSpread(flippedCount - 1, sheetIndex);
      }
      return;
    }

    if (direction === 'next') {
      if (progress > 0.25) {
        goToSpread(flippedCount + 1, sheetIndex);
      } else {
        setAnimatingSheet(sheetIndex);
        window.setTimeout(() => setAnimatingSheet(null), 400);
      }
    } else {
      if (progress < 0.75) {
        goToSpread(flippedCount - 1, sheetIndex);
      } else {
        setAnimatingSheet(sheetIndex);
        window.setTimeout(() => setAnimatingSheet(null), 400);
      }
    }
  };

  // Single-page touch swipe handler
  const singleSwipeStartX = useRef<number | null>(null);
  const handleSinglePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    singleSwipeStartX.current = e.clientX;
  };
  const handleSinglePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (singleSwipeStartX.current === null) return;
    const dx = e.clientX - singleSwipeStartX.current;
    singleSwipeStartX.current = null;
    if (Math.abs(dx) > 45) {
      if (dx < 0) handleNext();
      else handlePrev();
    }
  };

  // Read Aloud toggle for current spread
  const handleToggleSpeech = () => {
    if (isSpeaking || isLoadingSpeech) {
      stopSpeechIfActive();
      return;
    }
    let textToSpeak = '';
    if (currentSpreadIndex === 0) {
      textToSpeak = `${book.title}. ${book.subtitle}`;
    } else if (currentSpreadIndex >= 1 && currentSpreadIndex <= totalSpreads) {
      textToSpeak = book.spreads[currentSpreadIndex - 1]?.text || '';
    } else {
      textToSpeak = book.synopsis;
    }

    if (!textToSpeak.trim()) return;
    setSpeechError(null);
    setIsLoadingSpeech(true);
    void speakIndonesian(textToSpeak, {
      voice: storytellerVoice,
      onStart: () => {
        setIsLoadingSpeech(false);
        setIsSpeaking(true);
      },
      onEnd: () => {
        setIsLoadingSpeech(false);
        setIsSpeaking(false);
      },
      onError: (msg) => {
        setIsLoadingSpeech(false);
        setIsSpeaking(false);
        setSpeechError(msg);
      },
    });
  };

  const stageShiftClass =
    effectiveMode === 'double'
      ? flippedCount === 0
        ? '-translate-x-1/4'
        : flippedCount >= totalSheets
          ? 'translate-x-1/4'
          : 'translate-x-0'
      : 'translate-x-0';

  const canGoPrev = flippedCount > 0;
  const canGoNext = flippedCount < totalSheets;

  const pageLabel = useMemo(() => {
    if (currentSpreadIndex === 0) return `Sampul · 0 / ${totalSpreads}`;
    if (currentSpreadIndex >= maxIndex) return `Penutup · ${totalSpreads} / ${totalSpreads}`;
    return `Halaman ${String(currentSpreadIndex).padStart(2, '0')} / ${totalSpreads}`;
  }, [currentSpreadIndex, maxIndex, totalSpreads]);

  const handleJumpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const num = parseInt(pageInput, 10);
    if (!Number.isNaN(num)) {
      const target = Math.max(0, Math.min(totalSpreads, num));
      goToSpread(target, target > flippedCount ? flippedCount : target);
    }
    setShowJumpInput(false);
    setPageInput('');
  };

  const singleFace: BookFaceModel = useMemo(() => {
    if (currentSpreadIndex === 0) return { kind: 'cover', book };
    if (currentSpreadIndex >= maxIndex) return { kind: 'backcover', book };
    return {
      kind: 'combined',
      book,
      spread: book.spreads[currentSpreadIndex - 1] ?? book.spreads[0],
    };
  }, [book, currentSpreadIndex, maxIndex]);

  return (
    <div className="flex flex-col flex-1 w-full items-center justify-between py-3 sm:py-5 px-3 sm:px-6 select-none min-h-0">
      {/* Subtle Story Context Strip above book stage */}
      <div className="w-full max-w-5xl flex items-center justify-between gap-4 mb-2 px-1">
        <div className="flex items-center gap-2 text-xs text-stone-600 dark:text-zinc-400 truncate">
          <span className="font-semibold text-stone-900 dark:text-zinc-100 truncate">
            {book.title}
          </span>
          <span aria-hidden="true">·</span>
          <span className="hidden sm:inline shrink-0">{book.category}</span>
        </div>

        <div className="flex items-center gap-3 text-xs text-stone-500 dark:text-zinc-400 shrink-0">
          {effectiveMode === 'double' && (
            <span className="hidden lg:inline">
              Klik atau geser halaman untuk membalik buku
            </span>
          )}
          {isSpeechSupported() && (
            <label className="flex items-center gap-1.5">
              <span className="sr-only">Pilih suara pendongeng</span>
              <select
                aria-label="Pilih suara pendongeng"
                value={storytellerVoice}
                onChange={(e) => {
                  stopSpeechIfActive();
                  setStorytellerVoice(e.target.value as StorytellerVoiceId);
                }}
                className="px-2 py-1 rounded-md border border-stone-200 dark:border-zinc-700 bg-white/90 dark:bg-zinc-900 text-xs font-medium text-stone-700 dark:text-zinc-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-amber-500"
              >
                {STORYTELLER_VOICES.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.label}
                  </option>
                ))}
              </select>
            </label>
          )}
          {autoFlip && (
            <span className="text-amber-700 dark:text-amber-400 font-medium">
              Putar otomatis aktif
            </span>
          )}
        </div>
      </div>

      {/* Main FlipHTML5 Book Stage */}
      <div className="relative flex-1 w-full max-w-6xl flex items-center justify-center my-1 min-h-[450px] sm:min-h-[540px]">
        {/* Left Navigation Arrow */}
        <button
          type="button"
          onClick={handlePrev}
          disabled={!canGoPrev}
          aria-label="Halaman sebelumnya"
          className={`hidden sm:flex items-center justify-center w-11 h-11 rounded-full border transition-all duration-150 shrink-0 z-30 mr-2 lg:mr-5 ${
            canGoPrev
              ? 'bg-white/90 dark:bg-zinc-800/90 border-stone-200 dark:border-zinc-700 text-stone-800 dark:text-zinc-100 shadow-sm hover:scale-105 hover:bg-white dark:hover:bg-zinc-700 cursor-pointer'
              : 'bg-white/40 dark:bg-zinc-900/40 border-stone-200/50 dark:border-zinc-800/50 text-stone-300 dark:text-zinc-700 cursor-not-allowed'
          }`}
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        {/* Zoomable Viewport Container */}
        <div
          ref={stageRef}
          className="relative flex-1 flex items-center justify-center overflow-visible"
        >
          <div
            className="transition-transform duration-200 ease-out"
            style={{ transform: `scale(${zoom})`, transformOrigin: 'center center' }}
          >
            {effectiveMode === 'double' ? (
              /* DOUBLE SPREAD 3D FLIPBOOK ENGINE (Left Page = Image, Right Page = Text) */
              <div className="flipbook-perspective relative w-[740px] md:w-[840px] lg:w-[940px] h-[510px] md:h-[555px] lg:h-[600px] max-w-[86vw]">
                <div
                  className={`flipbook-stage-glide relative w-full h-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${stageShiftClass}`}
                >
                  {/* Realistic Book Base Shadow */}
                  {flippedCount > 0 && flippedCount < totalSheets && (
                    <div
                      className="absolute inset-0 rounded-xl pointer-events-none"
                      style={{
                        boxShadow: isDark
                          ? '0 28px 60px -15px rgba(0, 0, 0, 0.78), 0 8px 20px -6px rgba(0,0,0,0.6)'
                          : '0 28px 60px -15px rgba(24, 24, 27, 0.24), 0 10px 24px -8px rgba(24,24,27,0.14)',
                      }}
                    />
                  )}

                  {/* Left Stack Thickness Edge */}
                  {flippedCount > 0 && (
                    <div
                      className="absolute top-1.5 bottom-1.5 -left-2 w-2 rounded-l-sm pointer-events-none border-l border-y border-stone-300 dark:border-zinc-700"
                      style={{
                        background: isDark
                          ? 'repeating-linear-gradient(to right, #27272a, #27272a 1px, #18181b 2px)'
                          : 'repeating-linear-gradient(to right, #e7e2d5, #e7e2d5 1px, #f7f4ec 2px)',
                      }}
                    />
                  )}

                  {/* Right Stack Thickness Edge */}
                  {flippedCount < totalSheets && (
                    <div
                      className="absolute top-1.5 bottom-1.5 -right-2 w-2 rounded-r-sm pointer-events-none border-r border-y border-stone-300 dark:border-zinc-700"
                      style={{
                        background: isDark
                          ? 'repeating-linear-gradient(to left, #27272a, #27272a 1px, #18181b 2px)'
                          : 'repeating-linear-gradient(to left, #e7e2d5, #e7e2d5 1px, #f7f4ec 2px)',
                      }}
                    />
                  )}

                  {/* Physical Sheets */}
                  {sheets.map((sheet) => {
                    const isFlipped = sheet.sheetIndex < flippedCount;
                    const isDraggingThis = dragState?.sheetIndex === sheet.sheetIndex;
                    const isAnimatingThis = animatingSheet === sheet.sheetIndex;

                    let rotateYDeg = isFlipped ? -180 : 0;
                    if (isDraggingThis && dragState) {
                      rotateYDeg = -180 * dragState.progress;
                    }

                    let zIndex: number;
                    if (isDraggingThis || isAnimatingThis) {
                      zIndex = totalSheets + 20;
                    } else if (isFlipped) {
                      zIndex = sheet.sheetIndex + 1;
                    } else {
                      zIndex = totalSheets - sheet.sheetIndex;
                    }

                    const isTopRightInteractive =
                      !isDraggingThis && sheet.sheetIndex === flippedCount;
                    const isTopLeftInteractive =
                      !isDraggingThis && sheet.sheetIndex === flippedCount - 1;

                    const hoverAngleOffset =
                      isTopRightInteractive && cornerHover === 'next'
                        ? -7
                        : isTopLeftInteractive && cornerHover === 'prev'
                          ? 7
                          : 0;

                    const finalDeg = rotateYDeg + hoverAngleOffset;

                    return (
                      <div
                        key={sheet.sheetIndex}
                        style={{
                          zIndex,
                          transform: `rotateY(${finalDeg}deg)`,
                          transition: isDraggingThis
                            ? 'none'
                            : 'transform 650ms cubic-bezier(0.22, 0.85, 0.36, 1)',
                        }}
                        className="flipbook-sheet absolute top-0 left-1/2 w-1/2 h-full"
                      >
                        {/* FRONT FACE (Cover on Sheet 0, Story Text on Sheets 1..10) */}
                        <div
                          onPointerDown={(e) => {
                            if (sheet.sheetIndex === flippedCount) {
                              handleBookPointerDown('right', e);
                            }
                          }}
                          onPointerMove={handleBookPointerMove}
                          onPointerUp={handleBookPointerUp}
                          onPointerCancel={handleBookPointerUp}
                          onMouseEnter={() => {
                            if (sheet.sheetIndex === flippedCount) setCornerHover('next');
                          }}
                          onMouseLeave={() => setCornerHover(null)}
                          className={`flipbook-face absolute inset-0 rounded-r-xl overflow-hidden border border-stone-300/80 dark:border-zinc-700/80 ${
                            sheet.sheetIndex === flippedCount ? 'cursor-pointer' : ''
                          }`}
                          style={{
                            boxShadow:
                              flippedCount === 0 && sheet.sheetIndex === 0
                                ? isDark
                                  ? '0 24px 55px rgba(0,0,0,0.75)'
                                  : '0 24px 55px rgba(24,24,27,0.28)'
                                : 'none',
                          }}
                        >
                          <BookPageView
                            face={sheet.front}
                            side="right"
                            largeText={largeText}
                            isBookmarked={false}
                            onRestartBook={() => goToSpread(0, flippedCount - 1)}
                            onSelectOtherBook={onOpenLibrary}
                            onStartAssessment={onStartAssessment}
                            onStartCritical={onStartCritical}
                          />

                          {/* Corner Curl Visual Cue (Bottom Right) */}
                          {sheet.sheetIndex === flippedCount && (
                            <div
                              className={`absolute bottom-0 right-0 pointer-events-none transition-all duration-200 z-30 ${
                                cornerHover === 'next' ? 'w-11 h-11 opacity-100' : 'w-6 h-6 opacity-55'
                              }`}
                              style={{
                                background:
                                  'linear-gradient(135deg, transparent 48%, rgba(0,0,0,0.12) 50%, #f4efe3 52%, #e4dccb 100%)',
                                borderTopLeftRadius: '4px',
                              }}
                            />
                          )}
                        </div>

                        {/* BACK FACE (Full Left Illustration on Sheets 0..9, Back Cover on Sheet 10) */}
                        <div
                          onPointerDown={(e) => {
                            if (sheet.sheetIndex === flippedCount - 1) {
                              handleBookPointerDown('left', e);
                            }
                          }}
                          onPointerMove={handleBookPointerMove}
                          onPointerUp={handleBookPointerUp}
                          onPointerCancel={handleBookPointerUp}
                          onMouseEnter={() => {
                            if (sheet.sheetIndex === flippedCount - 1) setCornerHover('prev');
                          }}
                          onMouseLeave={() => setCornerHover(null)}
                          className={`flipbook-face flipbook-face-back absolute inset-0 rounded-l-xl overflow-hidden border border-stone-300/80 dark:border-zinc-700/80 ${
                            sheet.sheetIndex === flippedCount - 1 ? 'cursor-pointer' : ''
                          }`}
                          style={{
                            boxShadow:
                              flippedCount >= totalSheets && sheet.sheetIndex === totalSheets - 1
                                ? isDark
                                  ? '0 24px 55px rgba(0,0,0,0.75)'
                                  : '0 24px 55px rgba(24,24,27,0.28)'
                                : 'none',
                          }}
                        >
                          <BookPageView
                            face={sheet.back}
                            side="left"
                            largeText={largeText}
                            isBookmarked={false}
                            onRestartBook={() => goToSpread(0, flippedCount - 1)}
                            onSelectOtherBook={onOpenLibrary}
                            onStartAssessment={onStartAssessment}
                            onStartCritical={onStartCritical}
                          />

                          {/* Corner Curl Visual Cue (Bottom Left) */}
                          {sheet.sheetIndex === flippedCount - 1 && (
                            <div
                              className={`absolute bottom-0 left-0 pointer-events-none transition-all duration-200 z-30 ${
                                cornerHover === 'prev' ? 'w-11 h-11 opacity-100' : 'w-6 h-6 opacity-55'
                              }`}
                              style={{
                                background:
                                  'linear-gradient(225deg, transparent 48%, rgba(0,0,0,0.12) 50%, #f4efe3 52%, #e4dccb 100%)',
                                borderTopRightRadius: '4px',
                              }}
                            />
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : (
              /* SINGLE PAGE MOBILE / COMPACT 3D FLIP VIEW */
              <div
                onPointerDown={handleSinglePointerDown}
                onPointerUp={handleSinglePointerUp}
                className="flipbook-perspective relative w-[92vw] max-w-[440px] h-[540px] sm:h-[580px]"
              >
                <div
                  className={`w-full h-full rounded-xl overflow-hidden border border-stone-300 dark:border-zinc-700 shadow-2xl transition-all duration-300 ease-out ${
                    singleFlipDir === 'next'
                      ? 'animate-[flipSingleNext_380ms_ease-out]'
                      : singleFlipDir === 'prev'
                        ? 'animate-[flipSinglePrev_380ms_ease-out]'
                        : ''
                  }`}
                >
                  <BookPageView
                    face={singleFace}
                    side="single"
                    largeText={largeText}
                    isBookmarked={false}
                    onRestartBook={() => goToSpread(0)}
                    onSelectOtherBook={onOpenLibrary}
                    onStartAssessment={onStartAssessment}
                    onStartCritical={onStartCritical}
                  />
                </div>

                {/* Mobile quick tap prev/next controls */}
                <div className="flex items-center justify-between mt-3 sm:hidden px-1">
                  <button
                    type="button"
                    onClick={handlePrev}
                    disabled={!canGoPrev}
                    className="px-4 py-2.5 rounded-lg bg-white dark:bg-zinc-800 border border-stone-200 dark:border-zinc-700 text-xs font-medium disabled:opacity-40 cursor-pointer"
                  >
                    Sebelumnya
                  </button>
                  <span className="font-mono-num text-xs text-stone-500 dark:text-zinc-400">
                    {pageLabel}
                  </span>
                  <button
                    type="button"
                    onClick={handleNext}
                    disabled={!canGoNext}
                    className="px-4 py-2.5 rounded-lg bg-stone-900 dark:bg-amber-500 text-white dark:text-stone-950 text-xs font-medium disabled:opacity-40 cursor-pointer"
                  >
                    Berikutnya
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Navigation Arrow */}
        <button
          type="button"
          onClick={handleNext}
          disabled={!canGoNext}
          aria-label="Halaman berikutnya"
          className={`hidden sm:flex items-center justify-center w-11 h-11 rounded-full border transition-all duration-150 shrink-0 z-30 ml-2 lg:ml-5 ${
            canGoNext
              ? 'bg-white/90 dark:bg-zinc-800/90 border-stone-200 dark:border-zinc-700 text-stone-800 dark:text-zinc-100 shadow-sm hover:scale-105 hover:bg-white dark:hover:bg-zinc-700 cursor-pointer'
              : 'bg-white/40 dark:bg-zinc-900/40 border-stone-200/50 dark:border-zinc-800/50 text-stone-300 dark:text-zinc-700 cursor-not-allowed'
          }`}
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* FlipHTML5 Thumbnail Strip Drawer */}
      {showThumbnails && (
        <div className="w-full max-w-5xl mb-3 p-3 rounded-xl bg-white/95 dark:bg-zinc-900/95 border border-stone-200 dark:border-zinc-800 shadow-lg backdrop-blur-sm z-30">
          <div className="flex items-center justify-between mb-2 px-1">
            <span className="text-xs font-semibold text-stone-700 dark:text-zinc-200">
              Miniatur Halaman (Sampul & 10 Halaman Cerita)
            </span>
            <button
              type="button"
              onClick={() => setShowThumbnails(false)}
              className="text-xs text-stone-500 hover:text-stone-900 dark:text-zinc-400 dark:hover:text-zinc-100 cursor-pointer"
            >
              Tutup
            </button>
          </div>
          <div className="flex items-stretch gap-2.5 overflow-x-auto pb-1">
            {/* Cover thumbnail */}
            <button
              type="button"
              onClick={() => {
                goToSpread(0);
                setShowThumbnails(false);
              }}
              className={`flex flex-col justify-between w-24 shrink-0 rounded-lg p-1.5 text-left border transition-all cursor-pointer ${
                currentSpreadIndex === 0
                  ? 'border-amber-600 bg-amber-50/70 dark:bg-amber-950/30 dark:border-amber-500'
                  : 'border-stone-200 dark:border-zinc-700 bg-stone-50 dark:bg-zinc-800/70 hover:border-stone-400'
              }`}
            >
              <div className="w-full h-14 rounded overflow-hidden bg-stone-200 dark:bg-zinc-700">
                <img
                  src={book.coverImage}
                  alt="Sampul"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <span className="mt-1.5 text-[10px] font-semibold text-stone-800 dark:text-zinc-200">
                Sampul
              </span>
            </button>

            {book.spreads.map((sp) => {
              const isActive = currentSpreadIndex === sp.pageNumber;
              return (
                <button
                  key={sp.id}
                  type="button"
                  onClick={() => {
                    goToSpread(sp.pageNumber);
                    setShowThumbnails(false);
                  }}
                  className={`flex flex-col justify-between w-28 shrink-0 rounded-lg p-1.5 text-left border transition-all cursor-pointer ${
                    isActive
                      ? 'border-amber-600 bg-amber-50/70 dark:bg-amber-950/30 dark:border-amber-500'
                      : 'border-stone-200 dark:border-zinc-700 bg-stone-50 dark:bg-zinc-800/70 hover:border-stone-400 dark:hover:border-zinc-500'
                  }`}
                >
                  <div className="grid grid-cols-2 gap-1 h-14 w-full rounded overflow-hidden border border-stone-200 dark:border-zinc-700 bg-white dark:bg-zinc-900">
                    <img
                      src={sp.image}
                      alt={`Halaman ${sp.pageNumber}`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <div className="p-1 text-[7px] leading-tight text-stone-600 dark:text-zinc-300 overflow-hidden">
                      {sp.text}
                    </div>
                  </div>
                  <div className="mt-1.5 flex items-center justify-between text-[10px] font-mono-num text-stone-700 dark:text-zinc-300">
                    <span>Hal. {sp.pageNumber}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Inline error notice if storyteller TTS fails */}
      {speechError && (
        <div
          role="alert"
          className="w-full max-w-5xl mb-2 px-3.5 py-2 rounded-lg bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 text-xs text-rose-800 dark:text-rose-200 flex items-center justify-between gap-3 z-30"
        >
          <span>{speechError}</span>
          <button
            type="button"
            onClick={() => setSpeechError(null)}
            className="font-semibold underline underline-offset-2 shrink-0 cursor-pointer"
          >
            Tutup
          </button>
        </div>
      )}

      {/* FlipHTML5 Bottom Control Dock */}
      <div className="w-full max-w-5xl rounded-xl bg-white/95 dark:bg-zinc-900/95 border border-stone-200 dark:border-zinc-800 shadow-sm px-3 py-2 flex flex-wrap items-center justify-between gap-2 z-30">
        {/* Left: Book Page Navigation */}
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={handleFirst}
            disabled={!canGoPrev}
            title="Sampul depan"
            aria-label="Sampul depan"
            className="p-2 rounded-lg text-stone-600 dark:text-zinc-300 hover:bg-stone-100 dark:hover:bg-zinc-800 disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
          >
            <ChevronsLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handlePrev}
            disabled={!canGoPrev}
            title="Sebelumnya"
            aria-label="Halaman sebelumnya"
            className="p-2 rounded-lg text-stone-600 dark:text-zinc-300 hover:bg-stone-100 dark:hover:bg-zinc-800 disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          {showJumpInput ? (
            <form onSubmit={handleJumpSubmit} className="flex items-center gap-1 px-1">
              <input
                type="number"
                min={0}
                max={totalSpreads}
                value={pageInput}
                onChange={(e) => setPageInput(e.target.value)}
                onBlur={() => setShowJumpInput(false)}
                autoFocus
                placeholder="0-10"
                className="w-14 px-2 py-1 text-xs font-mono-num rounded border border-stone-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-stone-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </form>
          ) : (
            <button
              type="button"
              onClick={() => {
                setPageInput(String(Math.min(totalSpreads, currentSpreadIndex)));
                setShowJumpInput(true);
              }}
              title="Klik untuk lompat ke halaman 0–10"
              className="px-2.5 py-1.5 rounded-lg text-xs font-mono-num text-stone-700 dark:text-zinc-200 hover:bg-stone-100 dark:hover:bg-zinc-800 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {pageLabel}
            </button>
          )}

          <button
            type="button"
            onClick={handleNext}
            disabled={!canGoNext}
            title="Berikutnya"
            aria-label="Halaman berikutnya"
            className="p-2 rounded-lg text-stone-600 dark:text-zinc-300 hover:bg-stone-100 dark:hover:bg-zinc-800 disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleLast}
            disabled={flippedCount >= totalSpreads}
            title="Halaman terakhir"
            aria-label="Halaman terakhir"
            className="p-2 rounded-lg text-stone-600 dark:text-zinc-300 hover:bg-stone-100 dark:hover:bg-zinc-800 disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
          >
            <ChevronsRight className="w-4 h-4" />
          </button>
        </div>

        {/* Center: Read-Aloud & Auto-Flip Controls */}
        <div className="flex items-center gap-1.5">
          {isSpeechSupported() && (
            <button
              type="button"
              onClick={handleToggleSpeech}
              title={
                isLoadingSpeech
                  ? 'Membatalkan suara pendongeng'
                  : isSpeaking
                    ? 'Hentikan suara pendongeng'
                    : 'Dengarkan cerita dengan suara pendongeng'
              }
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isSpeaking || isLoadingSpeech
                  ? 'bg-amber-600 text-white'
                  : 'bg-stone-100 dark:bg-zinc-800 text-stone-700 dark:text-zinc-200 hover:bg-stone-200 dark:hover:bg-zinc-700'
              }`}
            >
              {isLoadingSpeech ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
              ) : (
                <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span>
                {isLoadingSpeech
                  ? 'Menyiapkan...'
                  : isSpeaking
                    ? 'Hentikan Suara'
                    : 'Bacakan Cerita'}
              </span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setAutoFlip((prev) => !prev)}
            title="Balik halaman otomatis setiap 7,5 detik"
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              autoFlip
                ? 'bg-stone-900 text-white dark:bg-amber-500 dark:text-stone-950'
                : 'text-stone-600 dark:text-zinc-300 hover:bg-stone-100 dark:hover:bg-zinc-800'
            }`}
          >
            {autoFlip ? (
              <Pause className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <Play className="w-3.5 h-3.5" aria-hidden="true" />
            )}
            <span className="hidden md:inline">{autoFlip ? 'Jeda' : 'Otomatis'}</span>
          </button>

          <button
            type="button"
            onClick={onStartAssessment}
            title="Buka uji pemahaman untuk cerita ini"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-amber-600 hover:bg-amber-700 text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ClipboardCheck className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Uji Pemahaman</span>
          </button>

          <button
            type="button"
            onClick={onStartCritical}
            title="Buka latihan berpikir kritis untuk cerita ini"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-stone-900 hover:bg-stone-800 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Brain className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Mari Berpikir Kritis</span>
            <span className="sm:hidden">Berpikir Kritis</span>
          </button>
        </div>

        {/* Right: FlipHTML5 Tools */}
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setShowThumbnails((prev) => !prev)}
            title="Miniatur semua halaman"
            aria-label="Miniatur semua halaman"
            className={`p-2 rounded-lg transition-colors cursor-pointer ${
              showThumbnails
                ? 'bg-stone-900 text-white dark:bg-amber-500 dark:text-stone-950'
                : 'text-stone-600 dark:text-zinc-300 hover:bg-stone-100 dark:hover:bg-zinc-800'
            }`}
          >
            <LayoutGrid className="w-4 h-4" />
          </button>

          <div className="hidden md:flex items-center gap-0.5 border-l border-stone-200 dark:border-zinc-800 pl-1 ml-0.5">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.85, Number((z - 0.15).toFixed(2))))}
              title="Perkecil tampilan"
              aria-label="Perkecil tampilan"
              className="p-2 rounded-lg text-stone-600 dark:text-zinc-300 hover:bg-stone-100 dark:hover:bg-zinc-800 cursor-pointer"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <span className="font-mono-num text-[11px] text-stone-500 dark:text-zinc-400 w-9 text-center">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(1.3, Number((z + 0.15).toFixed(2))))}
              title="Perbesar tampilan"
              aria-label="Perbesar tampilan"
              className="p-2 rounded-lg text-stone-600 dark:text-zinc-300 hover:bg-stone-100 dark:hover:bg-zinc-800 cursor-pointer"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => setLargeText((prev) => !prev)}
            title={largeText ? 'Ukuran teks normal' : 'Perbesar huruf cerita'}
            aria-label="Ubah ukuran huruf cerita"
            className={`p-2 rounded-lg transition-colors cursor-pointer ${
              largeText
                ? 'bg-stone-900 text-white dark:bg-amber-500 dark:text-stone-950'
                : 'text-stone-600 dark:text-zinc-300 hover:bg-stone-100 dark:hover:bg-zinc-800'
            }`}
          >
            <Type className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => setSoundEnabled((prev) => !prev)}
            title={soundEnabled ? 'Matikan suara membalik halaman' : 'Nyalakan suara membalik halaman'}
            aria-label="Suara membalik halaman"
            className="p-2 rounded-lg text-stone-600 dark:text-zinc-300 hover:bg-stone-100 dark:hover:bg-zinc-800 cursor-pointer"
          >
            {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4 opacity-50" />}
          </button>

          {!isMobileViewport && (
            <button
              type="button"
              onClick={() => setSpreadModePref((m) => (m === 'double' ? 'single' : 'double'))}
              title={
                spreadModePref === 'double'
                  ? 'Ganti ke tampilan 1 halaman'
                  : 'Ganti ke tampilan 2 halaman (Kiri Gambar, Kanan Teks)'
              }
              aria-label="Ganti mode 1 atau 2 halaman"
              className="p-2 rounded-lg text-stone-600 dark:text-zinc-300 hover:bg-stone-100 dark:hover:bg-zinc-800 cursor-pointer"
            >
              {spreadModePref === 'double' ? (
                <Columns2 className="w-4 h-4" />
              ) : (
                <FileText className="w-4 h-4" />
              )}
            </button>
          )}

          <button
            type="button"
            onClick={onToggleDark}
            title={isDark ? 'Mode baca siang' : 'Mode baca malam'}
            aria-label="Ganti mode siang atau malam"
            className="p-2 rounded-lg text-stone-600 dark:text-zinc-300 hover:bg-stone-100 dark:hover:bg-zinc-800 cursor-pointer"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={onToggleFullscreen}
            title={isFullscreen ? 'Keluar layar penuh' : 'Mode layar penuh'}
            aria-label="Mode layar penuh"
            className="hidden sm:inline-flex p-2 rounded-lg text-stone-600 dark:text-zinc-300 hover:bg-stone-100 dark:hover:bg-zinc-800 cursor-pointer"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </div>
  );
};
