import { useState } from 'react';
import { Lock } from 'lucide-react';
import { ASSETS } from '../assets';
import { playUnlockChime } from '../utils/audio';

interface FinaleSectionProps {
  onLockAgain: () => void;
}

const FALLING_HEARTS = [
  { left: '8%', size: 16, delay: '0s', duration: '9s' },
  { left: '22%', size: 20, delay: '2.2s', duration: '11s' },
  { left: '37%', size: 14, delay: '4.1s', duration: '8.5s' },
  { left: '54%', size: 22, delay: '1.1s', duration: '12s' },
  { left: '69%', size: 15, delay: '3.4s', duration: '9.6s' },
  { left: '83%', size: 18, delay: '0.6s', duration: '10.8s' },
  { left: '92%', size: 13, delay: '5.2s', duration: '9.2s' },
];

export function FinaleSection({ onLockAgain }: FinaleSectionProps) {
  const [revealed, setRevealed] = useState(false);

  const handleHeartTap = () => {
    setRevealed((prev) => {
      if (!prev) playUnlockChime();
      return true;
    });
  };

  return (
    <section
      id="finale"
      className="relative min-h-[92vh] flex flex-col items-center justify-center px-6 pt-24 pb-12 text-center text-white overflow-hidden"
      style={{
        background: 'linear-gradient(165deg, #98132d 0%, #8e0f28 52%, #7f0d23 100%)',
      }}
    >
      {/* Photorealistic Deep Red Roses — Top-Left Corner */}
      <img
        src={ASSETS.crimsonRoses}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="absolute -top-4 -left-4 w-40 h-40 object-cover pointer-events-none select-none mask-corner-tl opacity-85"
      />

      {/* Subtle Red Rose — Bottom-Right Corner */}
      <img
        src={ASSETS.crimsonRoses}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="absolute -bottom-6 -right-6 w-44 h-44 object-cover rotate-180 pointer-events-none select-none mask-corner-br opacity-45"
      />

      {/* Drifting Finale Hearts (appears more vividly once tapped) */}
      <div
        className={`absolute inset-0 overflow-hidden pointer-events-none transition-opacity duration-700 ${
          revealed ? 'opacity-100' : 'opacity-25'
        }`}
        aria-hidden="true"
      >
        {FALLING_HEARTS.map((h, i) => (
          <svg
            key={i}
            className="finale-heart text-white/30"
            style={{
              left: h.left,
              width: `${h.size}px`,
              height: `${h.size}px`,
              animationDelay: h.delay,
              animationDuration: h.duration,
            }}
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        ))}
      </div>

      {/* Main Content Matching Screenshot 9 */}
      <div className="relative z-10 max-w-xs mx-auto flex flex-col items-center">
        <p className="font-hand text-[#ffe8ec] text-[28px] tracking-wide mb-4">
          one last thing
        </p>

        {/* Glossy Two-Tone Coral Heart Button */}
        <button
          type="button"
          onClick={handleHeartTap}
          aria-label="Reveal final birthday message"
          className="mx-auto flex items-center justify-center w-36 h-32 focus:outline-none cursor-pointer group"
        >
          <svg
            className="heart-beat w-[124px] h-[112px] transition-transform group-active:scale-90"
            viewBox="0 0 120 108"
            fill="none"
          >
            {/* Base coral heart */}
            <path
              d="M60 98 C60 98 10 66 10 34 C10 17 24 6 38 6 C47 6 55 12 60 20 C65 12 73 6 82 6 C96 6 110 17 110 34 C110 66 60 98 60 98Z"
              fill="#f8534b"
            />
            {/* Bottom-right shaded crescent matching Screenshot 9 */}
            <path
              d="M108 32 C108 65 60 98 60 98 C60 98 44 88 30 74 C58 84 96 60 96 24 C96 17 94 12 91 9 C102 12 108 21 108 32Z"
              fill="#df3c37"
              opacity="0.85"
            />
            {/* Soft glossy highlight bubble top-left */}
            <ellipse
              cx="30"
              cy="28"
              rx="10"
              ry="5.5"
              transform="rotate(-38 30 28)"
              fill="#ffb0ac"
              opacity="0.85"
            />
          </svg>
        </button>

        {!revealed && (
          <p className="mt-6 font-hand text-[22px] text-[#f5cbd2] tracking-wide">
            tap it &mdash; go on
          </p>
        )}

        {/* Revealed Final Message */}
        <div className={`finale-reveal mt-6 ${revealed ? 'shown' : ''}`}>
          <div className="bg-white/12 backdrop-blur-sm border border-white/20 rounded-2xl p-6 text-center shadow-xl">
            <p className="font-script text-[34px] text-[#fde68a] leading-tight">
              Happy Birthday, Lavanya!
            </p>
            <p className="mt-3 font-serif italic text-[17px] leading-relaxed text-[#fff6f3]">
              Thank you for being my favorite person in the whole world. Here is to you &mdash; today, tomorrow, and every December 21 ahead.
            </p>
            <p className="mt-4 font-hand text-lg text-[#f8cbd2]">
              forever yours, Ashutosh &hearts;
            </p>
          </div>
        </div>

        {/* Quiet Footer Actions */}
        <div className="mt-20 pt-6 border-t border-white/15 flex items-center justify-center text-xs text-white/80">
          <button
            type="button"
            onClick={onLockAgain}
            className="inline-flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer"
          >
            <Lock className="w-3.5 h-3.5" />
            Lock again
          </button>
        </div>

        <p className="mt-4 text-[11px] tracking-[0.18em] uppercase text-white/50">
          Ashutosh &amp; Lavanya · 21·12
        </p>
      </div>
    </section>
  );
}
