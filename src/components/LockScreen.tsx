import { useCallback, useEffect, useRef, useState } from 'react';
import { Camera, Maximize2, Minimize2, Trash2 } from 'lucide-react';
import { ASSETS } from '../assets';
import { playErrorBuzz, playSoftTick, playUnlockChime } from '../utils/audio';

interface LockScreenProps {
  unlocked: boolean;
  onUnlock: () => void;
  lockPhoto?: string;
  onUploadLockPhoto?: (file: File) => void;
  onRemoveLockPhoto?: () => void;
}

const SECRET_PIN = '2112';

export function LockScreen({
  unlocked,
  onUnlock,
  lockPhoto,
  onUploadLockPhoto,
  onRemoveLockPhoto,
}: LockScreenProps) {
  const [pin, setPin] = useState('');
  const [isError, setIsError] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [hidden, setHidden] = useState(unlocked);
  const [fitPhoto, setFitPhoto] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!unlocked) {
      setHidden(false);
      setPin('');
      setIsSuccess(false);
      setIsError(false);
    }
  }, [unlocked]);

  const handleDigit = useCallback(
    (digit: string) => {
      if (isSuccess || isError) return;
      setPin((prev) => {
        if (prev.length >= 4) return prev;
        playSoftTick();
        const next = prev + digit;
        if (next.length === 4) {
          if (next === SECRET_PIN) {
            setIsSuccess(true);
            playUnlockChime();
            window.setTimeout(() => {
              onUnlock();
              window.setTimeout(() => setHidden(true), 520);
            }, 620);
          } else {
            setIsError(true);
            playErrorBuzz();
            window.setTimeout(() => {
              setPin('');
              setIsError(false);
            }, 560);
          }
        }
        return next;
      });
    },
    [isError, isSuccess, onUnlock]
  );

  const handleBackspace = useCallback(() => {
    if (isSuccess || isError) return;
    playSoftTick();
    setPin((prev) => prev.slice(0, -1));
  }, [isError, isSuccess]);

  useEffect(() => {
    if (unlocked || hidden) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (/^[0-9]$/.test(e.key)) {
        handleDigit(e.key);
      } else if (e.key === 'Backspace') {
        handleBackspace();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [unlocked, hidden, handleDigit, handleBackspace]);

  if (hidden) return null;

  return (
    <div
      id="lockScreen"
      className={`fixed inset-0 w-full z-50 text-white overflow-y-auto overflow-x-hidden transition-opacity duration-500 ${
        unlocked ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      style={{
        background: 'linear-gradient(135deg, #df103e 0%, #c10f37 52%, #9a0d2d 100%)',
      }}
    >
      <div className="relative min-h-full w-full flex flex-col md:flex-row items-center justify-start md:justify-center gap-6 md:gap-20 px-5 pt-10 pb-10 md:py-10">
      {/* Hidden photo input for the Lock Screen Polaroid */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file && onUploadLockPhoto) {
            onUploadLockPhoto(file);
          }
          e.target.value = '';
        }}
      />

      {/* Photorealistic Deep Red Roses — Top-Left Corner */}
      <img
        src={ASSETS.crimsonRoses}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="absolute -top-6 -left-6 w-40 h-40 md:w-64 md:h-64 object-cover pointer-events-none select-none mask-corner-tl opacity-80"
      />

      {/* Subtle Red Rose — Bottom-Right Corner */}
      <img
        src={ASSETS.crimsonRoses}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="absolute -bottom-8 -right-8 w-44 h-44 md:w-56 md:h-56 object-cover rotate-180 pointer-events-none select-none mask-corner-br opacity-35"
      />

      {/* Tilted White Polaroid Card with Bow & Teddy Bear — Visible on BOTH Mobile & Desktop */}
      <div className="relative flex-shrink-0 -rotate-3 hover:rotate-0 transition-transform duration-300 z-10 mt-1 md:mt-0">
        {/* Pink Ribbon Bow Sticker (Top-Right) */}
        <svg
          className="w-16 h-14 md:w-20 md:h-16 absolute -top-5 -right-5 md:-top-7 md:-right-6 rotate-12 drop-shadow-md z-20 pointer-events-none"
          viewBox="0 0 120 100"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M56 44 C38 22, 12 18, 16 42 C18 56, 40 58, 56 48Z"
            fill="#ff9ec7"
            stroke="#2d161a"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <path
            d="M46 44 C34 33, 24 34, 26 42"
            stroke="#2d161a"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          <path
            d="M64 44 C82 22, 108 18, 104 42 C102 56, 80 58, 64 48Z"
            fill="#ff9ec7"
            stroke="#2d161a"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <path
            d="M74 44 C86 33, 96 34, 94 42"
            stroke="#2d161a"
            strokeWidth="1.9"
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
            strokeWidth="2.6"
          />
        </svg>

        {/* Polaroid Frame with direct click-to-insert photo */}
        <div className="bg-white rounded-[6px] p-2.5 pb-8 md:p-3.5 md:pb-12 shadow-[0_24px_54px_rgba(65,5,20,0.42)] w-[176px] sm:w-[206px] md:w-[292px] border border-white/80">
          <div
            id="lock-polaroid-photo"
            onClick={() => onUploadLockPhoto && fileInputRef.current?.click()}
            role="button"
            tabIndex={0}
            aria-label="Insert favorite photo into lock screen polaroid"
            onKeyDown={(e) => {
              if ((e.key === 'Enter' || e.key === ' ') && onUploadLockPhoto) {
                e.preventDefault();
                fileInputRef.current?.click();
              }
            }}
            className="w-full aspect-[4/4.6] rounded-[3px] overflow-hidden flex flex-col items-center justify-center relative cursor-pointer group"
            style={{
              background: 'linear-gradient(145deg, #fce4ec 0%, #f8bbd0 55%, #f4a5b2 100%)',
            }}
          >
            {lockPhoto ? (
              <img
                src={lockPhoto}
                alt="Our favorite photo of Lavanya"
                referrerPolicy="no-referrer"
                className={`w-full h-full ${
                  fitPhoto ? 'object-contain bg-[#fff6f8]' : 'object-cover object-top'
                }`}
              />
            ) : (
              <>
                <span className="text-4xl md:text-5xl mb-1.5" role="img" aria-label="cherry blossom">
                  🌸
                </span>
                <span className="font-hand text-[#9b1b30] text-sm md:text-lg opacity-90 px-2 text-center leading-tight">
                  tap to add photo
                </span>
              </>
            )}

            {/* Subtle inline camera/fit/remove buttons */}
            {onUploadLockPhoto && (
              <div className="absolute top-2 right-2 flex items-center gap-1 z-10">
                {lockPhoto && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setFitPhoto((prev) => !prev);
                    }}
                    aria-label={fitPhoto ? 'Fill photo frame' : 'Show full photo'}
                    title={fitPhoto ? 'Fill frame' : 'Fit full photo'}
                    className="w-7 h-7 rounded-full bg-white/85 text-[#7b5b60] hover:text-[#9b1b30] hover:bg-white shadow-sm flex items-center justify-center cursor-pointer"
                  >
                    {fitPhoto ? <Maximize2 className="w-3 h-3" /> : <Minimize2 className="w-3 h-3" />}
                  </button>
                )}
                <span className="w-7 h-7 rounded-full bg-white/85 text-[#9b1b30] shadow-sm flex items-center justify-center group-hover:bg-white transition-colors">
                  <Camera className="w-3.5 h-3.5" />
                </span>
                {lockPhoto && onRemoveLockPhoto && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onRemoveLockPhoto();
                    }}
                    aria-label="Remove lock screen photo"
                    className="w-7 h-7 rounded-full bg-white/85 text-[#7b5b60] hover:text-[#9b1b30] hover:bg-white shadow-sm flex items-center justify-center cursor-pointer"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                )}
              </div>
            )}
          </div>
          <p className="font-script text-[#3b1e23] text-2xl md:text-3xl text-center mt-2.5 md:mt-3 leading-none">
            Lavanya <span className="text-[#e11d48]">&hearts;</span>
          </p>
        </div>

        {/* Teddy Bear Holding Red Heart (Bottom-Left) */}
        <svg
          className="w-16 h-16 md:w-24 md:h-24 absolute -bottom-5 -left-6 md:-bottom-7 md:-left-8 -rotate-6 drop-shadow-lg z-20 pointer-events-none"
          viewBox="0 0 100 105"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="30" cy="24" r="10" fill="#b56e3b" stroke="#4a2810" strokeWidth="2.2" />
          <circle cx="30" cy="24" r="5" fill="#dfaa7e" />
          <circle cx="70" cy="24" r="10" fill="#b56e3b" stroke="#4a2810" strokeWidth="2.2" />
          <circle cx="70" cy="24" r="5" fill="#dfaa7e" />
          <ellipse cx="50" cy="70" rx="22" ry="20" fill="#c67c46" stroke="#4a2810" strokeWidth="2.2" />
          <ellipse cx="50" cy="40" rx="24" ry="20" fill="#c67c46" stroke="#4a2810" strokeWidth="2.2" />
          <ellipse cx="50" cy="45" rx="9" ry="7" fill="#eac19a" />
          <circle cx="41" cy="36" r="2.7" fill="#2a1508" />
          <circle cx="59" cy="36" r="2.7" fill="#2a1508" />
          <circle cx="50" cy="43" r="3.2" fill="#3d1f0d" />
          <path d="M46 48 Q50 51 54 48" stroke="#3d1f0d" strokeWidth="1.8" strokeLinecap="round" />
          <ellipse cx="32" cy="88" rx="9" ry="7" fill="#b56e3b" stroke="#4a2810" strokeWidth="2" />
          <ellipse cx="68" cy="88" rx="9" ry="7" fill="#b56e3b" stroke="#4a2810" strokeWidth="2" />
          <ellipse
            cx="31"
            cy="64"
            rx="8"
            ry="12"
            transform="rotate(-24 31 64)"
            fill="#c67c46"
            stroke="#4a2810"
            strokeWidth="2"
          />
          <ellipse
            cx="69"
            cy="64"
            rx="8"
            ry="12"
            transform="rotate(24 69 64)"
            fill="#c67c46"
            stroke="#4a2810"
            strokeWidth="2"
          />
          <path
            d="M50 82 C50 82 34 71 34 61 C34 55 39 51 44 51 C47 51 49 53 50 55 C51 53 53 51 56 51 C61 51 66 55 66 61 C66 71 50 82 50 82Z"
            fill="#e11d48"
            stroke="#7f0d25"
            strokeWidth="1.8"
          />
        </svg>
      </div>

      {/* Padlock, Dots, Hint & Keypad */}
      <div className="relative z-40 flex flex-col items-center">
        {/* Padlock icon */}
        <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-white/15 border border-white/30 flex items-center justify-center mb-3.5 md:mb-5 shadow-lg backdrop-blur-sm">
          <svg className="w-8 h-8 md:w-9 md:h-9" viewBox="0 0 40 40" fill="none" aria-hidden="true">
            <path
              d="M12 18V13C12 8.58 15.58 5 20 5C24.42 5 28 8.58 28 13V18"
              stroke="#FFFFFF"
              strokeWidth="3.2"
              strokeLinecap="round"
              style={{
                transformOrigin: '12px 18px',
                transform: isSuccess ? 'translateY(-4px) rotate(-18deg)' : 'none',
                transition: 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            />
            <rect x="8" y="17" width="24" height="18" rx="5" fill="#ff7a1a" stroke="#ffffff" strokeWidth="2.2" />
            <circle cx="20" cy="25" r="2.6" fill="#7a1c00" />
            <path d="M20 26.5V30" stroke="#7a1c00" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
        </div>

        <p className="font-hand text-[#f8cbd2] text-lg md:text-xl tracking-wide mb-0.5">
          something special is waiting
        </p>
        <h1 className="font-serif italic text-[28px] md:text-[34px] font-semibold text-white mb-4 md:mb-5 tracking-wide">
          Enter our secret code
        </h1>

        {/* 4 Dot Indicators */}
        <div
          id="pinDotsRow"
          className={`flex items-center gap-4 mb-2.5 ${isError ? 'shake' : ''}`}
          aria-live="polite"
        >
          {[0, 1, 2, 3].map((idx) => {
            const filled = pin.length > idx;
            return (
              <span
                key={idx}
                id={`dot${idx}`}
                className={`w-3.5 h-3.5 rounded-full transition-all duration-200 ${
                  isSuccess
                    ? 'dot-success'
                    : isError
                    ? 'bg-[#fecaca] scale-110'
                    : filled
                    ? 'bg-white scale-110 shadow-[0_0_10px_rgba(255,255,255,0.65)]'
                    : 'bg-white/35'
                }`}
              />
            );
          })}
        </div>

        {/* Hint */}
        <p
          id="pinHint"
          className={`text-[10px] tracking-[0.24em] uppercase font-medium mb-5 md:mb-6 transition-colors duration-200 ${
            isSuccess ? 'text-[#fde68a]' : isError ? 'text-[#fecaca]' : 'text-white/80'
          }`}
        >
          {isSuccess
            ? 'UNLOCKED · HAPPY BIRTHDAY ♥'
            : isError
            ? 'TRY AGAIN · HER BIRTHDAY · 2112'
            : 'HINT · HER BIRTHDAY · 2112'}
        </p>

        {/* Circular Keypad (1-9, 0, backspace) */}
        <div className="grid grid-cols-3 gap-x-6 md:gap-x-7 gap-y-3.5 md:gap-y-4 relative z-50">
          {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((digit) => (
            <button
              key={digit}
              type="button"
              className="pin-btn !w-[60px] !h-[60px] md:!w-[68px] md:!h-[68px]"
              onClick={() => handleDigit(digit)}
            >
              {digit}
            </button>
          ))}
          <div />
          <button
            type="button"
            className="pin-btn !w-[60px] !h-[60px] md:!w-[68px] md:!h-[68px]"
            onClick={() => handleDigit('0')}
          >
            0
          </button>
          <button
            type="button"
            id="pinBackspace"
            className="pin-btn !w-[60px] !h-[60px] md:!w-[68px] md:!h-[68px]"
            aria-label="Delete"
            onClick={handleBackspace}
          >
            <svg
              className="w-5 h-5 md:w-6 md:h-6"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 4H8l-7 8 7 8h13a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2z" />
              <line x1="18" y1="9" x2="12" y2="15" />
              <line x1="12" y1="9" x2="18" y2="15" />
            </svg>
          </button>
        </div>
      </div>
      </div>
    </div>
  );
}
