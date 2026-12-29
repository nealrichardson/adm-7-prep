/**
 * Drawings for the adventure map (CloseUp.tsx and WorldMap.tsx). All original, all plain SVG.
 * Each one stands on y = 0, centered on x = 0; sizes are in src/engine/map.ts.
 */
import type { ComponentChildren, JSX } from "preact";
import type { PartId } from "../content/units";

const INK = "#3b3355";
const LINE = { stroke: INK, "stroke-width": 2, "stroke-linejoin": "round", "stroke-linecap": "round" } as const;

/** Colors of the land in each region. `next` to each other they should be easy to tell apart. */
export const LAND: Record<PartId, { ground: string; patch: string; plant: string }> = {
  A: { ground: "#c5e6a6", patch: "#b3da90", plant: "#6fb05c" },
  B: { ground: "#f5dda4", patch: "#ecca82", plant: "#c79a5b" },
  C: { ground: "#9fd3ae", patch: "#8bc59d", plant: "#3f8f6b" },
  D: { ground: "#f3bd98", patch: "#e9a881", plant: "#5f9e6e" },
  E: { ground: "#cbd6a2", patch: "#9cc4b4", plant: "#75894a" },
  F: { ground: "#a8dcee", patch: "#c4e9f5", plant: "#f4e3b0" },
  G: { ground: "#dce6f3", patch: "#f6faff", plant: "#5d8c94" },
  H: { ground: "#4d4a85", patch: "#5d5a9b", plant: "#ffe89a" },
};

// ---------- buildings ----------

type Windows = { glow: string };

