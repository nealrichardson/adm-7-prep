import { Md } from "../components/Md";
import { FIGURE_EXAMPLES } from "../visuals/examples";
import { fig } from "../visuals/figure";

/** Every kind of figure on one page, for checking how they look (#/figures). */
export function Figures() {
  return (
    <main class="screen">
      <h1>Figures</h1>
      {Object.entries(FIGURE_EXAMPLES).map(([name, spec]) => (
        <section class="card">
          <div class="eyebrow">{name}</div>
          <Md text={fig(spec)} />
        </section>
      ))}
    </main>
  );
}
