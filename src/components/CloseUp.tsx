import { PARTS, type PartId } from "../content/units";
import { href } from "../href";
import type { Box, MapPlace, MapRegion } from "../engine/map";
import { CASTLE_LAYOUT, FRAME, heroPoint, regionLayout, STONE_RADIUS, type PlaceLayout } from "../engine/regionLayout";
import type { Castle as CastleInfo, Way } from "../engine/worldMap";
import { Castle, CASTLE_LAND, CastleGarden, CastleGrounds } from "./castleArt";
import { Building, Creature, Flag, Hero, LAND, ReviewBadge, Scenery } from "./mapArt";
import { boxStyle, line, move } from "./mapPaths";

const VIEW_BOX = `0 0 ${FRAME.w} ${FRAME.h}`;

/** One region close up, with a place for each unit. */
export function RegionCloseUp({ region, before, after }: { region: MapRegion; before: Way | null; after: Way | null }) {
  const { part, places } = region;
  const layout = regionLayout(
    part,
    places.map((p) => p.steps.length),
  );
  const spots = places.map((p, i) => ({ place: p, at: layout.places[i]!, index: i }));
  const here = spots.find((s) => s.place.hero);
  const roads = [...spots.map(({ place, at }) => ({ d: line(at.road), state: place.state })), { d: line(layout.wayOut), state: places.at(-1)!.state }];

  return (
    <>
      <svg viewBox={VIEW_BOX} aria-hidden="true" focusable="false">
        <rect width={FRAME.w} height={FRAME.h} fill={LAND[part].ground} />
        <g fill={LAND[part].patch}>
          <ellipse cx="70" cy="190" rx="96" ry="40" />
          <ellipse cx="290" cy="250" rx="90" ry="46" />
          <ellipse cx="150" cy="350" rx="110" ry="36" />
          <ellipse cx="240" cy="90" rx="100" ry="30" />
        </g>
        {layout.scenery.map((p, i) => (
          <g key={i} transform={`${move(p)} scale(0.85)`}>
            <Scenery part={part} index={i % 3 === 0 ? 0 : i} />
          </g>
        ))}
        {/* All the edges first, then the roads themselves, so they join up. */}
        {["", " top"].map((layer) => roads.map(({ d, state }, i) => <path key={layer + i} class={`map-road${layer} ${state}`} d={d} />))}
        {layout.start && <circle cx={layout.start.x} cy={layout.start.y} r="13" class="map-start" />}
        {spots.map(({ place, at, index }) => (
          <PlaceArt key={place.id} part={part} place={place} at={at} index={index} />
        ))}
        {here && (
          <g transform={move(heroPoint(here.at, here.place.hero!))}>
            <circle cy="-15" r="21" class="hero-glow" />
            <Hero />
          </g>
        )}
      </svg>
      {before && layout.before && <Signpost way={before} box={layout.before} toward="back" />}
      <ol aria-label={`Units in Part ${part}: ${PARTS[part]}`}>
        {spots.map(({ place, at }) => (
          <li key={place.id}>
            <a
              class={`map-link ${place.state} ${place.hero ? "here" : ""}`}
              style={boxStyle(at.link, FRAME)}
              href={href("unit", place.id)}
              aria-label={place.description}
              aria-current={place.hero ? "true" : undefined}
            >
              <span class="map-label" style={boxStyle({ ...at.label, x: at.label.x - at.link.x, y: at.label.y - at.link.y }, at.link)}>
                <span class="map-line">
                  <strong>Unit {place.id}</strong>
                  <span class={`map-status ${place.state}`}>{place.status}</span>
                </span>
                <span>{place.title}</span>
              </span>
            </a>
          </li>
        ))}
      </ol>
      {after && <Signpost way={after} box={layout.after} toward="on" />}
    </>
  );
}

/** The castle close up. The panel beside it has the way in to the exam. */
export function CastleCloseUp({ castle, before }: { castle: CastleInfo; before: Way | null }) {
  const beaten = castle.state === "beaten";
  return (
    <>
      <svg viewBox={VIEW_BOX} role="img" aria-label={castle.description}>
        <rect width={FRAME.w} height={FRAME.h} fill={CASTLE_LAND.ground} />
        <CastleGrounds beaten={beaten} />
        <path class="map-road" d={line(CASTLE_LAYOUT.road)} />
        <path class="map-road top" d={line(CASTLE_LAYOUT.road)} />
        <g class="castle-big" transform={`${move(CASTLE_LAYOUT.castle)} scale(${CASTLE_LAYOUT.scale})`}>
          <Castle state={castle.state} />
        </g>
        <CastleGarden beaten={beaten} />
        {castle.hero && (
          <g transform={`${move(CASTLE_LAYOUT.hero)} scale(1.3)`}>
            <Hero />
          </g>
        )}
      </svg>
      <p class="castle-status">{castle.status}</p>
      {before && <Signpost way={before} box={CASTLE_LAYOUT.before} toward="back" />}
    </>
  );
}

function Signpost({ way, box, toward }: { way: Way; box: Box; toward: "back" | "on" }) {
  const text = (
    <>
      <span aria-hidden="true">{toward === "back" ? "Back to" : "Next"}</span>
      <strong>{way.name}</strong>
    </>
  );
  const where = toward === "back" ? "The region before" : "The next region";
  return way.to === null ? (
    <span class="signpost" style={boxStyle(box, FRAME)}>
      {text}
    </span>
  ) : (
    <a class="signpost" style={boxStyle(box, FRAME)} href={way.to} aria-label={`${where}: ${way.name}`}>
      {text}
    </a>
  );
}

function PlaceArt({ part, place: p, at, index }: { part: PartId; place: MapPlace; at: PlaceLayout; index: number }) {
  const misty = p.state === "unreached";
  return (
    <g>
      {p.steps.map((step, i) => (
        <g key={i} class={`map-step ${step} ${p.state}`} transform={move(at.stones[i]!)}>
          <circle r={step === "todo" ? STONE_RADIUS - 2 : STONE_RADIUS} />
          {step === "done" && <path d="M-3.5 0L-1 3L4-3" />}
          {step === "next" && <circle r="2.5" class="dot" />}
        </g>
      ))}
      <g transform={`${move(at.building)} scale(0.6)`}>
        <Building part={part} index={index} look={p.state === "mastered" ? "lit" : misty ? "misty" : "plain"} />
        {p.state === "mastered" && (
          <g transform="translate(30 2)">
            <Flag />
          </g>
        )}
        {p.state === "review" && (
          <g transform="translate(36 -54) scale(1.2)">
            <ReviewBadge />
          </g>
        )}
      </g>
      <g transform={`${move(at.creature)} scale(0.78)`}>
        <Creature part={part} happy={p.challengeDone} misty={misty} />
      </g>
    </g>
  );
}
