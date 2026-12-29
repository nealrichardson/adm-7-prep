import type { PartId, Unit } from "../content/units";
import {
  buildWorld,
  bubbleSpot,
  BUBBLE_WIDTH,
  CASTLE_NAME,
  ROUTE, STOP_RADIUS, TILE, tileHeroPoint, tileLayout, type RegionTile, type TileId, type TileLayout } from "../engine/worldMap";
import type { PlaceState, Point } from "../engine/map";
import type { State } from "../storage/schema";
import { Castle } from "./castleArt";
import { Building, Hero, LAND, ReviewBadge, Scenery } from "./mapArt";
import { move, road } from "./RegionMap";
import "../styles/map.css";

const SIZE = 3 * TILE;
const CASTLE_LAND = { ground: "#ffd3dc", patch: "#ffe3e6" };
const land = (id: TileId) => (id === "castle" ? CASTLE_LAND : LAND[id]);

/** Which of a region's buildings stands for it here. */
const LANDMARK: Record<PartId, number> = { A: 0, B: 1, C: 0, D: 2, E: 1, F: 0, G: 1, H: 0 };

const pct = (n: number, of: number) => `${((n / of) * 100).toFixed(3)}%`;

/** The square on the home screen: nine tiles, and what the hero says about where to go next. */
export function WorldMap({ state, units }: { state: State; units: Unit[] }) {
  const { tiles, castle, bubble, hero } = buildWorld(state, units);
  const route = ROUTE.map((r, i) => {
    const tile = tiles.find((t) => t.id === r.id);
    return { id: r.id, tile, at: tileLayout(i, tile?.stops.length ?? 0) };
  });
  const here = route.find((r) => r.id === hero)!;
  const heroAt = tileHeroPoint(here.at, here.tile?.hero ?? null);
  const spot = bubbleSpot(hero, heroAt.x);
  // From the top row down, so that each tile's lower edge laps over the one below it.
  const drawn = [...route].sort((a, b) => b.at.row - a.at.row || a.at.col - b.at.col);
  const corner = (at: TileLayout) => `translate(${at.col * TILE} ${at.row * TILE})`;

  const start = route[0]!.at.road[0]!;
  const bubbleStyle = {
    "--left": pct(spot.left, 3),
    "--width": pct(BUBBLE_WIDTH, 3),
    "--edge": pct(spot.side === "above" ? 3 - here.at.row : here.at.row + 1, 3),
    "--tail": pct(spot.tail - spot.left, BUBBLE_WIDTH),
    "--tail-map": pct(spot.tail, 3),
  };

  return (
    <div class="world">
      {/* First, so the button comes early for a keyboard. On a phone it's shown under the map. */}
      <section class={`bubble ${spot.side} row${here.at.row}`} style={bubbleStyle}>
        <svg class="bubble-face" viewBox="-17 -36 34 34" aria-hidden="true" focusable="false" style={{ background: land(hero).ground }}>
          <Hero />
        </svg>
        <div class="bubble-text">
          <p class="eyebrow">{bubble.eyebrow}</p>
          <h1>{bubble.title}</h1>
          <p class="muted">{bubble.detail}</p>
        </div>
        <a class="btn primary" href={bubble.button.to}>
          {bubble.button.label}
        </a>
      </section>

      <div class="world-square">
        <svg viewBox={`0 0 ${SIZE} ${SIZE}`} aria-hidden="true" focusable="false">
          {drawn.map(({ id, at }) => (
            <Ground key={id} id={id} at={at} />
          ))}
          {["map-road", "map-road top"].map((c) =>
            route.map(({ id, tile, at }) => (
              <g key={c + id} transform={corner(at)}>
                <path class={`${c} ${tile && ["soon", "unreached"].includes(tile.state) ? "unreached" : ""}`} d={road(at.road)} />
              </g>
            )),
          )}
          <circle class="map-start" r="9" cx={start.x} cy={2 * TILE + start.y} />
          {route.map(({ id, tile, at }) => (
            <g key={id} transform={corner(at)}>
              {tile ? (
                <TileArt tile={tile} at={at} />
              ) : (
                <g transform={move(at.building)}>
                  <Castle state={castle.state} />
                </g>
              )}
            </g>
          ))}
          <g transform={corner(here.at)}>
            <g transform={`${move(heroAt)} scale(1.05)`}>
              <circle cy="-15" r="21" class="hero-glow" />
              <Hero />
            </g>
          </g>
        </svg>
        <ol>
          {route.map(({ id, tile, at }) => {
            const label = (
              <span
                class={`tile-label ${at.label.w < TILE - 6 ? "narrow" : ""}`}
                style={{ left: pct(at.label.x, TILE), top: pct(at.label.y, TILE), width: pct(at.label.w, TILE), height: pct(at.label.h, TILE) }}
              >
                <span class="tile-name">
                  {tile ? tile.name.split(" ").map((word) => <span key={word}>{word} </span>) : CASTLE_NAME}
                  {tile?.state === "mastered" && "★"}
                </span>
                {!tile && <span class="tile-status">{castle.status}</span>}
              </span>
            );
            const to = tile ? tile.to : castle.to;
            const place = { left: pct(at.col, 3), top: pct(at.row, 3) };
            return (
              <li key={id}>
                {to === null ? (
                  <span class="tile soon" style={place} role="img" aria-label={tile!.description}>
                    {label}
                  </span>
                ) : (
                  <a
                    class={`tile ${tile ? tile.state : "castle"} ${id === hero ? "here" : ""}`}
                    style={place}
                    href={to}
                    aria-label={(tile ?? castle).description}
                    aria-current={id === hero ? "true" : undefined}
                  >
                    {label}
                  </a>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

/** A tile's land, with a wavy edge where it meets the tiles to the left and below. */
function Ground({ id, at: { col, row } }: { id: TileId; at: TileLayout }) {
  const x = col * TILE;
  const y = row * TILE;
  const wave = (n: number) => 3.5 * Math.sin((n / 40) * 2 * Math.PI);
  const steps = Array.from({ length: 25 }, (_, i) => i * 5);
  const left = steps.map((d) => ({ x: x + (col > 0 ? wave(y + d) : 0), y: y + d }));
  const bottom = steps.map((d) => ({ x: x + d, y: y + TILE + (row < 2 ? wave(x + d) : 0) }));
  // Up under the tile above, whose wavy edge is drawn over this one.
  const top = row > 0 ? y - 6 : y;
  const line = [{ x: x + TILE + 6, y: top }, { x, y: top }, ...left, ...bottom, { x: x + TILE + 6, y: y + TILE }];
  const { ground, patch } = land(id);
  return (
    <g>
      <path d={`M${line.map((p) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join("L")}Z`} fill={ground} />
      <g fill={patch}>
        <ellipse cx={x + 62} cy={y + 60} rx="48" ry="16" />
        <ellipse cx={x + 26} cy={y + 100} rx="20" ry="9" />
      </g>
    </g>
  );
}

function TileArt({ tile, at }: { tile: RegionTile; at: TileLayout }) {
  const misty = tile.state === "soon" || tile.state === "unreached";
  const { x } = at.building;
  const flagSide = x > TILE / 2 ? 1 : -1;
  return (
    <g>
      {x - 45 > 10 && (
        <g transform="translate(13 48) scale(0.7)">
          <Scenery part={tile.id} index={0} />
        </g>
      )}
      {x + 45 < TILE - 10 && (
        <g transform="translate(107 46) scale(0.7)">
          <Scenery part={tile.id} index={1} />
        </g>
      )}
      <g transform={`${move(at.building)} scale(0.66)`}>
        <Building part={tile.id} index={LANDMARK[tile.id]} look={tile.state === "mastered" ? "lit" : misty ? "misty" : "plain"} />
      </g>
      {tile.state === "review" && (
        <g transform={`translate(${x + flagSide * 28} 15) scale(0.8)`}>
          <ReviewBadge />
        </g>
      )}
      {at.stops.map((p, i) => (
        <Stop key={i} at={p} state={tile.stops[i]!} />
      ))}
    </g>
  );
}

/** One unit. Each state has its own shape as well as its own color. */
function Stop({ at, state }: { at: Point; state: PlaceState }) {
  return (
    <g class={`stop ${state}`} transform={move(at)}>
      {state === "review" ? <path class="shape" d="M0-7.5L7.5 0L0 7.5L-7.5 0Z" /> : <circle class="shape" r={state === "unreached" ? 4 : STOP_RADIUS} />}
      {state === "mastered" && <path d="M-2.8 0L-0.8 2.4L3-2.4" />}
      {state === "open" && <circle r="2" class="dot" />}
      {state === "review" && <path d="M0-3.6V0.6M0 3.2V3.3" />}
    </g>
  );
}
