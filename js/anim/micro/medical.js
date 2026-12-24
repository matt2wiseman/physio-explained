/**
 * Shared flat fallback for the medical tissues, which are drawn in 3-D only (gl/tissue/*.js). Shown when WebGL 2 is missing.
 * The captions under the stage still carry the teaching, so this is a plain labelled card, never an error.
 */
import { el, field, label, col, stageLabel } from "./index.js";
export default {
  render(g, { stage }) {
    field(g, { tint: "stage-accent", tintAmount: 0.05 });
    el("rect", { x: 150, y: 150, width: 500, height: 150, rx: 16, fill: col("stage-bg", 0.6), stroke: col("stage-ink", 0.2) }, g);
    label(g, 400, 214, stageLabel(stage), { anchor: "middle", size: 22, weight: 700 });
    label(g, 400, 248, "The 3-D view needs WebGL 2. Follow the captions below.", { anchor: "middle", size: 14, color: col("stage-ink-2") });
  }
};
