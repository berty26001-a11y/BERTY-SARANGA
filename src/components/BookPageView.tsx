import React, { useState } from 'react';
import { Bookmark, BookOpen, Brain, ClipboardCheck, RotateCcw } from 'lucide-react';
import type { StoryBook, StorySpread } from '../data/stories';

export type BookFaceModel =
  | { kind: 'cover'; book: StoryBook }
  | { kind: 'backcover'; book: StoryBook }
  | { kind: 'illustration'; book: StoryBook; spread: StorySpread }
  | { kind: 'text'; book: StoryBook; spread: StorySpread }
  | { kind: 'combined'; book: StoryBook; spread: StorySpread };

interface BookPageViewProps {
  face: BookFaceModel;
  side: 'left' | 'right' | 'single';
  largeText: boolean;
  isBookmarked: boolean;
  onRestartBook?: () => void;
  onSelectOtherBook?: () => void;
  onStartAssessment?: () => void;
  onStartCritical?: () => void;
}

export const BookPageView: React.FC<BookPageViewProps> = ({
  face,
  side,
  largeText,
  isBookmarked,
  onRestartBook,
  onSelectOtherBook,
  onStartAssessment,
  onStartCritical,
}) => {
  const [imgError, setImgError] = useState(false);

  const spineOverlayClass =
    side === 'left'
      ? 'spine-shadow-left'
      : side === 'right'
        ? 'spine-shadow-right'
        : '';

  // 1. Front Cover (matches video cover layout: illustration top + crisp editorial white title band bottom)
  if (face.kind === 'cover') {
    const { book } = face;
    return (
      <div className="relative w-full h-full overflow-hidden select-none bg-[#fcfbf8] dark:bg-zinc-900 flex flex-col justify-between">
        {/* Hardcover spine crease groove */}
        <div
          className="absolute inset-y-0 left-0 w-3.5 pointer-events-none z-20"
          style={{
            background:
              'linear-gradient(to right, rgba(0,0,0,0.28), rgba(255,255,255,0.26) 40%, rgba(0,0,0,0.08) 72%, transparent)',
          }}
        />

        {/* Cover Painting */}
        <div className="relative flex-1 min-h-0 w-full overflow-hidden bg-stone-200 dark:bg-zinc-800">
          {!imgError ? (
            <img
              src={book.coverImage}
              alt={`Sampul buku ${book.title}`}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover object-top"
            />
          ) : (
            <div
              className="w-full h-full flex items-center justify-center"
              style={{
                background: `linear-gradient(150deg, ${book.accentHex}, #18181b)`,
              }}
            >
              <BookOpen className="w-14 h-14 text-white/40" aria-hidden="true" />
            </div>
          )}
        </div>

        {/* Crisp Editorial White Title Band at Bottom (matching video cover) */}
        <div className="relative z-10 px-6 sm:px-8 py-4 sm:py-5 bg-[#fcfbf8] dark:bg-zinc-900 border-t border-stone-200/80 dark:border-zinc-800 text-center">
          <div className="w-full border-t border-stone-300/70 dark:border-zinc-700 pt-3">
            <h2 className="font-book text-base sm:text-[19px] font-semibold leading-snug text-stone-900 dark:text-zinc-50 [text-wrap:balance]">
              {book.title}
            </h2>
            {book.author.trim() && (
              <p className="mt-1.5 text-[11px] tracking-wider uppercase text-stone-500 dark:text-zinc-400">
                {book.author}
              </p>
            )}
          </div>
          <div className="mt-2.5 pt-2 border-t border-stone-200/60 dark:border-zinc-800 text-[11px] text-amber-700 dark:text-amber-400 font-medium">
            Klik atau geser untuk membuka buku
          </div>
        </div>
      </div>
    );
  }

  // 2. Back Cover
  if (face.kind === 'backcover') {
    const { book } = face;
    return (
      <div
        className="relative w-full h-full overflow-hidden select-none flex flex-col justify-between p-6 sm:p-8 text-white"
        style={{
          background: `linear-gradient(155deg, ${book.accentHex} 0%, #171923 100%)`,
        }}
      >
        <div
          className="absolute inset-y-0 right-0 w-4 pointer-events-none"
          style={{
            background:
              'linear-gradient(to left, rgba(0,0,0,0.4), rgba(255,255,255,0.12) 45%, transparent)',
          }}
        />

        <div className="relative z-10">
          <p className="text-xs tracking-widest uppercase text-amber-200/80">
            Penutup Cerita
          </p>
          <h3 className="font-book text-2xl font-semibold mt-3 text-white [text-wrap:balance]">
            {book.title}
          </h3>
          <p className="mt-4 text-sm leading-relaxed text-stone-100/90">
            {book.synopsis}
          </p>
        </div>

        <div className="relative z-10 border-t border-white/20 pt-5 space-y-3">
          <div className="text-xs text-stone-200/90 space-y-1">
            {book.author.trim() && <p>Penulis: {book.author}</p>}
            <p>Kategori: {book.category}</p>
          </div>

          <div className="flex flex-col gap-2 pt-1">
            <div className="flex flex-col sm:flex-row gap-2">
              {onStartAssessment && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onStartAssessment();
                  }}
                  onPointerDown={(e) => e.stopPropagation()}
                  className="flex-1 py-2.5 px-3 rounded-lg bg-amber-400 hover:bg-amber-300 text-stone-950 font-semibold text-xs sm:text-sm transition-colors cursor-pointer whitespace-nowrap"
                >
                  Uji Pemahaman
                </button>
              )}
              {onStartCritical && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onStartCritical();
                  }}
                  onPointerDown={(e) => e.stopPropagation()}
                  className="flex-1 py-2.5 px-3 rounded-lg bg-emerald-400 hover:bg-emerald-300 text-stone-950 font-semibold text-xs sm:text-sm transition-colors cursor-pointer whitespace-nowrap"
                >
                  Mari Berpikir Kritis
                </button>
              )}
            </div>
            <div className="flex flex-col sm:flex-row gap-2">
              {onRestartBook && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onRestartBook();
                  }}
                  onPointerDown={(e) => e.stopPropagation()}
                  className="flex-1 py-2.5 px-4 rounded-lg bg-white/15 hover:bg-white/25 text-white font-medium text-xs sm:text-sm transition-colors cursor-pointer whitespace-nowrap"
                >
                  Baca dari Awal
                </button>
              )}
              {onSelectOtherBook && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectOtherBook();
                  }}
                  onPointerDown={(e) => e.stopPropagation()}
                  className="flex-1 py-2.5 px-4 rounded-lg bg-white text-stone-900 font-semibold text-xs sm:text-sm hover:bg-amber-50 transition-colors cursor-pointer whitespace-nowrap"
                >
                  Pilih Cerita Lain
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 3. Left Page: Full Illustration Image (matches video left page!)
  if (face.kind === 'illustration') {
    const { book, spread } = face;
    return (
      <div className="relative w-full h-full overflow-hidden select-none bg-[#fcfbf8] dark:bg-zinc-900">
        {!imgError ? (
          <img
            src={spread.image}
            alt={`Ilustrasi halaman ${spread.pageNumber} — ${book.title}`}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-stone-100 dark:bg-zinc-800">
            <BookOpen className="w-10 h-10 text-stone-400 mb-2" aria-hidden="true" />
            <span className="text-xs text-stone-500 dark:text-zinc-400">
              Ilustrasi Halaman {spread.pageNumber}
            </span>
          </div>
        )}

        {/* Spine gutter depth shadow on the inner right edge */}
        {spineOverlayClass && (
          <div className={`absolute inset-0 pointer-events-none z-20 ${spineOverlayClass}`} />
        )}
      </div>
    );
  }

  // 4. Right Page: Clean Storybook Text Page (matches video right page!)
  if (face.kind === 'text') {
    const { book, spread } = face;
    return (
      <div className="relative w-full h-full book-paper-surface text-stone-800 dark:text-zinc-100 flex flex-col justify-between px-7 sm:px-11 py-6 sm:py-8 select-none overflow-hidden">
        {/* Spine gutter depth shadow on the inner left edge */}
        {spineOverlayClass && (
          <div className={`absolute inset-0 pointer-events-none z-20 ${spineOverlayClass}`} />
        )}

        {/* Bookmark Ribbon */}
        {isBookmarked && (
          <div
            className="absolute top-0 right-6 z-30 flex flex-col items-center pointer-events-none"
            aria-label="Halaman ditandai"
          >
            <div className="bg-amber-600 text-white px-2 pt-2 pb-1.5 shadow-sm rounded-b-sm flex items-center text-[10px]">
              <Bookmark className="w-3 h-3 fill-current" aria-hidden="true" />
            </div>
          </div>
        )}

        {/* Top Header (Author credit if present, subtle spacing like video) */}
        <div className="relative z-10 flex items-center justify-end min-h-[20px]">
          {book.authorHeader && (
            <span className="font-book text-[10px] tracking-[0.18em] uppercase text-stone-400 dark:text-zinc-500">
              {book.authorHeader}
            </span>
          )}
        </div>

        {/* Center Vertically-Aligned Book Prose */}
        <div className="relative z-10 flex-1 flex flex-col justify-center my-auto py-4">
          <p
            className={`font-book text-stone-800 dark:text-zinc-100 text-left ${
              spread.isDropCap ? 'storybook-dropcap' : ''
            } ${
              largeText
                ? 'text-[16.5px] sm:text-[18.5px] leading-[1.82]'
                : 'text-[14.5px] sm:text-[16.5px] leading-[1.78]'
            }`}
          >
            {spread.text}
          </p>

          {/* Final Page Actions: Uji Pemahaman + Mari Berpikir Kritis + Baca dari Awal */}
          {spread.isFinal && (
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
              {onStartAssessment && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onStartAssessment();
                  }}
                  onPointerDown={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-amber-600 hover:bg-amber-700 text-white text-xs sm:text-sm font-semibold shadow-xs transition-colors cursor-pointer"
                >
                  <ClipboardCheck className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Uji Pemahaman</span>
                </button>
              )}

              {onStartCritical && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onStartCritical();
                  }}
                  onPointerDown={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-stone-900 hover:bg-stone-800 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white text-xs sm:text-sm font-semibold shadow-xs transition-colors cursor-pointer"
                >
                  <Brain className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Mari Berpikir Kritis</span>
                </button>
              )}

              {onRestartBook && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onRestartBook();
                  }}
                  onPointerDown={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-stone-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-xs sm:text-sm font-medium text-stone-700 dark:text-zinc-200 shadow-xs hover:bg-stone-50 dark:hover:bg-zinc-700 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Baca dari Awal</span>
                </button>
              )}
            </div>
          )}
        </div>

        {/* Bottom-Right Page Number (clean single number matching video) */}
        <div className="relative z-10 flex items-center justify-end min-h-[20px]">
          <span className="font-mono-num text-xs text-stone-400 dark:text-zinc-500">
            {spread.pageNumber}
          </span>
        </div>
      </div>
    );
  }

  // 5. Combined Single-Page Mobile Card (Top Image + Bottom Text)
  const { book, spread } = face;
  return (
    <div className="relative w-full h-full book-paper-surface text-stone-800 dark:text-zinc-100 flex flex-col overflow-hidden select-none">
      {isBookmarked && (
        <div
          className="absolute top-0 right-4 z-30 bg-amber-600 text-white px-2 pt-2 pb-1.5 shadow-sm rounded-b-sm"
          aria-label="Halaman ditandai"
        >
          <Bookmark className="w-3 h-3 fill-current" aria-hidden="true" />
        </div>
      )}

      {/* Top Illustration */}
      <div className="relative w-full h-[46%] shrink-0 bg-stone-100 dark:bg-zinc-800 border-b border-stone-200 dark:border-zinc-700 overflow-hidden">
        {!imgError ? (
          <img
            src={spread.image}
            alt={`Ilustrasi halaman ${spread.pageNumber} — ${book.title}`}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <BookOpen className="w-8 h-8 text-stone-400" aria-hidden="true" />
          </div>
        )}
      </div>

      {/* Bottom Story Text */}
      <div className="flex-1 flex flex-col justify-between p-5 overflow-y-auto">
        <div className="my-auto">
          <p
            className={`font-book text-stone-800 dark:text-zinc-100 leading-relaxed ${
              spread.isDropCap ? 'storybook-dropcap' : ''
            } ${largeText ? 'text-[15.5px] leading-[1.72]' : 'text-[13.5px] leading-[1.68]'}`}
          >
            {spread.text}
          </p>

          {spread.isFinal && (
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {onStartAssessment && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onStartAssessment();
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold cursor-pointer"
                >
                  <ClipboardCheck className="w-3 h-3" aria-hidden="true" />
                  <span>Uji Pemahaman</span>
                </button>
              )}
              {onStartCritical && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onStartCritical();
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-stone-900 dark:bg-emerald-600 text-white text-xs font-semibold cursor-pointer"
                >
                  <Brain className="w-3 h-3" aria-hidden="true" />
                  <span>Mari Berpikir Kritis</span>
                </button>
              )}
              {onRestartBook && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onRestartBook();
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-stone-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-xs font-medium text-stone-700 dark:text-zinc-200 cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" aria-hidden="true" />
                  <span>Baca dari Awal</span>
                </button>
              )}
            </div>
          )}
        </div>

        <div className="flex items-center justify-between pt-2 text-[11px] text-stone-400 dark:text-zinc-500">
          <span className="truncate">{spread.label}</span>
          <span className="font-mono-num shrink-0">{spread.pageNumber}</span>
        </div>
      </div>
    </div>
  );
};

