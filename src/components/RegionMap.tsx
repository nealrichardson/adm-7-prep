import type { CSSProperties } from "preact";
import { heroPoint, MAP_WIDTH, regionLayout, STEP_RADIUS, type Box, type MapPlace, type MapRegion, type PlaceLayout, type Point } from "../engine/map";
import { PARTS, type PartId } from "../content/units";
import { href } from "../router";
import { Building, Creature, Flag, Hero, LAND, ReviewBadge, Scenery } from "./mapArt";
import "../styles/map.css";

const xy = ({ x, y }: Point) => `${x.toFixed(1)} ${y.toFixed(1)}`;

/** Through the middle of each stretch, rounding every corner. */
function road(points: Point[]): string {
  const curves = points.slice(1, -1).map((p, i) => `Q${xy(p)} ${xy({ x: (p.x + points[i + 2]!.x) / 2, y: (p.y + points[i + 2]!.y) / 2 })}`);
  return `M${xy(points[0]!)}${curves.join("")}L${xy(points.at(-1)!)}`;
}

const move = (p: Point) => `translate(${xy(p)})`;

/** As percentages of the frame, so the labels stay on the drawing at any size. */
function place({ x, y, w, h }: Box, height: number): CSSProperties {
  const pct = (n: number, of: number) => `${((n / of) * 100).toFixed(3)}%`;
  return { left: pct(x, MAP_WIDTH), top: pct(y, height), width: pct(w, MAP_WIDTH), height: pct(h, height) };
}

/** `before` is the region above on the world map, whose land runs into this one. */
export function RegionMap({ region, before, last }: { region: MapRegion; before?: PartId; last: boolean }) {
  const { part, places } = region;
  const layout = regionLayout(
    places.map((p) => p.steps.length),
    region.offset,
  );
  const land = LAND[part];
  const rows = places.map((p, i) => ({ place: p, at: layout.places[i]!, index: i }));
  const heroRow = rows.find((r) => r.place.hero);
  const lastPlace = places.at(-1)!;
  const wayOut = road([layout.places.at(-1)!.base, layout.exit]);
  const entry = rows[0]!.at.road[0]!;

  return (
    <section class={`map-region ${part}`} style={{ background: land.ground }} aria-labelledby={`region-${part}`}>
      <div class="map-frame" style={{ aspectRatio: `${MAP_WIDTH} / ${layout.height}` }}>
        <svg viewBox={`0 0 ${MAP_WIDTH} ${layout.height}`} aria-hidden="true" focusable="false">
          {before && <path d="M-300-9H700V6Q650 20 600 6T500 6T400 6T300 6T200 6T100 6T0 6T-100 6T-200 6T-300 6Z" fill={LAND[before].ground} />}
          {rows.map((r) => (
            <Land key={r.place.id} part={part} at={r.at} index={r.index} />
          ))}
          {!last && <path class={`map-road ${lastPlace.state}`} d={wayOut} />}
          {rows.map(({ place: p, at }) => (
            <path key={p.id} class={`map-road ${p.state}`} d={road(at.road)} />
          ))}
          {/* The same roads again, narrower, so the edges join up. */}
          {!last && <path class={`map-road top ${lastPlace.state}`} d={wayOut} />}
          {rows.map(({ place: p, at }) => (
            <path key={p.id} class={`map-road top ${p.state}`} d={road(at.road)} />
          ))}
          {region.offset === 0 && <circle cx={entry.x} cy={entry.y} r="13" class="map-start" />}
          {rows.map(({ place: p, at, index }) => (
            <PlaceArt key={p.id} part={part} place={p} at={at} index={index} />
          ))}
          {heroRow && (
            <g transform={move(heroPoint(heroRow.at, heroRow.place.hero!))}>
              <Hero />
            </g>
          )}
        </svg>
        <div class="map-sign" style={place(layout.sign, layout.height)}>
          <h2 id={`region-${part}`}>
            {region.name}
            {region.mastered && (
              <>
                {" "}
                <span aria-hidden="true">★</span>
                <span class="sr-only">(all mastered)</span>
              </>
            )}
          </h2>
          <p>
            Part {part}: {PARTS[part]}
          </p>
        </div>
        <ol>
          {rows.map(({ place: p, at }) => (
            <li key={p.id}>
              <a
                class={`map-link ${at.side} ${p.state} ${p.hero ? "here" : ""}`}
                style={place(at.link, layout.height)}
                href={href("unit", p.id)}
                aria-label={p.description}
                aria-current={p.hero ? "true" : undefined}
              >
                <span class="map-label" style={{ width: `${(at.label.w / at.link.w) * 100}%` }}>
                  <span class="map-line">
                    <strong>Unit {p.id}</strong>
                    <span class={`map-status ${p.state}`}>{p.status}</span>
                  </span>
                  <span>{p.title}</span>
                </span>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Land({ part, at, index }: { part: PartId; at: PlaceLayout; index: number }) {
  // Distances from the building's side of the frame; negative ones are off the edge, where a wide screen has room.
  const x = (d: number) => (at.side === "left" ? d : MAP_WIDTH - d);
  const things = [
    { d: 18, y: 38 },
    { d: 338, y: 42 },
    { d: -32, y: 74 },
    { d: -70, y: 124 },
    { d: 396, y: 60 },
    { d: 434, y: 116 },
  ];
  return (
    <g transform={`translate(0 ${at.top})`}>
      <g fill={LAND[part].patch}>
        <ellipse cx={x(190)} cy="24" rx="120" ry="22" />
        <ellipse cx={x(60)} cy="116" rx="58" ry="20" />
        <ellipse cx={x(410)} cy="96" rx="60" ry="24" />
        <ellipse cx={x(-70)} cy="50" rx="50" ry="20" />
      </g>
      {things.map(({ d, y }, i) => (
        <g key={d} transform={`translate(${x(d)} ${y}) scale(${i < 2 ? 0.9 : 1.15})`}>
          <Scenery part={part} index={(index >> 1) + i + (i >> 1)} />
        </g>
      ))}
    </g>
  );
}

function PlaceArt({ part, place: p, at, index }: { part: PartId; place: MapPlace; at: PlaceLayout; index: number }) {
  const outer = at.side === "left" ? -1 : 1;
  const misty = p.state === "unreached";
  return (
    <g>
      {p.steps.map((step, i) => (
        <g key={i} class={`map-step ${step} ${p.state}`} transform={move(at.steps[i]!)}>
          <circle r={step === "todo" ? STEP_RADIUS - 2 : STEP_RADIUS} />
          {step === "done" && <path d="M-4 0L-1 3.5L4.5-3.5" />}
          {step === "next" && <circle r="3" class="dot" />}
        </g>
      ))}
      <g transform={move(at.base)}>
        <Building part={part} index={index} look={p.state === "mastered" ? "lit" : misty ? "misty" : "plain"} />
        {p.state === "mastered" && (
          <g transform={outer < 0 ? "translate(-52 2)" : "translate(32 2)"}>
            <Flag />
          </g>
        )}
        {p.state === "review" && (
          <g transform={`translate(${outer * 34} -62)`}>
            <ReviewBadge />
          </g>
        )}
      </g>
      <g transform={move(at.creature)}>
        <Creature part={part} happy={p.challengeDone} misty={misty} />
      </g>
    </g>
  );
}
