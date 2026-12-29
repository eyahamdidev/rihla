import { useSyncExternalStore } from 'react';
import { sound } from './sound';

export type Tone = 'terra' | 'indigo' | 'olive' | 'saffron' | 'sea' | 'plum';

export interface StampDef {
  id: string;
  title: string;
  ar?: boolean;
  tone: Tone;
}

/* The four stamps a student can collect in the demo. */
export const STAMPS: StampDef[] = [
  { id: 'maths', title: 'La machine', tone: 'indigo' },
  { id: 'svt', title: 'La plante boit', tone: 'olive' },
  { id: 'it', title: 'La tortue', tone: 'saffron' },
  { id: 'histoire', title: 'عبقرية حنبعل', ar: true, tone: 'terra' },
];

export interface ProgressState {
  name: string;
  stamps: string[];
}

const KEY = 'rihla.v1';

function load(): ProgressState {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const p = JSON.parse(raw) as Partial<ProgressState>;
      return {
        name: typeof p.name === 'string' ? p.name : '',
        stamps: Array.isArray(p.stamps) ? p.stamps.filter((x): x is string => typeof x === 'string') : [],
      };
    }
  } catch {
    /* storage is optional */
  }
  return { name: '', stamps: [] };
}

let state: ProgressState = load();
const listeners = new Set<() => void>();

function set(next: ProgressState) {
  state = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* ignore */
  }
  listeners.forEach((fn) => fn());
}

export function setName(name: string) {
  set({ ...state, name: name.trim().slice(0, 40) });
}

export function setNameEmpty() {
  set({ ...state, name: '' });
}

export function hasStamp(id: string) {
  return state.stamps.includes(id);
}

export function awardStamp(id: string) {
  if (state.stamps.includes(id)) return;
  set({ ...state, stamps: [...state.stamps, id] });
  sound.stamp();
}

export function useProgress(): ProgressState {
  return useSyncExternalStore(
    (fn) => {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
    () => state,
    () => state,
  );
}
