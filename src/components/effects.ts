import type { Effects, Sound } from "../engine/effects";
import { confetti } from "./confetti";

/** Each note: pitch in Hz, start and length in seconds. */
type Note = [pitch: number, at: number, length: number];

const SOUNDS: Record<Sound, { volume: number; notes: Note[] }> = {
  correct: { volume: 0.12, notes: [[659, 0, 0.16], [880, 0.1, 0.28]] },
  // Low, quiet and sliding only a little way down: "hmm", not a buzzer.
  incorrect: { volume: 0.08, notes: [[330, 0, 0.2], [294, 0.14, 0.32]] },
  mastered: { volume: 0.12, notes: [[523, 0, 0.2], [659, 0.12, 0.2], [784, 0.24, 0.2], [1047, 0.36, 0.6]] },
};

let audio: AudioContext | null = null;

function playSound(name: Sound): void {
  // Made on first use, which is always a click or key press, so browsers let it play.
  audio ??= new AudioContext();
  // Phones pause it when the app is in the background.
  if (audio.state !== "running") audio.resume().catch(() => {});
  const { volume, notes } = SOUNDS[name];
  for (const [pitch, at, length] of notes) {
    const start = audio.currentTime + at;
    const tone = audio.createOscillator();
    const gain = audio.createGain();
    tone.frequency.value = pitch;
    // Fade in and out, so there are no clicks.
    gain.gain.setValueAtTime(0, start);
    gain.gain.linearRampToValueAtTime(volume, start + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, start + length);
    tone.connect(gain).connect(audio.destination);
    tone.start(start);
    tone.stop(start + length);
  }
}

function leapFlame(): void {
  document.querySelector(".streak .flame")?.animate(
    [
      { transform: "none" },
      { transform: "scale(1.7) rotate(-10deg)", offset: 0.2 },
      { transform: "scale(1.4) rotate(9deg)", offset: 0.4 },
      { transform: "scale(1.6) rotate(-6deg)", offset: 0.6 },
      { transform: "scale(1.2) rotate(4deg)", offset: 0.8 },
      { transform: "none" },
    ],
    { duration: 1400, easing: "ease-in-out" },
  );
}

/** Call from the click or key press that caused it. Never throws: these are extras. */
export function play(effects: Effects): void {
  try {
    if (effects.sound) playSound(effects.sound);
  } catch {
    // No audio on this device or browser.
  }
  try {
    // The CSS rule for reduced motion doesn't reach animations made by scripts.
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (effects.flame) leapFlame();
    if (effects.confetti) confetti();
  } catch {
    // Carry on without the animation.
  }
}
