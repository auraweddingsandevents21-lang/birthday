import { useMemo, useRef, useState } from 'react';
import { Camera, ChevronLeft, ChevronRight, Trash2 } from 'lucide-react';
import { ASSETS } from '../assets';
import { playSoftTick } from '../utils/audio';

export interface PolaroidMemory {
  id: string;
  caption: string;
  note: string;
  gradient: string;
  icon: string;
  tilt: number;
}

const GRADIENT_POOL = [
  'linear-gradient(145deg, #f3e4db 0%, #e8d2c6 55%, #f7e4e8 100%)',
  'linear-gradient(145deg, #fef3c7 0%, #fde68a 52%, #fca5a5 100%)',
  'linear-gradient(145deg, #e0e7ff 0%, #c7d2fe 50%, #f5d0fe 100%)',
  'linear-gradient(145deg, #fce7f3 0%, #fbcfe8 55%, #fde2e4 100%)',
  'linear-gradient(145deg, #fecdd3 0%, #fda4af 55%, #fb7185 100%)',
];

const TILTS = [-2.4, 2.2, -1.8, 2.8, -2.1, 1.7, -2.6, 2.4];

export const POLAROID_MAX_SLOTS = 20;

export const POLAROID_MEMORIES: PolaroidMemory[] = [
  {
    id: 'p1',
    caption: 'the day it all began',
    note: 'tap the camera icon to insert photo',
    gradient: GRADIENT_POOL[0],
    icon: '📸',
    tilt: TILTS[0],
  },
  {
    id: 'p2',
    caption: 'golden hour walks',
    note: 'memory 02',
    gradient: GRADIENT_POOL[1],
    icon: '🌅',
    tilt: TILTS[1],
  },
  {
    id: 'p3',
    caption: 'late-night talks',
    note: 'memory 03',
    gradient: GRADIENT_POOL[2],
    icon: '🌙',
    tilt: TILTS[2],
  },
  {
    id: 'p4',
    caption: 'your contagious laugh',
    note: 'memory 04',
    gradient: GRADIENT_POOL[3],
    icon: '🌸',
    tilt: TILTS[3],
  },
  {
    id: 'p5',
    caption: 'every December 21',
    note: 'memory 05',
    gradient: GRADIENT_POOL[4],
    icon: '🎂',
    tilt: TILTS[4],
  },
  ...Array.from({ length: 15 }, (_, idx) => {
    const num = idx + 6;
    const label = String(num).padStart(2, '0');
    return {
      id: `p${num}`,
      caption: `favorite moment #${label}`,
      note: `memory ${label}`,
      gradient: GRADIENT_POOL[num % GRADIENT_POOL.length],
      icon: ['💗', '✨', '🌷', '🎀', '☕'][idx % 5],
      tilt: TILTS[num % TILTS.length],
    };
  }),
];

interface PolaroidStackSectionProps {
  photos: Record<string, string>;
  captions?: Record<string, string>;
  onUploadFiles: (startId: string, files: FileList) => void;
  onRemovePhoto: (id: string) => void;
}

