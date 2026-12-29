import { update, useAppState } from "../storage/store";

/** Mute button for question cards. Its words say whether sound is on now. */
export function SoundButton() {
  const on = useAppState().settings.sound;
  return (
    <button
      type="button"
      class="sound-button"
      title={on ? "Turn sounds off" : "Turn sounds on"}
      onClick={() => update((s) => void (s.settings.sound = !s.settings.sound))}
    >
      <span aria-hidden="true">{on ? "🔊" : "🔇"}</span> Sound {on ? "on" : "off"}
    </button>
  );
}
