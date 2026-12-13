import { useEffect, useState } from "preact/hooks";
import { migrate } from "./migrations";
import { STORAGE_KEY, type State } from "./schema";

function load(): State {
  try {
    const text = localStorage.getItem(STORAGE_KEY);
    return migrate(text ? JSON.parse(text) : null);
  } catch {
    return migrate(null);
  }
}

let state: State = load();
const listeners = new Set<(s: State) => void>();

export function getState(): State {
  return state;
}

/** Apply an update to a copy of the state, persist it, and notify subscribers. */
export function update(fn: (draft: State) => void): State {
  const draft = structuredClone(state);
  fn(draft);
  state = draft;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage full or blocked (private mode): keep going in memory.
  }
  listeners.forEach((l) => l(state));
  return state;
}

export function replaceState(next: State): void {
  update((d) => Object.assign(d, structuredClone(next)));
}

export function useAppState(): State {
  const [s, setS] = useState(state);
  useEffect(() => {
    listeners.add(setS);
    setS(state);
    return () => void listeners.delete(setS);
  }, []);
  return s;
}
