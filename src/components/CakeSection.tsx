import { useEffect, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { ASSETS } from '../assets';
import { playCandleBlow, playUnlockChime } from '../utils/audio';

interface CakeSectionProps {
  onWishMade: () => void;
}

interface SmokeItem {
  id: number;
  candleIndex: number;
  offsetX: number;
}

interface CakeConfetti {
  x: number;
  y: number;
  w: number;
  h: number;
  vx: number;
  vy: number;
  angle: number;
  spin: number;
  color: string;
  opacity: number;
}

const CANDLES = [
  { left: '25.5%', top: '31%', color: '#f3b2c4' },
  { left: '37.5%', top: '36%', color: '#7fc7d9' },
  { left: '49.8%', top: '39%', color: '#cfa13f' },
  { left: '62.5%', top: '36%', color: '#a87de0' },
  { left: '74.5%', top: '31%', color: '#f08e68' },
];

const CELEBRATION_COLORS = ['#df7b8f', '#d2a85b', '#e79aa9', '#a62639', '#f3c6ce', '#e3c07d'];

export function CakeSection({ onWishMade }: CakeSectionProps) {
  const [extinguished, setExtinguished] = useState<boolean[]>([false, false, false, false, false]);
  const [smokePuffs, setSmokePuffs] = useState<SmokeItem[]>([]);
  const [wishRevealed, setWishRevealed] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const confettiRef = useRef<CakeConfetti[]>([]);
  const animRef = useRef<number | null>(null);

  const remaining = extinguished.filter((x) => !x).length;
  const allOut = remaining === 0;

  const launchConfetti = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const parent = canvas.parentElement;
    const w = parent ? parent.clientWidth : 440;
    const h = parent ? parent.clientHeight : 640;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    confettiRef.current = Array.from({ length: 110 }, () => ({
      x: Math.random() * w,
      y: -20 - Math.random() * h * 0.45,
      w: 5 + Math.random() * 6,
      h: 4 + Math.random() * 5,
      vx: (Math.random() - 0.5) * 1.4,
      vy: 1.4 + Math.random() * 2.1,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.14,
      color: CELEBRATION_COLORS[Math.floor(Math.random() * CELEBRATION_COLORS.length)],
      opacity: 0.72 + Math.random() * 0.25,
    }));

    const step = () => {
      ctx.clearRect(0, 0, w, h);
      let alive = false;
      confettiRef.current.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.angle += p.spin;
        if (p.y < h + 24) alive = true;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.globalAlpha = p.opacity;
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });
      if (alive) {
        animRef.current = requestAnimationFrame(step);
      } else {
        ctx.clearRect(0, 0, w, h);
        animRef.current = null;
      }
    };

    if (animRef.current) cancelAnimationFrame(animRef.current);
    animRef.current = requestAnimationFrame(step);
  };

  useEffect(() => {
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, []);

  const spawnSmoke = (index: number) => {
    const now = Date.now();
    const newPuffs: SmokeItem[] = [-4, 0, 5].map((offsetX, i) => ({
      id: now + index * 10 + i,
      candleIndex: index,
      offsetX,
    }));
    setSmokePuffs((prev) => [...prev, ...newPuffs]);
    window.setTimeout(() => {
      setSmokePuffs((prev) => prev.filter((p) => !newPuffs.some((np) => np.id === p.id)));
    }, 950);
  };

  const blowCandle = (index: number) => {
    if (extinguished[index]) return;
    playCandleBlow();
    spawnSmoke(index);

    setExtinguished((prev) => {
      const next = [...prev];
      next[index] = true;
      if (next.every(Boolean)) {
        window.setTimeout(() => {
          setWishRevealed(true);
          playUnlockChime();
          launchConfetti();
          onWishMade();
        }, 280);
      }
      return next;
    });
  };

  const relight = () => {
    setExtinguished([false, false, false, false, false]);
    setWishRevealed(false);
    if (animRef.current) {
      cancelAnimationFrame(animRef.current);
      animRef.current = null;
    }
    const ctx = canvasRef.current?.getContext('2d');
    if (ctx && canvasRef.current) {
      ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
    }
  };

  return (
    <section id="cake" className="relative px-4 py-20 bg-[#fff8f5] text-center overflow-hidden">
      {/* Confetti Burst Overlay (Screenshot 6) */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none z-30"
      />

      {/* Soft Faded Red Rose Peeking From Left Edge */}
      <img
        src={ASSETS.crimsonRoses}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="absolute top-24 -left-16 w-36 h-36 object-cover rounded-full pointer-events-none select-none opacity-28 mix-blend-multiply mask-radial-soft"
      />

      {/* Headings */}
      <div className="relative z-10">
        <p className="font-script text-[#c81d3a] text-[24px] leading-none">first things first...</p>
        <h2 className="font-serif italic text-[42px] font-medium text-[#3b1e23] leading-tight mt-1">
          Make a Wish
        </h2>
        <div className="diamond-divider">
          <span />
        </div>
      </div>

      {/* Photorealistic Chocolate Strawberry Cake + 5 Striped Candles */}
      <div className="relative mx-auto mt-8 w-full max-w-[380px] aspect-[4/3] select-none z-10">
        <img
          src={ASSETS.cake}
          alt="Two-layer chocolate drip birthday cake topped with fresh sliced strawberries"
          referrerPolicy="no-referrer"
          className="w-full h-full object-contain pointer-events-none mix-blend-multiply mask-cake-soft brightness-[1.03] contrast-[1.04]"
        />

        {/* 5 Positioned Striped Candles */}
        {CANDLES.map((candle, idx) => {
          const isOut = extinguished[idx];
          return (
            <div
              key={idx}
              className="absolute -translate-x-1/2 -translate-y-full flex flex-col items-center z-20"
              style={{ left: candle.left, top: candle.top }}
            >
              {/* Smoke puffs */}
              {smokePuffs
                .filter((p) => p.candleIndex === idx)
                .map((puff) => (
                  <span
                    key={puff.id}
                    className="smoke-puff"
                    style={{
                      bottom: '44px',
                      left: `calc(50% - 7px + ${puff.offsetX}px)`,
                    }}
                  />
                ))}

              {/* Flame Hit Target */}
              <button
                type="button"
                aria-label={isOut ? `Candle ${idx + 1} blown out` : `Blow out candle ${idx + 1}`}
                onClick={() => blowCandle(idx)}
                className={`relative -mb-1 flex items-center justify-center w-10 h-11 focus:outline-none ${
                  isOut ? 'pointer-events-none' : 'cursor-pointer'
                }`}
              >
                <svg
                  className={`candle-flame w-6 h-8 drop-shadow-[0_0_10px_rgba(251,191,36,0.95)] ${
                    isOut ? 'out' : ''
                  }`}
                  viewBox="0 0 28 38"
                  fill="none"
                >
                  <path
                    d="M14 2 C14 2 24 14 24 24 C24 31 19.5 36 14 36 C8.5 36 4 31 4 24 C4 14 14 2 14 2Z"
                    fill="#fb923c"
                  />
                  <path
                    d="M14 9 C14 9 19.5 17 19.5 24 C19.5 29 17 32.5 14 32.5 C11 32.5 8.5 29 8.5 24 C8.5 17 14 9 14 9Z"
                    fill="#fde047"
                  />
                  <ellipse cx="14" cy="27" rx="2.8" ry="4" fill="#fffbeb" />
                </svg>
              </button>

              {/* Wick */}
              <div className="w-[1.5px] h-2 bg-[#3b1e23] rounded-full" />

              {/* Striped Wax Candle Stick */}
              <div
                onClick={() => blowCandle(idx)}
                className="w-[14px] h-[42px] rounded-t-[2px] shadow-md cursor-pointer"
                style={{
                  background: `repeating-linear-gradient(135deg, #fffdf9 0px, #fffdf9 5.5px, ${candle.color} 5.5px, ${candle.color} 11px)`,
                }}
              />
            </div>
          );
        })}
      </div>

      {/* Caption / Counter / Wish Reveal */}
      <div className="relative z-10 mt-6 min-h-[78px] flex flex-col items-center justify-center">
        {wishRevealed ? (
          <div className="reveal-up flex flex-col items-center">
            <p className="font-serif italic text-[32px] font-medium text-[#9b1b30] leading-tight flex items-center gap-2">
              Your wish is on its way
              <svg className="w-6 h-6 text-[#e11d48]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            </p>
            <p className="mt-1.5 text-[14px] text-[#7b5b60]">
              Don&rsquo;t tell me what it was &mdash; it has to come true.
            </p>
            <button
              type="button"
              onClick={relight}
              className="mt-4 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#9b1b30]/80 hover:text-[#9b1b30] cursor-pointer py-1"
            >
              <RotateCcw className="w-3 h-3" />
              Relight candles
            </button>
          </div>
        ) : (
          <>
            <p className="font-hand text-[20px] text-[#7b5b60]">tap the flames to blow them out</p>
            <p className="mt-1.5 text-[11px] tracking-[0.26em] uppercase text-[#9b1b30] font-semibold tabular-nums">
              {remaining} {remaining === 1 ? 'Candle' : 'Candles'} Left
            </p>
          </>
        )}
      </div>
    </section>
  );
}
