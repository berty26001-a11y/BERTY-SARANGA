import React from 'react';
import { Bookmark, Trash2, X } from 'lucide-react';
import type { StoryBook } from '../data/stories';

export type ActivePanel = 'toc' | 'bookmarks' | 'guide' | null;

interface ReaderPanelsProps {
  activePanel: ActivePanel;
  onClose: () => void;
  book: StoryBook;
  currentSpreadIndex: number;
  onSelectSpread: (spreadIndex: number) => void;
  bookmarks: number[];
  onRemoveBookmark: (spreadIndex: number) => void;
}

export const ReaderPanels: React.FC<ReaderPanelsProps> = ({
  activePanel,
  onClose,
  book,
  currentSpreadIndex,
  onSelectSpread,
  bookmarks,
  onRemoveBookmark,
}) => {
  if (!activePanel) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-stone-950/40 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="w-full max-w-md h-full bg-white dark:bg-zinc-900 border-l border-stone-200 dark:border-zinc-800 shadow-2xl flex flex-col justify-between overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-stone-200 dark:border-zinc-800 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs uppercase tracking-widest text-stone-500 dark:text-zinc-400 truncate">
              {book.title}
            </p>
            <h2 className="font-display text-xl font-bold text-stone-900 dark:text-zinc-50 mt-0.5">
              {activePanel === 'toc'
                ? 'Daftar Isi Halaman'
                : activePanel === 'bookmarks'
                  ? 'Penanda Tersimpan'
                  : 'Panduan Membaca'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup panel"
            className="p-2 rounded-lg text-stone-500 hover:text-stone-900 hover:bg-stone-100 dark:text-zinc-400 dark:hover:text-zinc-100 dark:hover:bg-zinc-800 cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {activePanel === 'toc' && (
            <ul className="divide-y divide-stone-100 dark:divide-zinc-800">
              <li className="py-1.5">
                <button
                  type="button"
                  onClick={() => {
                    onSelectSpread(0);
                    onClose();
                  }}
                  className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg text-left transition-colors cursor-pointer ${
                    currentSpreadIndex === 0
                      ? 'bg-amber-50 dark:bg-amber-950/30 text-amber-900 dark:text-amber-200'
                      : 'hover:bg-stone-50 dark:hover:bg-zinc-800/70 text-stone-800 dark:text-zinc-200'
                  }`}
                >
                  <div className="min-w-0">
                    <p className="text-xs text-stone-500 dark:text-zinc-400">Sampul Depan</p>
                    <p className="text-sm font-semibold mt-0.5 truncate">{book.title}</p>
                  </div>
                  <span className="font-mono-num text-xs text-stone-500 dark:text-zinc-400 shrink-0">
                    Sampul
                  </span>
                </button>
              </li>

              {book.spreads.map((sp) => {
                const isActive = sp.pageNumber === currentSpreadIndex;
                return (
                  <li key={sp.id} className="py-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        onSelectSpread(sp.pageNumber);
                        onClose();
                      }}
                      className={`w-full flex items-start justify-between gap-3 px-3 py-2.5 rounded-lg text-left transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-amber-50 dark:bg-amber-950/30 text-amber-900 dark:text-amber-200'
                          : 'hover:bg-stone-50 dark:hover:bg-zinc-800/70 text-stone-800 dark:text-zinc-200'
                      }`}
                    >
                      <div className="min-w-0">
                        <p className="text-xs text-stone-500 dark:text-zinc-400">{sp.label}</p>
                        <p className="text-sm font-medium mt-0.5 line-clamp-1">{sp.text}</p>
                      </div>
                      <span className="font-mono-num text-xs text-stone-500 dark:text-zinc-400 shrink-0 mt-1">
                        Hal. {sp.pageNumber}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}

          {activePanel === 'bookmarks' && (
            <div>
              {bookmarks.length === 0 ? (
                <div className="py-12 text-center space-y-2">
                  <Bookmark
                    className="w-8 h-8 text-stone-300 dark:text-zinc-700 mx-auto"
                    aria-hidden="true"
                  />
                  <p className="text-sm font-medium text-stone-700 dark:text-zinc-300">
                    Belum ada halaman yang ditandai
                  </p>
                  <p className="text-xs text-stone-500 dark:text-zinc-400 max-w-xs mx-auto leading-relaxed">
                    Tekan ikon penanda di bilah bawah saat membaca untuk menyimpan halaman favoritmu.
                  </p>
                </div>
              ) : (
                <ul className="divide-y divide-stone-100 dark:divide-zinc-800">
                  {bookmarks
                    .slice()
                    .sort((a, b) => a - b)
                    .map((spreadIdx) => {
                      const sp = book.spreads[spreadIdx - 1];
                      if (!sp) return null;
                      return (
                        <li
                          key={spreadIdx}
                          className="py-3 flex items-center justify-between gap-3"
                        >
                          <button
                            type="button"
                            onClick={() => {
                              onSelectSpread(spreadIdx);
                              onClose();
                            }}
                            className="flex-1 text-left min-w-0 hover:text-amber-700 dark:hover:text-amber-400 cursor-pointer"
                          >
                            <p className="text-xs font-mono-num text-stone-500 dark:text-zinc-400">
                              Halaman {sp.pageNumber} · {sp.label}
                            </p>
                            <p className="text-sm font-medium text-stone-800 dark:text-zinc-100 truncate mt-0.5">
                              {sp.text}
                            </p>
                          </button>
                          <button
                            type="button"
                            onClick={() => onRemoveBookmark(spreadIdx)}
                            aria-label={`Hapus penanda halaman ${spreadIdx}`}
                            className="p-2 rounded-lg text-stone-400 hover:text-red-600 hover:bg-stone-100 dark:hover:bg-zinc-800 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </li>
                      );
                    })}
                </ul>
              )}
            </div>
          )}

          {activePanel === 'guide' && (
            <div className="space-y-6 text-sm text-stone-700 dark:text-zinc-300">
              <div>
                <h3 className="font-semibold text-stone-900 dark:text-zinc-100 mb-2">
                  Cara Membalik Halaman Buku 3D
                </h3>
                <ul className="space-y-2.5 text-xs sm:text-sm leading-relaxed">
                  <li>
                    <span className="font-semibold text-stone-900 dark:text-zinc-100">
                      1. Tata Letak Kiri Gambar & Kanan Teks:
                    </span>{' '}
                    Saat buku terbuka, sisi kiri selalu menampilkan ilustrasi penuh dan sisi kanan menampilkan teks cerita yang sesuai.
                  </li>
                  <li>
                    <span className="font-semibold text-stone-900 dark:text-zinc-100">
                      2. Klik atau Seret Halaman:
                    </span>{' '}
                    Klik halaman kanan/kiri atau seret ke samping untuk membalik lembar dengan efek lengkung 3D bergaya FlipHTML5.
                  </li>
                  <li>
                    <span className="font-semibold text-stone-900 dark:text-zinc-100">
                      3. Bacakan Cerita & Putar Otomatis:
                    </span>{' '}
                    Gunakan tombol di bilah bawah agar cerita dibacakan dalam Bahasa Indonesia.
                  </li>
                </ul>
              </div>

              <div className="pt-4 border-t border-stone-200 dark:border-zinc-800">
                <h3 className="font-semibold text-stone-900 dark:text-zinc-100 mb-2">
                  Pintasan Keyboard
                </h3>
                <dl className="space-y-2 text-xs">
                  <div className="flex items-center justify-between py-1">
                    <dt>Halaman Berikutnya</dt>
                    <dd className="font-mono-num px-2 py-0.5 rounded bg-stone-100 dark:bg-zinc-800 text-stone-800 dark:text-zinc-200">
                      Panah Kanan
                    </dd>
                  </div>
                  <div className="flex items-center justify-between py-1">
                    <dt>Halaman Sebelumnya</dt>
                    <dd className="font-mono-num px-2 py-0.5 rounded bg-stone-100 dark:bg-zinc-800 text-stone-800 dark:text-zinc-200">
                      Panah Kiri
                    </dd>
                  </div>
                  <div className="flex items-center justify-between py-1">
                    <dt>Sampul / Halaman Akhir</dt>
                    <dd className="font-mono-num px-2 py-0.5 rounded bg-stone-100 dark:bg-zinc-800 text-stone-800 dark:text-zinc-200">
                      Home / End
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-stone-200 dark:border-zinc-800 bg-stone-50 dark:bg-zinc-950/60">
          <button
            type="button"
            onClick={onClose}
            className="w-full py-2.5 px-4 rounded-lg bg-stone-900 dark:bg-zinc-100 text-white dark:text-stone-950 text-sm font-semibold hover:bg-stone-800 dark:hover:bg-white transition-colors cursor-pointer"
          >
            Kembali Membaca
          </button>
        </div>
      </div>
    </div>
  );
};
