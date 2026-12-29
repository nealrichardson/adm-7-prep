import { useEffect, useRef } from "preact/hooks";
import { RegionMap } from "../components/RegionMap";
import type { PartId, Unit } from "../content/units";
import { buildMap } from "../engine/map";
import { CASTLE_NAME } from "../engine/worldMap";
import type { State } from "../storage/schema";
import { href } from "../router";

/** One region close up: #/map/<part letter>. `part` must be one with units to show. */
export function Region({ state, units, part }: { state: State; units: Unit[]; part: PartId }) {
  const { regions } = buildMap(state, units);
  const at = regions.findIndex((r) => r.part === part);
  const before = regions[at - 1];
  const after = regions[at + 1];
  const map = useRef<HTMLDivElement>(null);

  // Show the hero. The app goes to the top of each new screen first, so wait a frame.
  useEffect(() => {
    const frame = requestAnimationFrame(() => map.current?.querySelector(".map-link.here")?.scrollIntoView({ block: "nearest" }));
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <main class="screen region">
      <a class="back" href={href()}>
        ← Map
      </a>
      <div class="region-map" ref={map}>
        <RegionMap region={regions[at]!} />
      </div>
      <p class="muted">Each stone on the road is a lesson. Outsmart the creature (pass the unit check) to light up a place.</p>
      <nav class="row nav" aria-label="Other regions">
        {before ? (
          <a class="btn" href={href("map", before.part)}>
            ← {before.name}
          </a>
        ) : (
          <span />
        )}
        {after ? (
          <a class="btn" href={href("map", after.part)}>
            {after.name} →
          </a>
        ) : (
          <a class="btn" href={href("exam")}>
            {CASTLE_NAME} →
          </a>
        )}
      </nav>
    </main>
  );
}