/** Two or three buildings per region, used in turn. */
const BUILDINGS: Record<PartId, ((w: Windows) => JSX.Element)[]> = {
  A: [
    // Windmill
    ({ glow }) => (
      <>
        <path d="M-20 0L-13-50H13L20 0Z" fill="#fff6e3" />
        <path d="M-16-50Q0-70 16-50Z" fill="#d8604f" />
        <path d="M-7 0V-13a7 7 0 0 1 14 0V0Z" fill="#8a5a3c" />
        <circle cy="-29" r="5" fill={glow} />
        <g transform="translate(0 -51) rotate(20)" fill="#ffd98a">
          {[0, 90, 180, 270].map((a) => (
            <path key={a} d="M0 0V-27H9V-7Z" transform={`rotate(${a})`} />
          ))}
          <circle r="3.5" fill="#8a5a3c" />
        </g>
      </>
    ),
    // Farmhouse and silo
    ({ glow }) => (
      <>
        <path d="M14 0V-52a11 11 0 0 1 22 0V0Z" fill="#c9d4e4" />
        <path d="M14-36H36M14-20H36" fill="none" />
        <path d="M-32 0V-30L-7-56L18-30V0Z" fill="#d8604f" />
        <path d="M-37-26L-7-57L23-26" fill="none" stroke="#fff6e3" stroke-width="6" />
        <path d="M-37-26L-7-57L23-26" fill="none" />
        <path d="M-18 0V-20H4V0ZM-18 0L4-20M4 0L-18-20" fill="#fff6e3" />
        <circle cx="-7" cy="-33" r="5" fill={glow} />
      </>
    ),
    // Market tent with two even baskets
    ({ glow }) => (
      <>
        <path d="M-30 0V-34H30V0Z" fill="#fff6e3" />
        <path d="M-10 0V-24H10V0Z" fill={glow} />
        <path d="M-38-34L-26-60H26L38-34Q32-26 25-34Q19-26 13-34Q6-26 0-34Q-6-26-13-34Q-19-26-25-34Q-32-26-38-34Z" fill="#5fa8d3" />
        <path d="M-26-60L-38-34Q-32-26-25-34L-17-60ZM-4-60V-34Q6-26 13-34L6-60ZM17-60L25-34" fill="#fff" />
        <path d="M-30 0L-32-12H-14L-16 0ZM30 0L32-12H14L16 0Z" fill="#c98d4f" />
        <path d="M-31-12q4-8 8-1q5-7 8 1ZM31-12q-4-8-8-1q-5-7-8 1Z" fill="#e8883a" />
      </>
    ),
  ],
  B: [
    // House balanced on a boulder
    ({ glow }) => (
      <>
        <path d="M-32 0Q-34-14-14-15H16Q34-13 32 0Z" fill="#c98d5b" />
        <path d="M-17-15Q-22-30 0-31Q22-30 17-15Z" fill="#e2ad74" />
        <path d="M-34-31H34L28-38H-28Z" fill="#a96f45" />
        <path d="M-20-38V-56H20V-38Z" fill="#fff6e3" />
        <path d="M-26-55L0-76L26-55Z" fill="#7d6bc4" />
        <path d="M-4-38V-50H8V-38Z" fill="#8a5a3c" />
        <path d="M-15-52H-8V-44H-15Z" fill={glow} />
      </>
    ),
    // Weighing tower: a level beam with a pan on each side
    ({ glow }) => (
      <>
        <path d="M-14 0L-10-54H10L14 0Z" fill="#e8c08c" />
        <path d="M-7 0V-14a7 7 0 0 1 14 0V0Z" fill="#8a5a3c" />
        <circle cy="-32" r="5.5" fill={glow} />
        <path d="M-34-56L-42-34H-26ZM34-56L42-34H26Z" fill="none" />
        <path d="M-44-34H-24Q-26-25-34-25T-44-34ZM44-34H24Q26-25 34-25T44-34Z" fill="#5fa8d3" />
        <path d="M-37-59H37V-54H-37Z" fill="#a96f45" />
        <path d="M-12-59Q0-78 12-59Z" fill="#7d6bc4" />
      </>
    ),
  ],
  C: [
    // Treehouse
    ({ glow }) => (
      <>
        <path d="M-10 0Q-5-20-9-40H9Q5-20 10 0Z" fill="#9a6a45" />
        <path d="M-26-38Q-46-44-36-58Q-34-76-12-72Q4-86 20-72Q42-72 37-55Q46-42 26-38Z" fill="#4d9f6f" />
        <path d="M-17-28V-49H17V-28Z" fill="#f2cf95" />
        <path d="M-23-48L0-64L23-48Z" fill="#d8604f" />
        <path d="M-12-44H-3V-35H-12Z" fill={glow} />
        <path d="M4-28V-43H12V-28Z" fill="#8a5a3c" />
        <path d="M-25-28H25V-24H-25Z" fill="#9a6a45" />
        <path d="M-4-6H4M-5-13H5M-5-20H5" fill="none" />
      </>
    ),
    // Mushroom cottage, with one half its size
    ({ glow }) => (
      <>
        <path d="M-24 0Q-18-14-20-32H12Q10-14 16 0Z" fill="#fff6e3" />
        <path d="M-38-30Q-36-66-4-68Q28-66 30-30Q-4-22-38-30Z" fill="#c65b8a" />
        <g fill="#fff" stroke="none">
          <circle cx="-18" cy="-46" r="6" />
          <circle cx="4" cy="-55" r="5" />
          <circle cx="16" cy="-39" r="4.5" />
        </g>
        <path d="M-10 0V-12a6 6 0 0 1 12 0V0Z" fill="#8a5a3c" />
        <circle cx="8" cy="-19" r="4" fill={glow} />
        <path d="M27 0Q30-8 29-16H39Q38-8 41 0Z" fill="#fff6e3" />
        <path d="M21-15Q22-32 34-32T47-15Q34-11 21-15Z" fill="#c65b8a" />
      </>
    ),
    // Twin trunks joined by a round door
    ({ glow }) => (
      <>
        <path d="M-30 0Q-20-20-27-44H-13Q-14-24 0-24T13-44H27Q20-20 30 0Z" fill="#9a6a45" />
        <path d="M-36-40Q-46-50-34-60Q-28-76-14-66Q2-60-4-44Q-18-34-36-40Z" fill="#4d9f6f" />
        <path d="M36-40Q46-50 34-60Q28-76 14-66Q-2-60 4-44Q18-34 36-40Z" fill="#6bb788" />
        <path d="M-9 0V-9a9 9 0 0 1 18 0V0Z" fill="#6b4630" />
        <circle cx="-20" cy="-22" r="3.5" fill={glow} />
        <circle cx="20" cy="-22" r="3.5" fill={glow} />
      </>
    ),
  ],
  D: [
    // Round tower with a compass on its face
    ({ glow }) => (
      <>
        <path d="M-32 0V-22H32V0Z" fill="#d98a5f" />
        <path d="M-20 0V-54H20V0Z" fill="#f2cf95" />
        <path d="M-24-54V-64H-14V-59H-5V-64H5V-59H14V-64H24V-54Z" fill="#d98a5f" />
        <circle cy="-36" r="11" fill={glow} />
        <path d="M0-45L3-36L0-27L-3-36Z" fill="#d8604f" stroke-width="1" />
        <path d="M-7 0V-11a7 7 0 0 1 14 0V0Z" fill="#8a5a3c" />
      </>
    ),
    // Rock arch with a house on top
    ({ glow }) => (
      <>
        <path d="M-40 0Q-40-38-26-44H28Q42-36 38 0H19Q20-24 0-24T-19 0Z" fill="#d98a5f" />
        <path d="M-37-20Q-32-16-23-20M22-22Q30-17 38-21" fill="none" />
        <path d="M-15-44V-60H15V-44Z" fill="#fff6e3" />
        <path d="M-20-59L0-75L20-59Z" fill="#4c9aa8" />
        <path d="M-10-56H-3V-48H-10Z" fill={glow} />
        <path d="M2-44V-55H10V-44Z" fill="#8a5a3c" />
      </>
    ),
    // Round striped tent
    ({ glow }) => (
      <>
        <path d="M-30 0L-27-32H27L30 0Z" fill="#fff6e3" />
        <path d="M-20 0L-18-32H-8L-9 0ZM20 0L18-32H8L9 0Z" fill="#4c9aa8" />
        <path d="M-9 0L0-26L9 0Z" fill={glow} />
        <path d="M-36-32Q-14-42 0-66Q14-42 36-32Q30-22 24-32Q18-22 12-32Q6-22 0-32Q-6-22-12-32Q-18-22-24-32Q-30-22-36-32Z" fill="#d8604f" />
        <path d="M0-66V-77L10-73L0-69" fill="#ffd98a" />
      </>
    ),
  ],
  E: [
    // Hut on stilts
    ({ glow }) => (
      <>
        <ellipse cy="-2" rx="40" ry="6" fill="#7fb8b0" stroke="none" />
        <path d="M-20 0V-24M20 0V-24M-20-4L20-20" fill="none" stroke-width="4" />
        <path d="M-24-22V-46H24V-22Z" fill="#c79a6b" />
        <path d="M-34-42Q-10-52 0-72Q10-52 34-42Q0-50-34-42Z" fill="#8d9a4b" />
        <path d="M-16-40H-5V-30H-16Z" fill={glow} />
        <path d="M4-22V-39H15V-22Z" fill="#6b4630" />
        <path d="M-30-22H30V-18H-30Z" fill="#8a5a3c" />
      </>
    ),
    // House like a rolled number cube
    ({ glow }) => (
      <>
        <path d="M-30-8L-26-48L12-54L10 0Z" fill="#fff6e3" />
        <path d="M12-54L34-42L31-7L10 0Z" fill="#d9c7ea" />
        <path d="M-26-48L-4-60L34-42L12-54Z" fill="#a78bcf" />
        <g fill={INK} stroke="none">
          <circle cx="-17" cy="-40" r="3.5" />
          <circle cx="2" cy="-43" r="3.5" />
          <circle cx="22" cy="-36" r="3" />
          <circle cx="21" cy="-14" r="3" />
        </g>
        <circle cx="-8" cy="-30" r="5" fill={glow} />
        <path d="M-15-5V-15a7 7 0 0 1 14-1V-3Z" fill="#8a5a3c" />
      </>
    ),
    // Lantern boat
    ({ glow }) => (
      <>
        <ellipse cy="-3" rx="44" ry="7" fill="#7fb8b0" stroke="none" />
        <path d="M-38-20Q-30-2-14-2H16Q32-3 38-20Q0-12-38-20Z" fill="#b5643c" />
        <path d="M-18-16V-36H12V-15Z" fill="#fff6e3" />
        <path d="M-25-34Q-3-52 19-34Z" fill="#a78bcf" />
        <path d="M-10-31H4V-22H-10Z" fill={glow} />
        <path d="M27-17V-58Q27-64 20-62" fill="none" />
        <path d="M15-61H25V-48H15Z" fill={glow} />
      </>
    ),
  ],
  F: [
    // Lighthouse
    ({ glow }) => (
      <>
        <path d="M-40 0Q-30-13 0-13T40 0Z" fill="#f4e3b0" />
        <path d="M-14-8L-9-52H9L14-8Z" fill="#fff" />
        <path d="M-12.5-22L-11-36H11L12.5-22Z" fill="#d8604f" />
        <path d="M-13-52H13V-56H-13Z" fill="#8a94b8" />
        <path d="M-8-56V-67H8V-56Z" fill={glow} />
        <path d="M-11-67Q0-80 11-67Z" fill="#d8604f" />
        <path d="M-5-8V-15a5 5 0 0 1 10 0V-8Z" fill="#8a5a3c" />
      </>
    ),
    // Twin houses, each the other's reflection
    ({ glow }) => (
      <>
        <path d="M-42 0Q-32-10 0-10T42 0Z" fill="#f4e3b0" />
        {[1, -1].map((s) => (
          <g key={s} transform={`scale(${s} 1)`}>
            <path d="M5-6V-34L32-28V-6Z" fill={s > 0 ? "#fff" : "#d5e6fa"} />
            <path d="M2-33L11-58L37-27Z" fill={s > 0 ? "#4f8fc7" : "#7d6bc4"} />
            <path d="M10-26H18V-18H10Z" fill={glow} />
            <path d="M22-6V-19H29V-6Z" fill="#8a5a3c" />
          </g>
        ))}
        <path d="M0-4V-64" fill="none" stroke-dasharray="4 5" />
      </>
    ),
  ],
  G: [
    // Mountain lodge
    ({ glow }) => (
      <>
        <path d="M18-40V-62H28V-34Z" fill="#8a94b8" />
        <path d="M-28 0V-30H28V0Z" fill="#b57a4c" />
        <path d="M-28-10H28M-28-20H28" fill="none" stroke-width="1.5" />
        <path d="M-40-26L0-64L40-26L33-22L0-52L-33-22Z" fill="#fff" />
        <path d="M-29-26L0-52L29-26Z" fill="#c98d5b" />
        <circle cy="-35" r="5" fill={glow} />
        <path d="M-20-19H-10V-9H-20ZM10-19H20V-9H10Z" fill={glow} />
        <path d="M-6 0V-18H6V0Z" fill="#6b4630" />
      </>
    ),
    // Peak with evenly spaced stairs to a small house
    ({ glow }) => (
      <>
        <path d="M-44 0L-8-60Q0-68 8-58L44 0Z" fill="#a3b1cc" />
        <path d="M-22-37L-8-60Q0-68 8-58L20-39L11-43L4-36L-6-43L-13-36Z" fill="#fff" />
        <path d="M-34 0V-6H-24V-12H-14V-18H-4V-24H6V0Z" fill="#e7ecf6" />
        <path d="M4 0V-26H28V0Z" fill="#fff6e3" />
        <path d="M-1-25L16-42L33-25Z" fill="#4c7fb8" />
        <path d="M8-20H15V-12H8Z" fill={glow} />
        <path d="M18 0V-15H25V0Z" fill="#8a5a3c" />
      </>
    ),
  ],
  H: [
    // Observatory
    ({ glow }) => (
      <>
        <path d="M-32 0V-12H32V0Z" fill="#8a94b8" />
        <path d="M-24-12V-38H24V-12Z" fill="#e7ecf6" />
        <path d="M8-52L36-74L42-65L16-44Z" fill="#8a94b8" />
        <path d="M-28-38Q-26-68 0-68T28-38Z" fill="#7d6bc4" />
        <path d="M2-38Q0-56 12-65L21-58Q14-50 14-38Z" fill={glow} />
        <circle cx="-14" cy="-26" r="4.5" fill={glow} />
        <circle cx="14" cy="-26" r="4.5" fill={glow} />
        <path d="M-6 0V-19a6 6 0 0 1 12 0V0Z" fill="#6b4630" />
      </>
    ),
  ],
};

