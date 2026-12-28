import { render } from "preact";
import { useEffect } from "preact/hooks";
import "katex/dist/katex.min.css";
import "./styles/app.css";
import { useAppState, update } from "./storage/store";
import { useRoute } from "./router";
import { visibleUnits, findUnit } from "./app";
import { ensureUnits } from "./engine/progress";
import { Header } from "./components/Header";
import { Home } from "./screens/Home";
import { UnitPage } from "./screens/UnitPage";
import { Lesson } from "./screens/Lesson";
import { Practice } from "./screens/Practice";
import { UnitCheck } from "./screens/UnitCheck";
import { Review } from "./screens/Review";
import { Settings } from "./screens/Settings";
import { ContentReview } from "./screens/ContentReview";
import { Figures } from "./screens/Figures";
import { availableUnits } from "./content/units";
import type { StandardCode } from "./engine/types";

function App() {
  const state = useAppState();
  const route = useRoute();
  const units = visibleUnits(state);
  const unitKey = units.map((u) => u.id).join(",");

  useEffect(() => {
    update((s) => ensureUnits(s, units.map((u) => u.id)));
  }, [unitKey]);

  const [section, id, sub, arg] = route.path;
  let screen;
  if (section === "unit" && id) {
    const unit = findUnit(units, Number(id));
    if (!unit) screen = <NotFound />;
    else if (sub === "lesson") screen = <Lesson key={`${unit.id}-${arg ?? 1}`} state={state} unit={unit} cardNum={Number(arg ?? 1)} />;
    else if (sub === "practice") {
      const focus = (route.query.get("focus") ?? "").split(",").filter((s) => unit.standards.includes(s as StandardCode)) as StandardCode[];
      screen = <Practice key={`${unit.id}-${focus.join()}`} state={state} unit={unit} focus={focus} />;
    } else if (sub === "check") screen = <UnitCheck key={`check-${unit.id}`} state={state} unit={unit} units={units} />;
    else screen = <UnitPage state={state} unit={unit} units={units} />;
  } else if (section === "review") {
    screen = <Review key={id ?? "mixed"} state={state} units={units} justFinished={id ? Number(id) : null} />;
  } else if (section === "content-review") {
    screen = <ContentReview units={availableUnits(true)} unitId={id ? Number(id) : undefined} />;
  } else if (section === "figures") {
    screen = <Figures />;
  } else if (section === "settings") {
    screen = <Settings state={state} />;
  } else if (!section) {
    screen = <Home state={state} units={units} />;
  } else {
    screen = <NotFound />;
  }

  return (
    <>
      <Header state={state} />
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
