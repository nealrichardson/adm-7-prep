import { allBadges } from "../engine/badges";
import { PARTS, UNIT_META } from "./units";

/** Every badge in the app, for all 30 units. */
export const BADGES = allBadges(UNIT_META, PARTS);