/** Shown differently for a lit (mastered), unlit, or misty (not reached) place. */
export function Building({ part, index, look }: { part: PartId; index: number; look: "lit" | "plain" | "misty" }) {
  const set = BUILDINGS[part];
  const Drawing = set[index % set.length]!;
  return (
    <g>
      {look === "lit" && <ellipse cy="-34" rx="50" ry="46" fill="#fff3a6" opacity="0.75" />}
      <g class={look === "misty" ? "map-misty" : undefined} {...LINE}>
        <Drawing glow={look === "lit" ? "#ffdf5d" : "#76719a"} />
      </g>
      {look === "misty" && (
        <g fill="#fff">
          <path d="M-46-2a9 9 0 0 1 4-17a13 13 0 0 1 24-3a12 12 0 0 1 20 5a10 10 0 0 1 14 9q0 6-6 6Z" opacity="0.93" />
          <path d="M8-38a7 7 0 0 1 4-13a10 10 0 0 1 18-2a9 9 0 0 1 12 15Z" opacity="0.8" />
        </g>
      )}
    </g>
  );
}

/** Flag on a finished place. */
export function Flag() {
  return (
    <g {...LINE}>
      <path d="M0 0V-44" fill="none" stroke-width="2.5" />
      <path d="M0-44H21L16-35.5L21-27H0Z" fill="#2f9e5b" />
      <path d="M4.5-35.5L8-32L13.5-39" fill="none" stroke="#fff" stroke-width="2.5" />
    </g>
  );
}

