// One Pound, One Perfect Banana Cake — make.fun entry.
// Writes one complete banana cake recipe (1-1000 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// The recipe: a true pound cake — 1 lb (454g) of each of the five pillars,
// amounts in pounds and grams, ordered steps with time and temperature,
// two variations (cocoa swap, walnuts) and three fail-proof tips (spotted
// bananas, no overmixing, low and slow) for a moist crumb and even rise.
const LINE =
  "One-Pound Banana Cake — 1 lb (454g) each of flour, butter, sugar, eggs and very ripe bananas. Cream the butter and sugar until pale, beat in the eggs one at a time, then fold in the mashed bananas and the flour with 2 tsp baking powder and a pinch of salt. Bake in a lined loaf tin at 170°C for 60 minutes, until a skewer comes out clean; cool 10 minutes in the tin. Variations: swap 50g flour for cocoa, or fold in a handful of walnuts. Tips: use black-spotted bananas, don't overmix once the flour goes in, and bake low and slow so the crumb stays moist.";

const text = LINE.trim();
if (text.length < 1 || text.length > 1000) {
  throw new Error(`entry must be 1-1000 chars, got ${text.length}`);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
console.log(`wrote ${text.length} chars to /output/entry.txt`);
