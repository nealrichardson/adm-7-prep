import type { PartId } from "../content/units";
import { REGION_NAMES } from "./map";
import { CASTLE_NAME } from "./worldMap";

const SECTIONS: Record<string, string> = {
  units: "All units",
  badges: "Badges",
  settings: "Settings",
  "content-review": "Content review",
  figures: "Figures",
};

function name([section, id, sub, arg]: string[], unitTitle: string | undefined): string | null {
  switch (section) {
    case undefined:
      return null;
    case "unit":
      if (unitTitle === undefined) return "Page not found";
      if (sub === "lesson") return `Lesson ${arg ?? 1}, Unit ${id}`;
      if (sub === "practice") return `Unit ${id} practice`;
      if (sub === "check") return `Unit ${id} check`;
      return `Unit ${id}: ${unitTitle}`;
    case "map":
      // main.tsx has worked out where the link leads.
      if (id === "world") return "World map";
      return id === "castle" ? CASTLE_NAME : `Part ${id}: ${REGION_NAMES[id as PartId]}`;
    case "review":
      return id ? `Review quiz: after Unit ${id}` : "Mixed review";
    case "exam":
      return id === "report" ? `Mock exam ${sub} results` : "Mock exam";
    default:
      return SECTIONS[section] ?? "Page not found";
  }
}

/** The browser tab's title for a route. `unitTitle` is undefined if the route's unit doesn't exist. */
export function pageTitle(path: string[], unitTitle?: string): string {
  const page = name(path, unitTitle);
  return page ? `${page} · Math 7 Prep` : "Math 7 Prep";
}
