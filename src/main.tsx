import { render } from "preact";
import { useEffect, useRef, useState } from "preact/hooks";
import "katex/dist/katex.min.css";
import "./styles/app.css";
import { useAppState, update } from "./storage/store";
import type { State } from "./storage/schema";
import { useRoute } from "./router";
import { visibleUnits, findUnit } from "./app";
import { ensureUnits } from "./engine/progress";
import { focusTitle } from "./components/focus";
import { Header } from "./components/Header";
import { Home } from "./screens/Home";
import { UnitPage } from "./screens/UnitPage";
import { Lesson } from "./screens/Lesson";
import { Practice } from "./screens/Practice";
import { UnitCheck } from "./screens/UnitCheck";
import { Review } from "./screens/Review";
import { Badges } from "./screens/Badges";
import { Region } from "./screens/Region";
import { Units } from "./screens/Units";
import { Exam } from "./screens/Exam";
import { Settings } from "./screens/Settings";
import { ContentReview } from "./screens/ContentReview";
import { Figures } from "./screens/Figures";
import { BADGES } from "./content/badges";
import { availableUnits } from "./content/units";
import { awardBadges, unawardedBadges } from "./engine/badges";
import { localDay } from "./engine/dates";
import { pageTitle } from "./engine/pageTitle";
import { regionPart } from "./engine/worldMap";
import { settleStreak } from "./engine/streak";
import type { StandardCode } from "./engine/types";

function App() {
  const state = useAppState();
  const route = useRoute();
  const [checkStart, setCheckStart] = useState<State | null>(null);
  const units = visibleUnits(state);
  const unitKey = units.map((u) => u.id).join(",");

  useEffect(() => {
    update((s) => ensureUnits(s, units.map((u) => u.id)));
  }, [unitKey]);

  const today = localDay();
  useEffect(() => {
    update((s) => settleStreak(s, today));
  }, [today]);

  // The one place badges are awarded: whatever changed, see if it earned any.
  useEffect(() => {
    if (unawardedBadges(state, BADGES).length > 0) update((s) => awardBadges(s, BADGES, localDay()));
  }, [state]);

  // The map itself is on the home screen, so a map link without a region goes there.
  const region = route.path[0] === "map" ? regionPart(units, route.path[1]) : null;
  const path = route.path[0] !== "map" ? route.path : region ? ["map", region] : [];
  const [section, id, sub, arg] = path;
  useEffect(() => {
    document.title = pageTitle(path, findUnit(units, Number(id))?.title);
  }, [route, unitKey]);

  // On a new screen, start keyboard and screen reader users at its title, unless a question already took focus.
  const lastRoute = useRef(route);
  useEffect(() => {
    if (route !== lastRoute.current && !document.activeElement?.closest("main")) focusTitle();
    lastRoute.current = route;
  }, [route]);

  let screen;
  if (section === "unit" && id) {
    const unit = findUnit(units, Number(id));
    if (!unit) screen = <NotFound />;
    else if (sub === "lesson") screen = <Lesson key={`${unit.id}-${arg ?? 1}`} state={state} unit={unit} cardNum={Number(arg ?? 1)} />;
    else if (sub === "practice") {
      const focus = (route.query.get("focus") ?? "").split(",").filter((s) => unit.standards.includes(s as StandardCode)) as StandardCode[];
      screen = <Practice key={`${unit.id}-${focus.join()}`} state={state} unit={unit} focus={focus} />;
    } else if (sub === "check") screen = <UnitCheck key={`check-${unit.id}`} state={state} unit={unit} units={units} setCheckStart={setCheckStart} />;
    else screen = <UnitPage state={state} unit={unit} units={units} />;
  } else if (section === "review") {
    screen = <Review key={id ?? "mixed"} state={state} units={units} justFinished={id ? Number(id) : null} />;
  } else if (section === "exam") {
    screen = <Exam state={state} units={units} page={id} num={Number(sub)} />;
  } else if (section === "content-review") {
    screen = <ContentReview units={availableUnits(true)} unitId={id ? Number(id) : undefined} />;
  } else if (section === "figures") {
    screen = <Figures />;
  } else if (region) {
    screen = <Region key={region} state={state} units={units} part={region} />;
  } else if (section === "units") {
    screen = <Units state={state} units={units} />;
  } else if (section === "badges") {
    screen = <Badges state={state} units={units} />;
  } else if (section === "settings") {
    screen = <Settings state={state} units={units} />;
  } else if (!section) {
    screen = <Home state={state} units={units} />;
  } else {
    screen = <NotFound />;
  }

  return (
    <>
      <Header state={state} checkStart={checkStart} />
      {screen}
    </>
  );
}

function NotFound() {
  return (
    <main class="screen">
      <h1>Page not found</h1>
      <a class="btn" href="#/">
        Home
      </a>
    </main>
  );
}

render(<App />, document.getElementById("app")!);
