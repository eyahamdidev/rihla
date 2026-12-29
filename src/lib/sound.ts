import { useSyncExternalStore } from 'react';

/* Small, quiet sounds made with WebAudio. No files, no network. */

let ctx: AudioContext | null = null;
let muted = false;
const listeners = new Set<() => void>();

try {
  muted = localStorage.getItem('rihla.mute') === '1';
} catch {
  muted = false;
}

function audio(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AC) return null;
  if (!ctx) {
    try {
      ctx = new AC();
    } catch {
      return null;
    }
  }
  if (ctx.state === 'suspended') void ctx.resume();
  return ctx;
}

function blip(freq: number, dur: number, type: OscillatorType, gain: number, delay = 0, slide = 0) {
  if (muted) return;
  const c = audio();
  if (!c) return;
  try {
    const t = c.currentTime + delay;
    const o = c.createOscillator();
    const g = c.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(40, freq + slide), t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g);
    g.connect(c.destination);
    o.start(t);
    o.stop(t + dur + 0.03);
  } catch {
    /* sound is optional */
  }
}

export const sound = {
  tick: () => blip(540, 0.045, 'triangle', 0.03),
  page: () => blip(300, 0.09, 'sine', 0.035, 0, 90),
  ok: () => {
    blip(620, 0.09, 'triangle', 0.05);
    blip(930, 0.14, 'triangle', 0.045, 0.085);
  },
  err: () => blip(190, 0.16, 'sawtooth', 0.035, 0, -50),
  stamp: () => {
    blip(85, 0.2, 'sine', 0.2, 0, -45);
    blip(1400, 0.03, 'square', 0.025, 0.015);
  },
  step: (i: number) => blip(420 + (i % 5) * 55, 0.06, 'triangle', 0.035),
};

export function isMuted() {
  return muted;
}

export function toggleMute() {
  muted = !muted;
  try {
    localStorage.setItem('rihla.mute', muted ? '1' : '0');
  } catch {
    /* ignore */
  }
  if (!muted) sound.tick();
  listeners.forEach((fn) => fn());
}

export function useMuted(): boolean {
  return useSyncExternalStore(
    (fn) => {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
    () => muted,
    () => false,
  );
}