/** Two arrows going around: come back and practice. */
export function ReviewBadge() {
  return (
    <g {...LINE}>
      <circle r="13" fill="#ffc94d" />
      <g fill="none" stroke-width="2.5">
        <path d="M-6.5-1.5A6.5 6.5 0 0 1 5-4.5M6.5 1.5A6.5 6.5 0 0 1-5 4.5" />
        <path d="M5.5-9V-4.2H.8M-5.5 9V4.2H-.8" />
      </g>
    </g>
  );
}

// ---------- creatures ----------

/** One per region: ears, horns and so on, drawn behind and in front of the same round body. */
const CREATURES: Record<PartId, { body: string; behind?: ComponentChildren; front?: ComponentChildren }> = {
  A: {
    body: "#fff6e3",
    behind: <path d="M-10-14Q-21-14-17-5Q-13-6-9-9ZM10-14Q21-14 17-5Q13-6 9-9Z" fill="#c98d5b" />,
    front: <path d="M-10-20a4 4 0 0 1 3-6a5 5 0 0 1 8-2a5 5 0 0 1 8 2a4 4 0 0 1 1 6q-10 4-20 0Z" fill="#fff" />,
  },
  B: { body: "#d6cfe6", behind: <path d="M-8-22Q-18-24-14-32Q-12-26-3-25ZM8-22Q18-24 14-32Q12-26 3-25Z" fill="#a96f45" /> },
  C: {
    body: "#b98a5e",
    behind: <path d="M-13-16L-13-31L-3-25ZM13-16L13-31L3-25Z" fill="#8a5a3c" />,
    front: (
      <>
        <path d="M-13-1Q-19-12-13-15Q-9-7-10 0ZM13-1Q19-12 13-15Q9-7 10 0Z" fill="#8a5a3c" />
        <g fill="#fff6e3" stroke-width="1.5">
          <circle cx="-5" cy="-13.5" r="5.5" />
          <circle cx="5" cy="-13.5" r="5.5" />
        </g>
      </>
    ),
  },
  D: { body: "#7fb6c4", front: <path d="M-14-14Q-14-29 0-29T14-14Q0-22-14-14ZM-6-28L-4-19M6-28L4-19" fill="#4c7f96" /> },
  E: { body: "#8cc06a", behind: <path d="M-13-17a6 6 0 1 1 10-7ZM13-17a6 6 0 1 0-10-7Z" fill="#8cc06a" /> },
  F: {
    body: "#f2a48a",
    behind: <path d="M-12-6Q-19-8-17-16L-13-13L-12-18Q-7-12-10-6ZM12-6Q19-8 17-16L13-13L12-18Q7-12 10-6Z" fill="#e0785c" />,
  },
  G: {
    body: "#fff",
    behind: <path d="M-12-12L-17-9L-13-6L-17-2L-9 0ZM12-12L17-9L13-6L17-2L9 0Z" fill="#fff" />,
    front: <path d="M-7-24L-4-31L0-25L4-31L7-24Q0-21-7-24Z" fill="#8fc3ea" />,
  },
  H: {
    body: "#f7d56a",
    behind: <path d="M-8-18Q-20-28-17-10Q-14-2-8-6ZM8-18Q20-28 17-10Q14-2 8-6Z" fill="#c9b6f0" />,
    front: <path d="M-4-24Q-5-31-9-31M4-24Q5-31 9-31" fill="none" />,
  },
};

