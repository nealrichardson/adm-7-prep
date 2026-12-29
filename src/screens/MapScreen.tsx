import { useEffect, useState } from "preact/hooks";
import { CastleCloseUp, RegionCloseUp } from "../components/CloseUp";
import { CASTLE_LAND } from "../components/castleArt";
import { Hero, LAND } from "../components/mapArt";
import { News } from "../components/News";
import { WorldMap } from "../components/WorldMap";
import { PARTS, type Unit } from "../content/units";
import { buildMap } from "../engine/map";
import { buildWorld, CASTLE_NAME, neighbors, ROUTE, viewPanel, type MapView, type TileId } from "../engine/worldMap";
import { href } from "../router";
import type { State } from "../storage/schema";
import "../styles/map.css";

/** The map view on screen now, so the next one knows whether it's zooming in or out, and where. */
let showing: MapView | null = null;

/** Zooms are centered on the tile that's being left or opened. */
function zoomFrom(last: MapView | null, view: MapView): { class: string; origin?: string } {
  const tile = view === "world" ? last : last === "world" ? view : null;
  const at = ROUTE.find((r) => r.id === tile);
  return at ? { class: view === "world" ? "zoom-out" : "zoom-in", origin: `${at.col * 50}% ${at.row * 50}%` } : { class: "" };
}

/**
 * The map: a region or the castle close up, or the whole world. On the home
 * screen (`home`) it's wherever the hero is, with links to everything else below.
 */
export function MapScreen({ state, units, view, home }: { state: State; units: Unit[]; view: MapView; home: boolean }) {
  const [zoom] = useState(() => zoomFrom(showing, view));
  useEffect(() => {
    showing = view;
    return () => {
      if (showing === view) showing = null;
    };
  }, []);

  const world = buildWorld(state, units);
  const { bubble, back } = viewPanel(state, units, view);
  const region = buildMap(state, units).regions.find((r) => r.part === view);
  const { before, after } = view === "world" ? { before: null, after: null } : neighbors(world, view);
  const [name, about] =
    view === "world"
      ? ["World map", "Tap a place to look closer"]
      : view === "castle"
        ? [CASTLE_NAME, "Home of the mock exam"]
        : [region!.name, `Part ${view}: ${PARTS[view]}`];
  // The bubble's title is the page's title. Without a bubble, it's the name of the place.
  const Name = bubble ? "h2" : "h1";

  return (
    <main class="screen map-screen">
      <div class={`world ${view === "world" ? "whole" : "close"} ${bubble && back ? "both" : ""}`}>
        <div class="map-strip">
          <div>
            <Name>
              {name}
              {region?.mastered && (
                <>
                  {" "}
                  <span aria-hidden="true">★</span>
                  <span class="sr-only">(all mastered)</span>
                </>
              )}
            </Name>
            <p>{about}</p>
          </div>
          {view !== "world" && (
            <a class="btn" href={href("map")}>
              <svg viewBox="0 0 18 18" width="18" height="18" aria-hidden="true">
                <path d="M1 1h4v4H1zM7 1h4v4H7zM13 1h4v4h-4zM1 7h4v4H1zM7 7h4v4H7zM13 7h4v4h-4zM1 13h4v4H1zM7 13h4v4H7zM13 13h4v4h-4z" fill="currentColor" />
              </svg>
              Whole map
            </a>
          )}
        </div>

        {/* Before the map, so the button comes early for a keyboard. */}
        <section class="bubble" aria-label={bubble ? undefined : "The way back"}>
          {bubble && (
            <>
              <Face land={view as TileId} />
              <div class="bubble-text">
                <p class="eyebrow">{bubble.eyebrow}</p>
                <h1>{bubble.title}</h1>
                <p class="muted">{bubble.detail}</p>
              </div>
              <a class="btn primary" href={bubble.button.to}>
                {bubble.button.label}
              </a>
            </>
          )}
          {back && (
            <a class={bubble ? "bubble-back" : "btn primary"} href={back.to!}>
              {back.name}
            </a>
          )}
        </section>

        <div class="map-canvas">
          <div class={zoom.class} style={{ transformOrigin: zoom.origin }}>
            {view === "world" ? (
              <WorldMap world={world} />
            ) : view === "castle" ? (
              <CastleCloseUp castle={world.castle} before={before} />
            ) : (
              <RegionCloseUp region={region!} before={before} after={after} />
            )}
          </div>
        </div>
      </div>

      {home && <Below state={state} units={units} atCastle={view === "castle"} exam={world.castle.status} />}
    </main>
  );
}

function Face({ land }: { land: TileId }) {
  const { ground } = land === "castle" ? CASTLE_LAND : LAND[land];
  return (
    <svg class="bubble-face" viewBox="-17 -36 34 34" aria-hidden="true" focusable="false" style={{ background: ground }}>
      <Hero />
    </svg>
  );
}

function Below({ state, units, atCastle, exam }: { state: State; units: Unit[]; atCastle: boolean; exam: string }) {
  const finishedAny = units.some((u) => ["mastered", "review"].includes(state.units[u.id]?.status ?? ""));
  return (
    <>
      <News state={state} />
      <nav class="below-map" aria-label="More to do">
        <a class="card" href={href("units")}>
          <strong>📚 All units</strong>
          <span class="muted">Every lesson, quiz and check</span>
        </a>
        {!atCastle && (
          <a class="card" href={href("exam")}>
            <strong>🏰 {CASTLE_NAME}: practice exam</strong>
            <span class="muted">{exam === "Mock exam" ? "Try the whole test, any time" : exam}</span>
          </a>
        )}
        {finishedAny && (
          <a class="card" href={href("review")}>
            <strong>🔀 Mixed review</strong>
            <span class="muted">10 questions from units you've finished</span>
          </a>
        )}
      </nav>
    </>
  );
}
