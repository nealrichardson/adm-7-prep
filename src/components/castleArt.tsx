import type { CastleState } from "../engine/worldMap";

const INK = "#3b3355";

/**
 * King Quibble, a hamster who fusses over every wrong answer, in a castle he
 * has outgrown. Stands on y = 0, centered on x = 0, about 100 wide and 68 tall.
 */
export function Castle({ state }: { state: CastleState }) {
  const beaten = state === "beaten";
  return (
    <g stroke={INK} stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round">
      {/* Sunrise behind it all */}
      <g stroke="none" fill={beaten ? "#ffe88f" : "#fff0b8"}>
        <circle cy="-34" r="34" opacity="0.8" />
        {[-75, -50, -25, 0, 25, 50, 75].map((a) => (
          <path key={a} d="M-4-36L-9-74H9L4-36Z" transform={`rotate(${a} 0 -34)`} opacity="0.55" />
        ))}
      </g>

      {/* Side towers */}
      {[-1, 1].map((s) => (
        <g key={s} transform={`translate(${s * 38} 0)`}>
          <path d="M-10 0V-34H10V0Z" fill="#b9acdf" />
          <path d="M-13-33L0-55L13-33Z" fill="#f0705f" />
          <path d="M-6-44.5L6-44.5M-10-38.5H10" fill="none" stroke-width="1" />
          <path d="M-3.5-17V-23a3.5 3.5 0 0 1 7 0V-17Z" fill="#ffdf5d" />
          <path d="M0-55V-65" fill="none" />
          <path d={beaten ? "M0-65H11L8-61.5L11-58H0Z" : "M0-65L9-62L0-59Z"} fill={beaten ? "#2f9e5b" : "#4fa3e0"} />
          {beaten && <path d="M2.5-61.5L4-60L7-63" fill="none" stroke="#fff" stroke-width="1.2" />}
        </g>
      ))}

      <King beaten={beaten} />

      {/* Front wall, with his paws on top */}
      <path d="M-29 0V-28H-22V-24H-15V-28H-8V-24H8V-28H15V-24H22V-28H29V0Z" fill="#d6cbf2" />
      <path d="M-25-17H-19M-22-12H-15M19-18H25M15-12H21M-26-6H-20M20-5H26" fill="none" stroke="#9d8fcb" stroke-width="1.3" />
      <path d="M-9 0V-9a9 9 0 0 1 18 0V0Z" fill={state === "waiting" ? "#8a5a3c" : "#ffdf5d"} />
      {state === "waiting" ? (
        <>
          <path d="M0 0V-18M-4.5 0V-16M4.5 0V-16" fill="none" stroke-width="1" />
          <circle cx="2.5" cy="-7" r="1" fill="#ffdf5d" stroke-width="0.8" />
        </>
      ) : (
        <path d="M-9 0V-9a9 9 0 0 1 3-6.5V-2ZM9 0V-9a9 9 0 0 0-3-6.5V-2Z" fill="#8a5a3c" />
      )}
      <g fill="#f2b872">
        <path d="M-21-23a4 4.5 0 0 1 9 0ZM12-23a4 4.5 0 0 1 9 0Z" />
        <path d="M-18-23V-25M-15-23V-25M15-23V-25M18-23V-25" fill="none" stroke-width="1" />
      </g>
      {/* The grading pencil, or a flag once he's a friend */}
      {beaten ? (
        <g>
          <path d="M20-24L25-50" fill="none" stroke-width="2" />
          <path d="M25-50L37-46L34-42L36-37L22.5-39Z" fill="#ffc52e" />
        </g>
      ) : (
        <g transform="translate(20 -26) rotate(16)">
          <path d="M-2.5 5V-18H2.5V5Z" fill="#e0463c" />
          <path d="M-2.5-18L0-24L2.5-18Z" fill="#ffe3bd" />
        </g>
      )}
    </g>
  );
}

function King({ beaten }: { beaten: boolean }) {
  return (
    <g>
      <circle cx="-14" cy="-52" r="5" fill="#f2b872" />
      <circle cx="14" cy="-52" r="5" fill="#f2b872" />
      <path d="M-22-18Q-26-34-19-46Q-12-57 0-57T19-46Q26-34 22-18Z" fill="#f2b872" />
      <path d="M-6-56Q0-46 6-56Q4-57 0-57T-6-56Z" fill="#fff6e3" stroke="none" />
      {/* Cheeks full of snacks */}
      <path d="M0-38Q-9-46-18-39Q-25-31-15-26Q-6-24 0-31Q6-24 15-26Q25-31 18-39Q9-46 0-38Z" fill="#fff6e3" />
      <path d="M-2.5-38.5H2.5L0-35.5Z" fill="#e87a86" stroke-width="1" />
      <path d="M-2.2-32V-28.5H2.2V-32" fill="#fff" stroke-width="1" />
      <circle cx="-13" cy="-33" r="2.8" fill="#f7a8a0" stroke="none" />
      <circle cx="13" cy="-33" r="2.8" fill="#f7a8a0" stroke="none" />
      {beaten ? (
        <>
          <path d="M-11.5-43.5Q-8.5-48-5.5-43.5M5.5-43.5Q8.5-48 11.5-43.5" fill="none" />
          {/* Party hat */}
          <path d="M-7-55L1-66L9-55Q1-52-7-55Z" fill="#7d6bc4" />
          <path d="M-3.5-59.5L6-58.5" fill="none" stroke="#ffdf5d" stroke-width="2" />
          <circle cx="1" cy="-65" r="2" fill="#ffdf5d" />
        </>
      ) : (
        <>
          <circle cx="-8.5" cy="-44" r="2" fill={INK} stroke="none" />
          <circle cx="8.5" cy="-44" r="4.8" fill="#e6f5ff" />
          <circle cx="8.5" cy="-44" r="2" fill={INK} stroke="none" />
          <path d="M13-42Q17-36 15-30" fill="none" stroke-width="0.9" />
          <path d="M-12.5-49L-5.5-48M5-51.5Q9-53.5 12.5-50.5" fill="none" />
          {/* A crown a few sizes too small */}
          <path d="M-7-55L-8-64L-3.5-60L0-66L3.5-60L8-64L7-55Q0-53-7-55Z" fill="#ffcb3d" transform="rotate(-9 0 -55)" />
        </>
      )}
    </g>
  );
}
