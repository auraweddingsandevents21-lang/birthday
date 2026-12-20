import { useState } from 'react';
import { playEnvelopeOpen } from '../utils/audio';

export function LetterSection() {
  const [opened, setOpened] = useState(false);

  const handleOpen = () => {
    if (!opened) {
      playEnvelopeOpen();
      setOpened(true);
    }
  };

  return (
    <section id="letter" className="px-6 py-24 bg-[#fff8f5] text-center overflow-hidden">
      <p className="font-script text-[#c81d3a] text-[24px] leading-none">I wrote you something</p>
      <h2 className="font-serif italic text-[42px] font-medium text-[#3b1e23] leading-tight mt-1">
        A Letter, Sealed
      </h2>
      <div className="diamond-divider">
        <span />
      </div>

      {!opened ? (
        /* Interactive Sealed Peach Envelope Matching Screenshot 3 */
        <div className="envelope-stage mt-12 flex flex-col items-center">
          <button
            type="button"
            onClick={handleOpen}
            aria-label="Open sealed letter"
            className="relative w-[308px] h-[206px] rounded-[12px] shadow-[0_24px_48px_rgba(120,65,45,0.18)] cursor-pointer transition-transform duration-300 hover:-translate-y-1 active:scale-[0.98] focus:outline-none overflow-hidden"
            style={{ backgroundColor: '#ecc5b0' }}
          >
            {/* Inner white letter triangles peeking behind side folds (Screenshot 3 exact look) */}
            <div
              className="absolute inset-0"
              style={{
                background: 'linear-gradient(180deg, #e7bfa9 0%, #f1ccb8 100%)',
              }}
            />

            {/* Left white folded letter corner */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 308 206" preserveAspectRatio="none">
              <polygon points="18,18 134,104 18,120" fill="#ffffff" />
              <polygon points="290,18 174,104 290,120" fill="#ffffff" />
              {/* Left side subtle fold */}
              <polygon points="0,0 154,108 0,206" fill="#ecc4ae" opacity="0.28" />
              {/* Right side subtle fold */}
              <polygon points="308,0 154,108 308,206" fill="#e6baa2" opacity="0.32" />
              {/* Bottom fold triangle */}
              <polygon points="0,206 154,96 308,206" fill="#efcab5" />
              <polygon points="0,206 154,96 154,206" fill="#e8bfaa" opacity="0.55" />
              {/* Top flap crease shadow */}
              <polygon points="0,0 154,114 308,0" fill="#d9a68c" opacity="0.16" />
              <polygon points="0,0 154,108 308,0" fill="#e9c1aa" />
            </svg>

            {/* Crimson Wax Seal with Coral Heart */}
            <div
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[58px] h-[58px] rounded-full flex items-center justify-center shadow-[0_8px_18px_rgba(125,17,36,0.38)] transition-transform duration-200 hover:scale-105 z-10"
              style={{
                background: 'radial-gradient(circle at 35% 32%, #a81431 0%, #860d24 68%, #6d091c 100%)',
              }}
            >
              <svg className="w-6 h-6 text-[#ff5a5f]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            </div>
          </button>

          <p className="mt-8 font-hand text-[22px] text-[#7b5b60]">tap the seal to open</p>
        </div>
      ) : (
        /* Unfolded Lined-Paper Birthday Letter */
        <div className="reveal-up relative mx-auto max-w-[376px] mt-10 text-left">
          {/* Top-left & Top-right Washi Tape */}
          <div
            className="washi-tape absolute -top-3 left-5 w-16 h-6 -rotate-12 rounded-[2px] z-10 pointer-events-none"
            style={{ background: 'linear-gradient(90deg, #fecdd3, #fda4af)' }}
            aria-hidden="true"
          />
          <div
            className="washi-tape absolute -top-3 right-5 w-16 h-6 rotate-12 rounded-[2px] z-10 pointer-events-none"
            style={{ background: 'linear-gradient(90deg, #fde68a, #fcd34d)' }}
            aria-hidden="true"
          />

          <article className="lined-paper rounded-xl px-6 pt-9 pb-8 shadow-[0_20px_44px_rgba(90,20,35,0.12)] border border-[#9b1b30]/10 text-[#3b1e23] relative">
            <p className="font-script text-[32px] text-[#9b1b30] leading-[32px] mb-2">
              My dearest Lavanya,
            </p>

            <p className="font-serif text-[17.5px] leading-[32px] mb-4">
              Happy birthday to the person who turns quiet afternoons into favorite memories and brings warmth into every single room she walks into.
            </p>

            <p className="font-serif text-[17.5px] leading-[32px] mb-4">
              I hope today feels soft, unhurried, and completely yours. I hope you laugh until your cheeks hurt, eat the sweetest slice of cake, and feel just how deeply appreciated you are &mdash; not only on December 21, but on every ordinary day in between.
            </p>

            <p className="font-serif text-[17.5px] leading-[32px] mb-4">
              Thank you for your kindness, your 2am ideas, your bravery, and the way you make the world feel lighter simply by being in it.
            </p>

            <div className="flex items-end justify-between pt-2">
              <div>
                <p className="font-hand text-base text-[#7b5b60] leading-6">Always yours,</p>
                <p className="font-script text-[32px] text-[#9b1b30] leading-8">
                  Ashutosh <span className="text-[#e11d48]">&hearts;</span>
                </p>
              </div>

              <button
                type="button"
                onClick={() => setOpened(false)}
                className="text-[11px] uppercase tracking-[0.16em] text-[#9b1b30]/75 hover:text-[#9b1b30] cursor-pointer py-1"
              >
                Seal back up
              </button>
            </div>
          </article>
        </div>
      )}
    </section>
  );
}