/** The unit check: it blocks the road until it's been outsmarted, then it's a friend. */
export function Creature({ part, happy, misty }: { part: PartId; happy: boolean; misty: boolean }) {
  const { body, behind, front } = CREATURES[part];
  return (
    <g class={misty ? "map-misty" : undefined} {...LINE}>
      <ellipse cy="0" rx="15" ry="3.5" fill={INK} opacity="0.18" stroke="none" />
      {behind}
      <path d="M-12 0Q-16-25 0-25T12 0Q8 1.5 6-1Q0 1.5-6-1Q-8 1.5-12 0Z" fill={body} />
      {front}
      {happy ? (
        <path d="M-7-12Q-4.5-16-2-12M2-12Q4.5-16 7-12M-3.5-7Q0-2 3.5-7" fill="none" />
      ) : (
        <>
          <path d="M-8-17.5Q-5-20-2.5-18M8-16.5L3-16.5M-3-5.5Q1-3 3.5-7" fill="none" stroke-width="1.8" />
          <circle cx="-4.5" cy="-11.5" r="2" fill={INK} stroke="none" />
          <circle cx="4.5" cy="-11.5" r="2" fill={INK} stroke="none" />
        </>
      )}
    </g>
  );
}

// ---------- the hero ----------

/** A kid in a yellow raincoat, with a backpack and a giant pencil for a walking stick. */
export function Hero() {
  return (
    <g>
      <ellipse rx="11" ry="3.5" fill={INK} opacity="0.3" />
      <g class="map-hero" {...LINE} stroke-width="1.8">
        <path d="M-9-17Q-12-15-11-7L-6-6V-17Z" fill="#d8604f" />
        <path d="M-4-5V-1M4-5V-1" fill="none" stroke-width="4.5" />
        <path d="M-7-18H7L9.5-4H-9.5Z" fill="#ffc52e" />
        <path d="M0-17V-5" fill="none" stroke-width="1.2" />
        <circle cy="-24.5" r="9.5" fill="#ffc52e" />
        <circle cx="0.5" cy="-23" r="6.5" fill="#b9794f" stroke-width="1.2" />
        <path d="M-5.5-25Q-3-31 2-28.5Q6-28 6.5-24.5Q3-27 0-26Q-3-27-5.5-25Z" fill="#4a2f27" stroke="none" />
        <circle cx="-1.5" cy="-22.5" r="1.1" fill={INK} stroke="none" />
        <circle cx="3.5" cy="-22.5" r="1.1" fill={INK} stroke="none" />
        <path d="M-0.5-19.5Q1-18 2.5-19.5" fill="none" stroke-width="1.2" />
        <path d="M9-29H13V-4L11 0L9-4Z" fill="#4fa3e0" stroke-width="1.4" />
        <path d="M9-29V-32H13V-29Z" fill="#f08aa0" stroke-width="1.4" />
        <path d="M6-15L11-12" fill="none" stroke-width="4" />
      </g>
    </g>
  );
}

