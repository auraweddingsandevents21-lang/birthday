import { useEffect, useRef } from 'react';
import { ChevronDown } from 'lucide-react';
import { ASSETS } from '../assets';

interface HeroSectionProps {
  confettiTrigger: number;
}

interface ConfettiPiece {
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
  round: boolean;
}

const CONFETTI_COLORS = ['#df7b8f', '#e79aa9', '#d2a85b', '#e3c07d', '#c85a72', '#f1b9c4'];

export function HeroSection({ confettiTrigger }: HeroSectionProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const piecesRef = useRef<ConfettiPiece[]>([]);
  const burstRef = useRef<(count?: number) => void>(() => {});

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      const w = parent ? parent.clientWidth : 440;
      const h = parent ? parent.clientHeight : 780;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const spawn = (count: number, burst = false) => {
      const w = canvas.parentElement?.clientWidth || 440;
      const h = canvas.parentElement?.clientHeight || 780;
      for (let i = 0; i < count; i++) {
        piecesRef.current.push({
          x: burst ? w / 2 + (Math.random() - 0.5) * 140 : Math.random() * w,
          y: burst ? h * 0.36 : Math.random() * h,
          w: 5 + Math.random() * 5,
          h: 3 + Math.random() * 4.5,
          vx: burst ? (Math.random() - 0.5) * 5.8 : (Math.random() - 0.5) * 0.5,
          vy: burst ? -4 - Math.random() * 4 : 0.45 + Math.random() * 0.85,
          angle: Math.random() * Math.PI * 2,
          spin: (Math.random() - 0.5) * 0.1,
          color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
          opacity: 0.45 + Math.random() * 0.4,
          round: Math.random() > 0.58,
        });
      }
      if (piecesRef.current.length > 130) {
        piecesRef.current = piecesRef.current.slice(-130);
      }
    };

    resize();
    spawn(48, false);
    burstRef.current = (count = 40) => spawn(count, true);

    const onResize = () => resize();
    window.addEventListener('resize', onResize);

    const tick = () => {
      const w = canvas.parentElement?.clientWidth || 440;
      const h = canvas.parentElement?.clientHeight || 780;
      ctx.clearRect(0, 0, w, h);

      piecesRef.current.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy = Math.min(p.vy + 0.03, 1.5);
        p.vx *= 0.99;
        p.angle += p.spin;
        if (p.y > h + 20) {
          p.y = -14;
          p.x = Math.random() * w;
          p.vy = 0.45 + Math.random() * 0.7;
          p.vx = (Math.random() - 0.5) * 0.45;
        }
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.globalAlpha = p.opacity;
        ctx.fillStyle = p.color;
        if (p.round) {
          ctx.beginPath();
          ctx.arc(0, 0, p.w * 0.42, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        }
        ctx.restore();
      });

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  useEffect(() => {
    if (confettiTrigger > 0) {
      burstRef.current(46);
    }
  }, [confettiTrigger]);

  return (
    <section
      id="hero"
      className="relative min-h-[100svh] flex flex-col items-center justify-center px-6 pt-16 pb-16 text-center overflow-hidden bg-[#fff8f5]"
    >
      {/* Drifting Confetti */}
      <canvas
        id="hero-confetti-canvas"
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none z-20"
      />

      {/* Fluffy Cloud Backdrop Image */}
      <img
        src={ASSETS.clouds}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="absolute top-[13%] left-1/2 -translate-x-1/2 w-[130%] max-w-none h-[240px] object-cover pointer-events-none select-none z-0 mask-clouds opacity-95 mix-blend-multiply"
      />

      {/* Hand-drawn Pink Ribbon Bow Centered Over Clouds */}
      <div className="relative z-10 mb-5 mt-8">
        <svg className="w-28 h-24 drop-shadow-sm" viewBox="0 0 120 100" fill="none" aria-hidden="true">
          <path
            d="M56 44 C38 22, 12 18, 16 42 C18 56, 40 58, 56 48Z"
            fill="#ff9ec7"
            stroke="#2d161a"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path
            d="M46 44 C34 33, 24 34, 26 42"
            stroke="#2d161a"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M64 44 C82 22, 108 18, 104 42 C102 56, 80 58, 64 48Z"
            fill="#ff9ec7"
            stroke="#2d161a"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path
            d="M74 44 C86 33, 96 34, 94 42"
            stroke="#2d161a"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M54 52 L42 88 L54 84 L59 56Z"
            fill="#ff8ab9"
            stroke="#2d161a"
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          <path
            d="M66 52 L78 88 L66 84 L61 56Z"
            fill="#ff8ab9"
            stroke="#2d161a"
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          <ellipse
            cx="60"
            cy="46"
            rx="10"
            ry="9"
            fill="#ffb3d3"
            stroke="#2d161a"
            strokeWidth="2.5"
          />
        </svg>
      </div>

      {/* Main Headline Matching Reference Screenshot 1 */}
      <div className="relative z-10 max-w-sm">
        <p className="text-[11px] tracking-[0.28em] uppercase text-[#5c3e43] font-medium mb-3">
          The Best Day of the Year
        </p>

        <h1 className="font-serif text-[58px] leading-[0.95] tracking-tight">
          <span className="block italic font-semibold text-[#3b1e23]">Happy</span>
          <span className="block font-medium text-[#c81d3a] mt-0.5">Birthday</span>
        </h1>

        {/* Horizontal hairline + script Lavanya + red heart */}
        <div className="mt-3 flex items-center justify-center gap-3">
          <span className="w-8 h-px bg-[#e6c8ce]" aria-hidden="true" />
          <span className="font-script text-[48px] leading-none text-[#9b1b30]">Lavanya</span>
          <svg className="w-6 h-6 text-[#e11d48] translate-y-0.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </div>

        <p className="mt-5 text-[15px] leading-relaxed text-[#7b5b60] px-4">
          Another year of you &mdash; and somehow you keep getting more wonderful.
        </p>
      </div>

      {/* Watercolor Botanical Sprig — Bottom-Left */}
      <img
        src={ASSETS.floralSprig}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="absolute -bottom-4 -left-10 w-52 h-40 object-contain pointer-events-none select-none z-0 mix-blend-multiply opacity-95"
      />

      {/* Blush Pink Rose — Bottom-Right */}
      <img
        src={ASSETS.pinkRose}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="absolute -bottom-4 -right-9 w-36 h-36 object-cover rounded-full pointer-events-none select-none z-0 mix-blend-multiply mask-radial-soft opacity-90"
      />

      {/* Quiet Scroll Cue */}
      <a
        href="#cake"
        className="absolute bottom-5 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-1 text-[#7b5b60] hover:text-[#9b1b30] transition-colors"
      >
        <span className="font-hand text-lg tracking-wide">your surprises await</span>
        <ChevronDown className="w-4 h-4 soft-bob" />
      </a>
    </section>
  );
}
