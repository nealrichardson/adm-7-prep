import { useEffect, useRef } from "preact/hooks";
import { RegionMap } from "../components/RegionMap";
import type { Unit } from "../content/units";
import { buildMap } from "../engine/map";
import type { State } from "../storage/schema";
import { href } from "../router";

export function WorldMap({ state, units }: { state: State; units: Unit[] }) {
  const { regions, mastered, total } = buildMap(state, units);
  const world = useRef<HTMLDivElement>(null);

  // Open at the hero. The app goes to the top of each new screen first, so wait a frame.
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const here = world.current?.querySelector(".map-link.here");
      const region = here?.closest(".map-region");
      if (region && region !== world.current?.firstElementChild) region.scrollIntoView();
      here?.scrollIntoView({ block: "nearest" });
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <main class="screen">
      <a class="back" href={href()}>
        ← Home
      </a>
      <h1>World map</h1>
      <p>
        {total === 0
          ? "There are no places on the map yet."
          : `${mastered} of ${total} places lit up. Each stone on the road is a lesson. Outsmart the creature (pass the unit check) to light up a place.`}
      </p>
      <div class="world" ref={world}>
        {regions.map((r, i) => (
          <RegionMap key={r.part} region={r} before={regions[i - 1]?.part} last={i === regions.length - 1} />
        ))}
      </div>
    </main>
  );
}
