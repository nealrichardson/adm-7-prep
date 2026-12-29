/** A link to a screen, such as href("unit", 4, "check"). Pure, so the engine can use it too. */
export function href(...parts: (string | number)[]): string {
  return "#/" + parts.map((p) => encodeURIComponent(String(p))).join("/");
}