// ---------- plants and other scenery ----------

const SCENERY: Record<PartId, JSX.Element[]> = {
  A: [
    <path key="tree" d="M-2 0V-9H2V0ZM0-32a11 11 0 0 1 8 18Q0-6-8-14A11 11 0 0 1 0-32Z" fill="#7dbf68" />,
    <g key="flowers">
      <path d="M-6 0V-8M3 0V-12M9 0V-6" fill="none" stroke="#4f8f45" />
      <g fill="#ff9fb5" stroke-width="1.2">
        <circle cx="-6" cy="-10" r="3.5" />
        <circle cx="3" cy="-14" r="3.5" />
        <circle cx="9" cy="-8" r="3.5" />
      </g>
    </g>,
  ],
  B: [
    <g key="stack" fill="#c3c0d3">
      <ellipse cy="-4" rx="13" ry="4.5" />
      <ellipse cx="2" cy="-12" rx="9" ry="4" fill="#aeb4cf" />
      <ellipse cx="-2" cy="-19.5" rx="11" ry="3.5" />
      <ellipse cx="1" cy="-26" rx="4.5" ry="3" fill="#aeb4cf" />
    </g>,
    <path key="grass" d="M0 0Q-3-9-9-12M0 0V-15M0 0Q3-9 9-11" fill="none" stroke="#a07b3e" />,
  ],
  C: [
    <path key="pine" d="M-2 0V-7H2V0ZM-11-6L0-20L11-6ZM-9-15L0-31L9-15Z" fill="#3f8f6b" />,
    <path key="fern" d="M0 0Q-2-10-10-12M0 0Q0-10-2-16M0 0Q3-10 9-13" fill="none" stroke="#2f7555" stroke-width="3" />,
  ],
  D: [
    <path key="cactus" d="M-3 0V-10H-7Q-11-10-11-14V-19H-7V-14H-3V-26Q0-30 3-26V-11H7V-16H11V-11Q11-7 7-7H3V0Z" fill="#6fae7c" />,
    <path key="rock" d="M-12 0L-8-10L2-13L11-5L13 0Z" fill="#cf7d55" />,
  ],
  E: [
    <g key="reeds">
      <path d="M-6 0V-17M1 0V-24M8 0V-14" fill="none" stroke="#6a7a3c" />
      <path d="M-6-14V-19M1-20V-26M8-11V-16" fill="none" stroke="#8a5a3c" stroke-width="5" />
    </g>,
    <g key="lily">
      <ellipse cy="-4" rx="18" ry="6" fill="#7fb8b0" stroke="none" />
      <path d="M-10-4a8 4 0 1 1 8 3.5L-2-4Z" fill="#7dae5a" stroke-width="1.5" />
    </g>,
  ],
  F: [
    <path key="waves" d="M-14-10q3.5-5 7 0t7 0t7 0M-8-3q3.5-5 7 0t7 0t7 0" fill="none" stroke="#fff" stroke-width="2.5" />,
    <g key="islet">
      <path d="M-15 0Q-10-7 0-7T15 0Z" fill="#f4e3b0" />
      <path d="M0-6Q3-14 0-22M0-22Q-8-26-12-19M0-22Q8-27 12-19M0-22Q-3-29-9-29M0-22Q4-30 9-28" fill="none" stroke="#3f8f6b" stroke-width="3" />
    </g>,
  ],
  G: [
    <g key="pine">
      <path d="M-2 0V-7H2V0ZM-11-6L0-20L11-6ZM-9-15L0-31L9-15Z" fill="#6f9fa6" />
      <path d="M-5-22L0-31L5-22L2-24L0-21L-2-24Z" fill="#fff" stroke-width="1.2" />
    </g>,
    <path key="snow" d="M-14 0Q-13-8-5-8Q-1-14 6-9Q14-9 14 0Z" fill="#fff" stroke="#a3b1cc" />,
  ],
  H: [
    <path key="crystal" d="M-10 0L-7-13L-3-5L1-24L6-7L9-12L11 0Z" fill="#a99bea" />,
    <path key="star" d="M0-24L2.5-17.5L9-15L2.5-12.5L0-6L-2.5-12.5L-9-15L-2.5-17.5Z" fill="#ffe89a" stroke="none" />,
  ],
};

export function Scenery({ part, index }: { part: PartId; index: number }) {
  const set = SCENERY[part];
  return <g {...LINE}>{set[index % set.length]}</g>;
}
