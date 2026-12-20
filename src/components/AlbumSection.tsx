import { useRef, useState } from 'react';
import { Camera, ChevronLeft, ChevronRight, Trash2 } from 'lucide-react';
import { ASSETS } from '../assets';
import { playSoftTick } from '../utils/audio';

export interface AlbumPageItem {
  id: string;
  chapter: string;
  title: string;
  caption: string;
  dateLabel: string;
  gradient: string;
  icon: string;
}

const GRADIENT_POOL = [
  'linear-gradient(145deg, #ffe4ec 0%, #fecdd3 55%, #f9a8d4 100%)',
  'linear-gradient(145deg, #e0e7ff 0%, #dbeafe 55%, #fce7f3 100%)',
  'linear-gradient(145deg, #fef3c7 0%, #fed7aa 52%, #fecaca 100%)',
  'linear-gradient(145deg, #f3e8ff 0%, #fbcfe8 55%, #fde2e4 100%)',
  'linear-gradient(145deg, #dcfce7 0%, #e0f2fe 55%, #fce7f3 100%)',
  'linear-gradient(145deg, #fce7f3 0%, #fbcfe8 55%, #fda4af 100%)',
];

export const ALBUM_MAX_SLOTS = 20;

export const ALBUM_PAGES: AlbumPageItem[] = [
  {
    id: 'a1',
    chapter: 'Page 01',
    title: 'Where It Began',
    caption: 'Funny how an ordinary day turned quietly unforgettable the moment you walked in.',
    dateLabel: 'tap the camera icon to insert photo',
    gradient: GRADIENT_POOL[0],
    icon: '💌',
  },
  {
    id: 'a2',
    chapter: 'Page 02',
    title: 'Endless Talks',
    caption: 'From tiny everyday updates to 2am daydreams, talking with you is always home.',
    dateLabel: 'Page 02',
    gradient: GRADIENT_POOL[1],
    icon: '🌙',
  },
  {
    id: 'a3',
    chapter: 'Page 03',
    title: 'Your Whole Laugh',
    caption: 'The sound that turns every gray afternoon golden without even trying.',
    dateLabel: 'Page 03',
    gradient: GRADIENT_POOL[2],
    icon: '☀️',
  },
  {
    id: 'a4',
    chapter: 'Page 04',
    title: 'Tiny Adventures',
    caption: 'Every walk, coffee stop, and silly detour becomes a keepsake with you.',
    dateLabel: 'Page 04',
    gradient: GRADIENT_POOL[3],
    icon: '☕',
  },
  {
    id: 'a5',
    chapter: 'Page 05',
    title: 'Quiet Strength',
    caption: 'How brave, gentle, and deeply kind you are — even on days you don’t see it.',
    dateLabel: 'Page 05',
    gradient: GRADIENT_POOL[4],
    icon: '🌸',
  },
  {
    id: 'a6',
    chapter: 'Page 06',
    title: 'December Twenty-First',
    caption: 'Here is to celebrating you — softly, loudly, and completely — year after year.',
    dateLabel: '21 · 12',
    gradient: GRADIENT_POOL[5],
    icon: '🎀',
  },
  ...Array.from({ length: 14 }, (_, idx) => {
    const num = idx + 7;
    const label = String(num).padStart(2, '0');
    return {
      id: `a${num}`,
      chapter: `Page ${label}`,
      title: `Memory ${label}`,
      caption: 'Another page in our little story worth keeping forever.',
      dateLabel: `Page ${label}`,
      gradient: GRADIENT_POOL[num % GRADIENT_POOL.length],
      icon: ['💖', '✨', '🌷', '📸', '🎶', '🦋'][idx % 6],
    };
  }),
];

interface AlbumSectionProps {
  photos: Record<string, string>;
  captions?: Record<string, string>;
  onUploadFiles: (startId: string, files: FileList) => void;
  onRemovePhoto: (id: string) => void;
}

