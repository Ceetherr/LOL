export interface AudioPrefs {
  enabled: boolean;
  keyClicks: boolean;
  executionClick: boolean;
  buildChimes: boolean;
  volume: number; // 0..1
}

export const DEFAULT_AUDIO_PREFS: AudioPrefs = {
  enabled: true,
  keyClicks: false,
  executionClick: true,
  buildChimes: true,
  volume: 0.35,
};

const AUDIO_STORAGE_KEY = 'blood_audio_prefs_v1';

export function loadAudioPrefs(): AudioPrefs {
  try {
    const raw = localStorage.getItem(AUDIO_STORAGE_KEY);
    if (!raw) return DEFAULT_AUDIO_PREFS;
    const parsed = JSON.parse(raw) as Partial<AudioPrefs>;
    return {
      enabled: typeof parsed.enabled === 'boolean' ? parsed.enabled : DEFAULT_AUDIO_PREFS.enabled,
      keyClicks: typeof parsed.keyClicks === 'boolean' ? parsed.keyClicks : DEFAULT_AUDIO_PREFS.keyClicks,
      executionClick:
        typeof parsed.executionClick === 'boolean'
          ? parsed.executionClick
          : DEFAULT_AUDIO_PREFS.executionClick,
      buildChimes:
        typeof parsed.buildChimes === 'boolean' ? parsed.buildChimes : DEFAULT_AUDIO_PREFS.buildChimes,
      volume:
        typeof parsed.volume === 'number' && parsed.volume >= 0 && parsed.volume <= 1
          ? parsed.volume
          : DEFAULT_AUDIO_PREFS.volume,
    };
  } catch {
    return DEFAULT_AUDIO_PREFS;
  }
}

export function saveAudioPrefs(prefs: AudioPrefs): void {
  try {
    localStorage.setItem(AUDIO_STORAGE_KEY, JSON.stringify(prefs));
  } catch {
    // Ignore storage errors
  }
}

let sharedCtx: AudioContext | null = null;
let noiseBuffer: AudioBuffer | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtor) return null;

  if (!sharedCtx) {
    sharedCtx = new AudioCtor();
  }
  if (sharedCtx.state === 'suspended') {
    sharedCtx.resume().catch(() => {});
  }
  return sharedCtx;
}

function getNoiseBuffer(ctx: AudioContext): AudioBuffer {
  if (noiseBuffer && noiseBuffer.sampleRate === ctx.sampleRate) {
    return noiseBuffer;
  }
  const length = Math.floor(ctx.sampleRate * 0.06);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) {
    // Soft white noise burst
    data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (length * 0.18));
  }
  noiseBuffer = buffer;
  return buffer;
}

/** Crisp tactile mechanical switch sound with tiny organic pitch variation */
export function playKeyClick(volume = 0.35): void {
  const ctx = getAudioContext();
  if (!ctx || volume <= 0) return;
  const now = ctx.currentTime;
  const jitter = 0.92 + Math.random() * 0.16;

  // Filtered noise transient (top-out / leaf tick)
  const noise = ctx.createBufferSource();
  noise.buffer = getNoiseBuffer(ctx);
  const bp = ctx.createBiquadFilter();
  bp.type = 'bandpass';
  bp.frequency.setValueAtTime(2400 * jitter, now);
  bp.Q.setValueAtTime(1.8, now);
  const nGain = ctx.createGain();
  nGain.gain.setValueAtTime(0.22 * volume, now);
  nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.022);
  noise.connect(bp).connect(nGain).connect(ctx.destination);
  noise.start(now);
  noise.stop(now + 0.028);

  // Subtle low-mid keycap thock
  const osc = ctx.createOscillator();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(210 * jitter, now);
  osc.frequency.exponentialRampToValueAtTime(95 * jitter, now + 0.025);
  const oGain = ctx.createGain();
  oGain.gain.setValueAtTime(0.14 * volume, now);
  oGain.gain.exponentialRampToValueAtTime(0.001, now + 0.028);
  osc.connect(oGain).connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.032);
}

/** Crisp damped relay click when executing Run / Check / Test */
export function playExecutionClick(volume = 0.35): void {
  const ctx = getAudioContext();
  if (!ctx || volume <= 0) return;
  const now = ctx.currentTime;

  const noise = ctx.createBufferSource();
  noise.buffer = getNoiseBuffer(ctx);
  const hp = ctx.createBiquadFilter();
  hp.type = 'bandpass';
  hp.frequency.setValueAtTime(1650, now);
  hp.Q.setValueAtTime(1.2, now);
  const nGain = ctx.createGain();
  nGain.gain.setValueAtTime(0.28 * volume, now);
  nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.035);
  noise.connect(hp).connect(nGain).connect(ctx.destination);
  noise.start(now);
  noise.stop(now + 0.04);

  const osc = ctx.createOscillator();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(320, now);
  osc.frequency.exponentialRampToValueAtTime(140, now + 0.04);
  const oGain = ctx.createGain();
  oGain.gain.setValueAtTime(0.18 * volume, now);
  oGain.gain.exponentialRampToValueAtTime(0.001, now + 0.048);
  osc.connect(oGain).connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.055);
}

/** Warm, understated two-note harmonic chime for clean builds / passing tests */
export function playBuildSuccess(volume = 0.35): void {
  const ctx = getAudioContext();
  if (!ctx || volume <= 0) return;
  const now = ctx.currentTime;

  const lp = ctx.createBiquadFilter();
  lp.type = 'lowpass';
  lp.frequency.setValueAtTime(2200, now);
  lp.connect(ctx.destination);

  // Perfect fifth interval (D5 -> A5)
  const notes = [
    { freq: 587.33, offset: 0, duration: 0.24, gain: 0.16 },
    { freq: 880.0, offset: 0.065, duration: 0.38, gain: 0.13 },
  ];

  for (const note of notes) {
    const start = now + note.offset;
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(note.freq, start);

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, start);
    g.gain.linearRampToValueAtTime(note.gain * volume, start + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0008, start + note.duration);

    osc.connect(g).connect(lp);
    osc.start(start);
    osc.stop(start + note.duration + 0.02);
  }
}

/** Gentle low muted double-pulse when compilation or tests fail */
export function playBuildError(volume = 0.35): void {
  const ctx = getAudioContext();
  if (!ctx || volume <= 0) return;
  const now = ctx.currentTime;

  const pulses = [
    { freq: 196.0, endFreq: 164.81, offset: 0, duration: 0.12 },
    { freq: 164.81, endFreq: 146.83, offset: 0.11, duration: 0.16 },
  ];

  for (const p of pulses) {
    const start = now + p.offset;
    const osc = ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(p.freq, start);
    osc.frequency.exponentialRampToValueAtTime(p.endFreq, start + p.duration);

    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(480, start);

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, start);
    g.gain.linearRampToValueAtTime(0.18 * volume, start + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0008, start + p.duration);

    osc.connect(lp).connect(g).connect(ctx.destination);
    osc.start(start);
    osc.stop(start + p.duration + 0.02);
  }
}

/** Subtle crisp snap for Quick Fix or snippet insert */
export function playQuickFix(volume = 0.35): void {
  const ctx = getAudioContext();
  if (!ctx || volume <= 0) return;
  const now = ctx.currentTime;

  const osc = ctx.createOscillator();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(520, now);
  osc.frequency.exponentialRampToValueAtTime(760, now + 0.055);
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, now);
  g.gain.linearRampToValueAtTime(0.11 * volume, now + 0.008);
  g.gain.exponentialRampToValueAtTime(0.0008, now + 0.09);
  osc.connect(g).connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.1);
}
