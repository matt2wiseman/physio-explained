/** Variant "aortic-dissection": the shared artery wall split (dissection.js) with labels for the aorta (elastic middle layer, true and false channel). */
import base from "./dissection.js";
export default { "aortic-dissection": { ...base.dissection, labels: {
  healthy: [["Smooth inner lining", "lining", "bl", 0, 0.9], ["Elastic middle layer", "med", "tr", 0, 0.9], ["Tough outer coat", "adv", "tl", 0.2, 0.9]],
  "wall-tear": [["Tear in the lining", "tear", "tl", 0.10], ["Blood enters the wall", "hem0", "br", 0.40]],
  "wall-haematoma": [["False channel in the wall", "hem", "br", 0.12], ["True channel squeezed", "true", "tr", 0.42]]
} } };