export function AlbumSection({
  photos,
  captions,
  onUploadFiles,
  onRemovePhoto,
}: AlbumSectionProps) {
  const totalSlides = ALBUM_PAGES.length + 2; // Cover + 20 Pages + Back Cover
  const [slideIdx, setSlideIdx] = useState(0);
  const [turnState, setTurnState] = useState<'idle' | 'turning-next' | 'turning-prev'>('idle');
  const startXRef = useRef<number | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const goTo = (nextIdx: number, direction: 'next' | 'prev') => {
    if (turnState !== 'idle' || nextIdx === slideIdx) return;
    playSoftTick();
    setTurnState(direction === 'next' ? 'turning-next' : 'turning-prev');
    window.setTimeout(() => {
      setSlideIdx(nextIdx);
      setTurnState('idle');
    }, 280);
  };

  const handleNext = () => goTo((slideIdx + 1) % totalSlides, 'next');
  const handlePrev = () => goTo((slideIdx - 1 + totalSlides) % totalSlides, 'prev');

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button, label, input')) return;
    startXRef.current = e.clientX;
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (startXRef.current === null) return;
    const dx = e.clientX - startXRef.current;
    startXRef.current = null;
    if (dx < -35) {
      handleNext();
    } else if (dx > 35) {
      handlePrev();
    } else if (Math.abs(dx) < 8) {
      handleNext();
    }
  };

  const isCover = slideIdx === 0;
  const isBack = slideIdx === totalSlides - 1;
  const page = !isCover && !isBack ? ALBUM_PAGES[slideIdx - 1] : null;
  const customSrc = page ? photos[page.id] : undefined;
  const displayTitle = page ? captions?.[page.id]?.trim() || page.title : '';
  const progressPct = ((slideIdx + 1) / totalSlides) * 100;

  return (
    <section id="album" className="relative px-6 py-20 bg-[#fff8f5] text-center overflow-hidden">
      {/* Hidden multi-file picker bound to current album page */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        multiple
        className="hidden"
        onChange={(e) => {
          if (e.target.files && e.target.files.length > 0 && page) {
            onUploadFiles(page.id, e.target.files);
          }
          e.target.value = '';
        }}
      />

      {/* Blush Rose Peeking Top-Left */}
      <img
        src={ASSETS.pinkRose}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="absolute -top-6 -left-10 w-36 h-36 object-cover rounded-full pointer-events-none select-none mix-blend-multiply mask-radial-soft opacity-95"
      />

      <div className="relative z-10">
        <p className="font-script text-[#c81d3a] text-[24px] leading-none">turn the pages of us</p>
        <h2 className="font-serif italic text-[42px] font-medium text-[#3b1e23] leading-tight mt-1">
          Our Little Album
        </h2>
        <div className="diamond-divider">
          <span />
        </div>
      </div>

      {/* 3D Book Stage */}
      <div className="album-stage relative z-10 mt-10 mx-auto max-w-[300px]">
        <div
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          className={`album-page relative h-[410px] rounded-[12px] cursor-pointer select-none shadow-[0_24px_48px_rgba(100,15,35,0.25)] ${
            turnState !== 'idle' ? turnState : ''
          }`}
        >
          {isCover ? (
            /* Hardcover Crimson Cover Matching Screenshot 11 */
            <div
              className="w-full h-full rounded-[12px] p-4 flex items-center justify-center relative"
              style={{
                background: 'linear-gradient(155deg, #b01835 0%, #961029 55%, #7e0c21 100%)',
              }}
            >
              <div className="w-full h-full rounded-[8px] border border-white/18 flex flex-col items-center justify-center px-6 text-white">
                <svg className="w-9 h-9 text-[#ff5a67] mb-5 drop-shadow-sm" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
                <h3 className="font-serif italic text-[36px] font-medium leading-tight">
                  Our Little Album
                </h3>
                <div className="w-12 h-px bg-white/30 my-4" />
                <p className="font-hand text-[22px] text-[#ffe1e6] tracking-wide">
                  Ashutosh &amp; Lavanya
                </p>
                <p className="mt-10 text-[10px] tracking-[0.26em] uppercase text-white/55 font-medium">
                  Swipe the Corner
                </p>
              </div>
            </div>
          ) : isBack ? (
            /* Back Cover */
            <div
              className="w-full h-full rounded-[12px] p-4 flex items-center justify-center"
              style={{
                background: 'linear-gradient(155deg, #961029 0%, #7d0c22 100%)',
              }}
            >
              <div className="w-full h-full rounded-[8px] border border-white/15 flex flex-col items-center justify-center px-6 text-white text-center">
                <p className="font-script text-[32px] text-[#fde68a]">To be continued...</p>
                <p className="mt-3 font-serif italic text-[17px] text-[#ffe4e8] leading-relaxed">
                  So many more blank pages waiting for our favorite memories ahead.
                </p>
                <p className="mt-8 text-[10px] tracking-[0.24em] uppercase text-white/60">
                  Tap to close cover
                </p>
              </div>
            </div>
          ) : (
            /* Inside Memory Page (1–20) with subtle inline insert/remove controls */
            <div className="w-full h-full rounded-[12px] bg-[#fffdfa] border border-[#9b1b30]/12 p-4 flex flex-col justify-between text-left relative overflow-hidden">
              <div
                className="absolute inset-y-0 left-0 w-4 pointer-events-none"
                style={{ background: 'linear-gradient(90deg, rgba(110,30,45,0.12), transparent)' }}
                aria-hidden="true"
              />

              <div
                className="w-full h-[236px] rounded-[8px] overflow-hidden flex flex-col items-center justify-center relative px-3"
                style={{ background: page!.gradient }}
              >
                {customSrc ? (
                  <img
                    src={customSrc}
                    alt={displayTitle}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <>
                    <span className="text-5xl mb-2 drop-shadow-sm" role="img" aria-label={displayTitle}>
                      {page!.icon}
                    </span>
                    <span className="font-hand text-[#3b1e23]/75 text-sm text-center">
                      {page!.dateLabel}
                    </span>
                  </>
                )}

                {/* Subtle inline photo insert/remove buttons */}
                <div className="absolute top-2.5 right-2.5 flex items-center gap-1.5 z-20">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      fileInputRef.current?.click();
                    }}
                    aria-label={`Insert photo into page ${slideIdx} (select up to 20)`}
                    title="Insert photo (select up to 20)"
                    className="w-8 h-8 rounded-full bg-white/85 text-[#9b1b30] hover:bg-white shadow-sm flex items-center justify-center transition-transform active:scale-95 cursor-pointer"
                  >
                    <Camera className="w-4 h-4" />
                  </button>
                  {customSrc && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onRemovePhoto(page!.id);
                      }}
                      aria-label={`Remove photo from page ${slideIdx}`}
                      title="Remove photo"
                      className="w-8 h-8 rounded-full bg-white/85 text-[#7b5b60] hover:text-[#9b1b30] hover:bg-white shadow-sm flex items-center justify-center transition-transform active:scale-95 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              <div className="pt-3 px-1">
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#9b1b30]/75 font-medium tabular-nums">
                  Page {String(slideIdx).padStart(2, '0')} of {ALBUM_MAX_SLOTS}
                </p>
                <h3 className="font-serif italic text-[28px] font-medium text-[#3b1e23] leading-tight mt-0.5 truncate">
                  {displayTitle}
                </h3>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#7b5b60] line-clamp-2">
                  {page!.caption}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Slim Progress Controls for Cover + 20 Pages + Back Cover */}
      <div className="relative z-10 mt-8 flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous page"
          className="w-7 h-7 rounded-full bg-white border border-[#9b1b30]/20 text-[#9b1b30] flex items-center justify-center cursor-pointer hover:bg-[#fceee9] active:scale-95 transition-all"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
        </button>

        <div className="w-36 h-1.5 rounded-full bg-[#ecc7ce] overflow-hidden">
          <div
            className="h-full rounded-full bg-[#9b1b30] transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        <span className="text-[11px] font-medium tracking-[0.14em] text-[#9b1b30] tabular-nums min-w-[46px]">
          {isCover
            ? 'Cover'
            : isBack
            ? 'End'
            : `${String(slideIdx).padStart(2, '0')} / ${ALBUM_MAX_SLOTS}`}
        </span>

        <button
          type="button"
          onClick={handleNext}
          aria-label="Next page"
          className="w-7 h-7 rounded-full bg-white border border-[#9b1b30]/20 text-[#9b1b30] flex items-center justify-center cursor-pointer hover:bg-[#fceee9] active:scale-95 transition-all"
        >
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>

      <p className="relative z-10 mt-4 font-hand text-[19px] text-[#7b5b60]">
        drag the page corners, just like a real book
      </p>
    </section>
  );
}
