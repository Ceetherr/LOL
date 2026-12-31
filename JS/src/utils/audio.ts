import { getAudioPrefs } from './storage';

let ctx: AudioContext | null = null;

function ensureContext(): AudioContext | null {
  try {
    if (typeof window === 'undefined') return null;
    if (!ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      ctx = new AudioCtx();
    }
    if (ctx.state === 'suspended') {
      void ctx.resume();
    }
    return ctx;
  } catch {
    return null;
  }
}

export function playKeyClick(): void {
  const prefs = getAudioPrefs();
  if (!prefs.enabled || !prefs.keyClicks || prefs.volume <= 0) return;
  const audio = ensureContext();
  if (!audio) return;

  const now = audio.currentTime;
  const osc = audio.createOscillator();
  const gain = audio.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(140 + Math.random() * 40, now);
  osc.frequency.exponentialRampToValueAtTime(60, now + 0.025);

  gain.gain.setValueAtTime(0.05 * prefs.volume, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.025);

  osc.connect(gain);
  gain.connect(audio.destination);
  osc.start(now);
  osc.stop(now + 0.03);
}

export function playPassChime(): void {
  const prefs = getAudioPrefs();
  if (!prefs.enabled || !prefs.chimes || prefs.volume <= 0) return;
  const audio = ensureContext();
  if (!audio) return;

  const now = audio.currentTime;
  const notes = [440, 554.37, 659.25];
  notes.forEach((freq, idx) => {
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.type = 'sine';
    const start = now + idx * 0.065;
    osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(0.001, start);
    gain.gain.linearRampToValueAtTime(0.08 * prefs.volume, start + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, start + 0.24);
    osc.connect(gain);
    gain.connect(audio.destination);
    osc.start(start);
    osc.stop(start + 0.26);
  });
}

export function playFailThud(): void {
  const prefs = getAudioPrefs();
  if (!prefs.enabled || !prefs.chimes || prefs.volume <= 0) return;
  const audio = ensureContext();
  if (!audio) return;

  const now = audio.currentTime;
  const osc = audio.createOscillator();
  const gain = audio.createGain();
  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(165, now);
  osc.frequency.exponentialRampToValueAtTime(82, now + 0.18);

  const filter = audio.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(420, now);

  gain.gain.setValueAtTime(0.09 * prefs.volume, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);

  osc.connect(filter);
  filter.connect(gain);
  gain.connect(audio.destination);
  osc.start(now);
  osc.stop(now + 0.22);
}

export function playStampSound(): void {
  const prefs = getAudioPrefs();
  if (!prefs.enabled || !prefs.chimes || prefs.volume <= 0) return;
  const audio = ensureContext();
  if (!audio) return;

  const now = audio.currentTime;
  const osc = audio.createOscillator();
  const gain = audio.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(120, now);
  osc.frequency.exponentialRampToValueAtTime(48, now + 0.08);
  gain.gain.setValueAtTime(0.1 * prefs.volume, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
  osc.connect(gain);
  gain.connect(audio.destination);
  osc.start(now);
  osc.stop(now + 0.1);
}