export function PolaroidStackSection({
  photos,
  captions,
  onUploadFiles,
  onRemovePhoto,
}: PolaroidStackSectionProps) {
  const [order, setOrder] = useState<string[]>(() => POLAROID_MEMORIES.map((m) => m.id));
  const [dragX, setDragX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [flyingOut, setFlyingOut] = useState<'left' | 'right' | null>(null);
  const pointerStartRef = useRef<number | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const memoryMap = useMemo(() => new Map(POLAROID_MEMORIES.map((m) => [m.id, m])), []);

  const cycleNext = (direction: 'left' | 'right' = 'right') => {
    if (flyingOut) return;
    playSoftTick();
    setFlyingOut(direction);
    setDragX(0);
    window.setTimeout(() => {
      setOrder((prev) => [...prev.slice(1), prev[0]]);
      setFlyingOut(null);
    }, 260);
  };

  const cyclePrev = () => {
    if (flyingOut) return;
    playSoftTick();
    setOrder((prev) => [prev[prev.length - 1], ...prev.slice(0, -1)]);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button, label, input')) return;
    pointerStartRef.current = e.clientX;
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (pointerStartRef.current === null) return;
    setDragX(e.clientX - pointerStartRef.current);
  };

  const handlePointerUp = () => {
    if (pointerStartRef.current === null) return;
    const delta = dragX;
    pointerStartRef.current = null;
    setIsDragging(false);

    if (Math.abs(delta) > 60) {
      cycleNext(delta < 0 ? 'left' : 'right');
    } else if (Math.abs(delta) < 8) {
      cycleNext('right');
    } else {
      setDragX(0);
    }
  };

  const currentId = order[0];
  const currentIdx = Math.max(
    0,
    POLAROID_MEMORIES.findIndex((m) => m.id === currentId)
  );
  const progressPct = ((currentIdx + 1) / POLAROID_MAX_SLOTS) * 100;

  return (
    <section id="polaroids" className="relative px-6 py-20 bg-[#fceee9]/80 text-center overflow-hidden">
      {/* Hidden multi-file picker bound to current polaroid slot */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        multiple
        className="hidden"
        onChange={(e) => {
          if (e.target.files && e.target.files.length > 0) {
            onUploadFiles(currentId, e.target.files);
          }
          e.target.value = '';
        }}
      />

      {/* Watercolor Floral Bouquet — Top-Right */}
      <img
        src={ASSETS.floralSprig}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="absolute -top-6 -right-14 w-52 h-44 object-contain rotate-[145deg] pointer-events-none select-none mix-blend-multiply opacity-90"
      />

      <div className="relative z-10">
        <p className="font-script text-[#c81d3a] text-[24px] leading-none">a pocketful of memories</p>
        <h2 className="font-serif italic text-[42px] font-medium text-[#3b1e23] leading-tight mt-1">
          Moments With You
        </h2>
        <div className="diamond-divider">
          <span />
        </div>
      </div>

      {/* Tilted White Polaroid Stack (20 slots) */}
      <div className="relative mx-auto mt-11 w-[294px] h-[366px] z-10">
        {order
          .slice(0, 4)
          .reverse()
          .map((memId, reversePos, arr) => {
            const stackPos = arr.length - 1 - reversePos;
            const mem = memoryMap.get(memId);
            if (!mem) return null;
            const isTop = stackPos === 0;
            const customSrc = photos[mem.id];
            const displayCaption = captions?.[mem.id]?.trim() || mem.caption;

            let transform = `rotate(${mem.tilt}deg) translateY(${stackPos * 6}px) scale(${
              1 - stackPos * 0.032
            })`;
            let opacity = 1 - stackPos * 0.1;

            if (isTop && isDragging) {
              transform = `translateX(${dragX}px) rotate(${mem.tilt + dragX * 0.06}deg)`;
            } else if (isTop && flyingOut) {
              const dir = flyingOut === 'left' ? -1 : 1;
              transform = `translateX(${dir * 290}px) rotate(${dir * 22}deg) scale(0.92)`;
              opacity = 0;
            }

            return (
              <div
                key={mem.id}
                className="polaroid-card flex flex-col justify-between"
                style={{
                  zIndex: 10 - stackPos,
                  transform,
                  opacity,
                  transition: isTop && isDragging ? 'none' : undefined,
                }}
                onPointerDown={isTop ? handlePointerDown : undefined}
                onPointerMove={isTop ? handlePointerMove : undefined}
                onPointerUp={isTop ? handlePointerUp : undefined}
                onPointerCancel={isTop ? handlePointerUp : undefined}
              >
                <div
                  className="w-full h-[284px] rounded-[2px] overflow-hidden flex flex-col items-center justify-center relative px-4"
                  style={{ background: mem.gradient }}
                >
                  {customSrc ? (
                    <img
                      src={customSrc}
                      alt={displayCaption}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover pointer-events-none"
                    />
                  ) : (
                    <>
                      <span className="text-5xl drop-shadow-sm mb-2.5" role="img" aria-label={displayCaption}>
                        {mem.icon}
                      </span>
                      <span className="font-hand text-[#5c3e43]/80 text-sm text-center leading-snug">
                        {mem.note}
                      </span>
                    </>
                  )}

                  {/* Subtle inline photo insert/remove buttons on top card */}
                  {isTop && (
                    <div className="absolute top-2.5 right-2.5 flex items-center gap-1.5 z-20">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          fileInputRef.current?.click();
                        }}
                        aria-label="Insert photo into polaroid (select up to 20)"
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
                            onRemovePhoto(mem.id);
                          }}
                          aria-label="Remove polaroid photo"
                          title="Remove photo"
                          className="w-8 h-8 rounded-full bg-white/85 text-[#7b5b60] hover:text-[#9b1b30] hover:bg-white shadow-sm flex items-center justify-center transition-transform active:scale-95 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  )}
                </div>

                <div className="absolute bottom-3.5 inset-x-3 text-center">
                  <p className="font-hand text-[22px] text-[#3b1e23] leading-none truncate">
                    {displayCaption}
                  </p>
                </div>
              </div>
            );
          })}
      </div>

      {/* Slim Progress Controls for 20 Polaroids */}
      <div className="relative z-10 mt-8 flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={cyclePrev}
          aria-label="Previous polaroid"
          className="w-7 h-7 rounded-full bg-white border border-[#9b1b30]/20 text-[#9b1b30] flex items-center justify-center cursor-pointer hover:bg-[#fff6f3] active:scale-95 transition-all"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
        </button>

        <div className="w-36 h-1.5 rounded-full bg-[#e9cbd0] overflow-hidden">
          <div
            className="h-full rounded-full bg-[#9b1b30] transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        <span className="text-[11px] font-medium tracking-[0.16em] text-[#9b1b30] tabular-nums min-w-[46px]">
          {String(currentIdx + 1).padStart(2, '0')} / {POLAROID_MAX_SLOTS}
        </span>

        <button
          type="button"
          onClick={() => cycleNext('right')}
          aria-label="Next polaroid"
          className="w-7 h-7 rounded-full bg-white border border-[#9b1b30]/20 text-[#9b1b30] flex items-center justify-center cursor-pointer hover:bg-[#fff6f3] active:scale-95 transition-all"
        >
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>

      <p className="relative z-10 mt-4 font-hand text-[19px] text-[#7b5b60]">
        toss the photo aside to see the next one
      </p>
    </section>
  );
}
