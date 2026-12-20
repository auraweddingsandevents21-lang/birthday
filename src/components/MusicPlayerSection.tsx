import { useEffect, useRef, useState } from 'react';
import { MoreHorizontal, Pause, Play, Plus } from 'lucide-react';
import { ASSETS } from '../assets';
import { BIRTHDAY_MELODY, PERFECT_STYLE_MELODY, playMusicBoxNote } from '../utils/audio';

interface MusicPlayerSectionProps {
  centerPhoto?: string;
}

const TRACKS = [
  {
    id: 'perfect',
    title: 'Perfect',
    artist: 'Ed Sheeran',
    tag: 'Preview',
    tempoMs: 430,
    melody: PERFECT_STYLE_MELODY,
  },
  {
    id: 'birthday',
    title: 'Happy Birthday',
    artist: 'Music Box · For Lavanya',
    tag: 'Bonus',
    tempoMs: 440,
    melody: BIRTHDAY_MELODY,
  },
];

export function MusicPlayerSection({ centerPhoto }: MusicPlayerSectionProps) {
  const [trackIndex, setTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [noteIndex, setNoteIndex] = useState(0);
  const [saved, setSaved] = useState(false);
  const timerRef = useRef<number | null>(null);

  const track = TRACKS[trackIndex];

  useEffect(() => {
    if (!isPlaying) {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
      return;
    }

    const currentNote = track.melody[noteIndex % track.melody.length];
    const durationMs = currentNote.beats * track.tempoMs;
    playMusicBoxNote(currentNote.freq, durationMs / 1000, currentNote.harmony);

    timerRef.current = window.setTimeout(() => {
      setNoteIndex((prev) => (prev + 1) % track.melody.length);
    }, durationMs);

    return () => {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [isPlaying, noteIndex, track]);

  const togglePlay = () => setIsPlaying((prev) => !prev);

  const cycleTrack = () => {
    setTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setNoteIndex(0);
  };

  return (
    <section id="music" className="relative px-5 py-20 bg-[#fff8f5] text-center overflow-hidden">
      <p className="font-script text-[#c81d3a] text-[24px] leading-none">press play, close your eyes</p>
      <h2 className="font-serif italic text-[42px] font-medium text-[#3b1e23] leading-tight mt-1">
        Our Song
      </h2>
      <div className="diamond-divider">
        <span />
      </div>

      {/* Deep Burgundy Player Card Matching Screenshot 4 */}
      <div
        className="relative z-10 mt-9 rounded-[26px] p-5 pb-4 text-left shadow-[0_24px_48px_rgba(42,8,18,0.28)]"
        style={{
          background: 'linear-gradient(180deg, #330916 0%, #24050e 100%)',
        }}
      >
        {/* Top Row: Spinning Vinyl + Script Title + Equalizer */}
        <div className="flex items-center gap-5 px-1 pb-5">
          {/* Spinning Black Vinyl */}
          <div
            onClick={togglePlay}
            role="button"
            tabIndex={0}
            aria-label={isPlaying ? 'Pause music' : 'Play music'}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                togglePlay();
              }
            }}
            className={`vinyl-spin ${
              isPlaying ? 'playing' : ''
            } w-[108px] h-[108px] rounded-full shrink-0 cursor-pointer shadow-[0_10px_24px_rgba(0,0,0,0.45)] flex items-center justify-center relative`}
            style={{
              background:
                'radial-gradient(circle, #18181b 0%, #2b2b30 22%, #111114 23%, #2b2b30 34%, #111114 35%, #2b2b30 47%, #0b0b0d 48%, #252529 63%, #0b0b0d 64%, #1a1a1d 79%, #09090b 100%)',
            }}
          >
            {/* Center Photo Circle */}
            <div className="w-[44px] h-[44px] rounded-full overflow-hidden border-2 border-[#fff6f3]/80 bg-[#fce4ec] flex items-center justify-center relative z-10">
              {centerPhoto ? (
                <img
                  src={centerPhoto}
                  alt="Song cover photo"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-lg">💕</span>
              )}
              <span className="absolute w-2.5 h-2.5 rounded-full bg-[#24050e] border border-white/60" />
            </div>
          </div>

          {/* Text + Equalizer */}
          <div className="min-w-0 flex-1">
            <p className="font-hand text-[22px] leading-[1.2] text-[#fff6f3]">
              the one that always sounds like you
            </p>
            <p className="mt-2.5 text-[10px] tracking-[0.28em] uppercase text-[#c998a4] font-medium">
              {isPlaying ? 'Now Playing' : 'Press Play'}
            </p>
            <div
              className={`mt-2 flex items-end gap-1 h-[18px] ${isPlaying ? 'eq-active' : ''}`}
              aria-hidden="true"
            >
              <span className="eq-bar" />
              <span className="eq-bar" />
              <span className="eq-bar" />
              <span className="eq-bar" />
              <span className="eq-bar" />
              <span className="eq-bar" />
            </div>
          </div>
        </div>

        {/* Bottom Dark Spotify-Style Mini Card */}
        <div className="bg-[#181818] rounded-[16px] p-3.5 text-white flex items-center gap-3.5 shadow-inner relative">
          {/* Album Art Square */}
          <div className="w-[74px] h-[74px] rounded-[10px] overflow-hidden shrink-0 bg-[#0d627d]">
            <img
              src={ASSETS.albumCover}
              alt="Blue painted abstract album artwork"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover scale-[1.16]"
            />
          </div>

          {/* Song Details */}
          <div className="min-w-0 flex-1 pr-10">
            <div className="flex items-start justify-between">
              <p className="text-[17px] font-semibold leading-tight truncate text-white">
                {track.title}
              </p>
            </div>
            <div className="mt-1 flex items-center gap-1.5 text-[13px] text-[#b3b3b3]">
              <span className="text-[10px] font-medium px-1.5 py-0.5 rounded-[3px] bg-white/15 text-white/90 leading-none">
                {track.tag}
              </span>
              <span className="truncate">{track.artist}</span>
            </div>

            <div className="mt-2.5 flex items-center gap-3">
              <button
                type="button"
                onClick={() => setSaved((s) => !s)}
                className="inline-flex items-center gap-1.5 text-[12px] font-medium text-white/90 hover:text-white cursor-pointer"
              >
                <span className="w-4 h-4 rounded-full border border-white/70 flex items-center justify-center">
                  <Plus className={`w-2.5 h-2.5 transition-transform ${saved ? 'rotate-45 text-[#86efac]' : ''}`} />
                </span>
                {saved ? 'Saved' : 'Save on Spotify'}
              </button>

              <button
                type="button"
                onClick={cycleTrack}
                title="Switch melody"
                aria-label="Switch song"
                className="text-white/60 hover:text-white cursor-pointer"
              >
                <MoreHorizontal className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Minimal Music Note / Signal Mark (Top-Right) */}
          <svg
            className="w-5 h-5 text-white/90 absolute top-3.5 right-3.5"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M12 2a10 10 0 100 20 10 10 0 000-20zm4.59 14.42a.62.62 0 01-.86.21c-2.35-1.44-5.31-1.76-8.8-.96a.62.62 0 01-.28-1.22c3.82-.87 7.1-.5 9.73 1.11a.62.62 0 01.21.86zm1.22-2.72a.78.78 0 01-1.07.26c-2.69-1.65-6.8-2.13-9.98-1.17a.78.78 0 01-.45-1.49c3.64-1.1 8.16-.57 11.24 1.33a.78.78 0 01.26 1.07zm.11-2.83C14.69 8.95 9.37 8.77 6.29 9.71a.94.94 0 11-.54-1.79c3.54-1.07 9.42-.86 13.13 1.34a.94.94 0 01-.96 1.61z" />
          </svg>

          {/* White Play / Pause Circle */}
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? 'Pause song' : 'Play song'}
            className="w-9 h-9 rounded-full bg-white text-[#121212] flex items-center justify-center shadow-md hover:scale-105 active:scale-95 transition-transform cursor-pointer absolute bottom-3.5 right-3.5"
          >
            {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
          </button>
        </div>
      </div>

      <p className="relative z-10 mt-6 font-hand text-[20px] text-[#7b5b60]">
        every lyric, I mean it about you
      </p>

      {/* Blush Rose Peeking Bottom-Left */}
      <img
        src={ASSETS.pinkRose}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="absolute -bottom-10 -left-10 w-32 h-32 object-cover rounded-full pointer-events-none select-none mix-blend-multiply mask-radial-soft opacity-95"
      />
    </section>
  );
}
