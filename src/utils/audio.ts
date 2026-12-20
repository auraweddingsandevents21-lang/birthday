let audioCtx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioContextClass =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  if (!AudioContextClass) return null;
  if (!audioCtx) {
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function playSoftTick() {
  const ctx = getCtx();
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(520, ctx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(340, ctx.currentTime + 0.045);
  gain.gain.setValueAtTime(0.04, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + 0.055);
}

export function playErrorBuzz() {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  [185, 160].forEach((freq, idx) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now + idx * 0.11);
    gain.gain.setValueAtTime(0.05, now + idx * 0.11);
    gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.11 + 0.12);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now + idx * 0.11);
    osc.stop(now + idx * 0.11 + 0.13);
  });
}

export function playUnlockChime() {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((freq, i) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now + i * 0.09);
    gain.gain.setValueAtTime(0.001, now + i * 0.09);
    gain.gain.linearRampToValueAtTime(0.075, now + i * 0.09 + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.09 + 0.65);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now + i * 0.09);
    osc.stop(now + i * 0.09 + 0.7);
  });
}

export function playCandleBlow() {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  const bufferSize = ctx.sampleRate * 0.28;
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
  }
  const noise = ctx.createBufferSource();
  noise.buffer = buffer;

  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(900, now);
  filter.Q.setValueAtTime(1.1, now);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.07, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.26);

  noise.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  noise.start(now);
}

export function playEnvelopeOpen() {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  [392.0, 493.88, 587.33, 783.99].forEach((freq, idx) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now + idx * 0.08);
    gain.gain.setValueAtTime(0.001, now + idx * 0.08);
    gain.gain.linearRampToValueAtTime(0.055, now + idx * 0.08 + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.65);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now + idx * 0.08);
    osc.stop(now + idx * 0.08 + 0.7);
  });
}

export interface MelodyNote {
  freq: number;
  beats: number;
  harmony?: number;
}

// Warm slow romantic 6/8 music-box melody inspired by "Perfect" (G major progression)
export const PERFECT_STYLE_MELODY: MelodyNote[] = [
  { freq: 392.0, beats: 1.0, harmony: 196.0 },
  { freq: 440.0, beats: 0.5 },
  { freq: 493.88, beats: 1.5, harmony: 196.0 },
  { freq: 440.0, beats: 1.0 },
  { freq: 392.0, beats: 2.0, harmony: 196.0 },

  { freq: 329.63, beats: 1.0, harmony: 164.81 },
  { freq: 392.0, beats: 0.5 },
  { freq: 493.88, beats: 1.5, harmony: 164.81 },
  { freq: 440.0, beats: 1.0 },
  { freq: 392.0, beats: 2.0, harmony: 164.81 },

  { freq: 523.25, beats: 1.0, harmony: 130.81 },
  { freq: 493.88, beats: 0.5 },
  { freq: 440.0, beats: 1.5, harmony: 130.81 },
  { freq: 392.0, beats: 1.0 },
  { freq: 440.0, beats: 2.0, harmony: 130.81 },

  { freq: 493.88, beats: 1.0, harmony: 146.83 },
  { freq: 440.0, beats: 0.5 },
  { freq: 392.0, beats: 1.5, harmony: 146.83 },
  { freq: 369.99, beats: 1.0 },
  { freq: 392.0, beats: 2.0, harmony: 196.0 },
];

export const BIRTHDAY_MELODY: MelodyNote[] = [
  { freq: 261.63, beats: 0.75 }, { freq: 261.63, beats: 0.25 },
  { freq: 293.66, beats: 1.0, harmony: 174.61 }, { freq: 261.63, beats: 1.0, harmony: 220.0 },
  { freq: 349.23, beats: 1.0, harmony: 174.61 }, { freq: 329.63, beats: 2.0, harmony: 196.0 },

  { freq: 261.63, beats: 0.75 }, { freq: 261.63, beats: 0.25 },
  { freq: 293.66, beats: 1.0, harmony: 196.0 }, { freq: 261.63, beats: 1.0, harmony: 164.81 },
  { freq: 392.0, beats: 1.0, harmony: 196.0 }, { freq: 349.23, beats: 2.0, harmony: 174.61 },
];

export function playMusicBoxNote(freq: number, durationSec: number, harmony?: number) {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;

  const osc = ctx.createOscillator();
  const overtone = ctx.createOscillator();
  const gain = ctx.createGain();
  const overGain = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, now);
  overtone.type = 'triangle';
  overtone.frequency.setValueAtTime(freq * 2, now);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.075, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0008, now + Math.max(0.65, durationSec * 1.45));

  overGain.gain.setValueAtTime(0.001, now);
  overGain.gain.linearRampToValueAtTime(0.016, now + 0.01);
  overGain.gain.exponentialRampToValueAtTime(0.0005, now + 0.35);

  osc.connect(gain);
  overtone.connect(overGain);
  overGain.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  overtone.start(now);
  osc.stop(now + Math.max(0.7, durationSec * 1.5));
  overtone.stop(now + 0.4);

  if (harmony) {
    const hOsc = ctx.createOscillator();
    const hGain = ctx.createGain();
    hOsc.type = 'sine';
    hOsc.frequency.setValueAtTime(harmony, now);
    hGain.gain.setValueAtTime(0.001, now);
    hGain.gain.linearRampToValueAtTime(0.032, now + 0.02);
    hGain.gain.exponentialRampToValueAtTime(0.0008, now + Math.max(0.9, durationSec * 1.6));
    hOsc.connect(hGain);
    hGain.connect(ctx.destination);
    hOsc.start(now);
    hOsc.stop(now + Math.max(0.95, durationSec * 1.65));
  }
}
