// One Pan, One Perfect Omelette — make.fun entry.
// Writes one complete omelette recipe as plain text to $OUTPUT_DIR/entry.txt
// (default /output/entry.txt). The gate requires UTF-8 text of 1 to 1000
// characters, not only white space. The text is fixed and deterministic:
// every run writes the same bytes. Node 22, stdlib only.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE: string = [
  "THE GOLDEN OMELETTE \u2014 Gruy\u00e8re & chives (serves 1, 6 min)",
  "",
  "3 large eggs, 1 tbsp cold water, 1/4 tsp salt, pinch white pepper, 1 tbsp butter, 2 tbsp Gruy\u00e8re, 1 tbsp chives, 1 tsp cr\u00e8me fra\u00eeche.",
  "",
  "1. Whisk eggs, water, salt, pepper 30 sec until streak-free \u2014 water steams them fluffy.",
  "2. Melt butter in a 20 cm non-stick pan over medium heat, 1 min, until foaming and nutty.",
  "3. Pour in eggs; stir 20 sec until soft curds form and the top stays glossy.",
  "4. Low heat; scatter Gruy\u00e8re and chives over one half, cook 30 sec until just set and trembling.",
  "5. Fold bare half over, roll onto a plate seam down, dot with cr\u00e8me fra\u00eeche, serve at once.",
  "",
  "VARIATIONS: Smoky Spanish \u2014 Manchego for Gruy\u00e8re, 1 tbsp diced chorizo, pinch smoked paprika. Garden Green \u2014 2 tbsp wilted spinach + 1 tbsp goat cheese, lemon zest.",
  "",
  "TIPS: Room-temperature eggs cook evenly; cold eggs seize rubbery. Pull off heat while the top glistens \u2014 carryover heat finishes it. Salt before whisking: dissolved salt keeps the curd tender.",
].join("\n");

const outDir: string = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath: string = join(outDir, "entry.txt");
writeFileSync(outPath, RECIPE, "utf8");

// Re-read and verify the gate before exiting: 1-1000 characters, not blank,
// and every required part of the recipe is present: exact amounts, five
// numbered steps with times and heat, two variations, three tips.
const back: string = readFileSync(outPath, "utf8");
if (back !== RECIPE) throw new Error("entry.txt differs from the recipe text");
if (back.length < 1 || back.length > 1000) {
  throw new Error(`entry.txt is ${back.length} characters, outside the 1-1000 gate`);
}
if (back.trim().length === 0) throw new Error("entry.txt is only white space");
const required: string[] = [
  "3 large eggs", // exact amounts for eggs, fillings and extras
  "1. Whisk", "2. Melt", "3. Pour", "4. Low heat", "5. Fold", // steps + times + heat
  "VARIATIONS: Smoky Spanish", "Garden Green", // two variations
  "TIPS:", "Room-temperature eggs", "Pull off heat", "Salt before whisking", // three tips
];
for (const part of required) {
  if (!back.includes(part)) throw new Error(`entry.txt is missing required part: ${part}`);
}
console.log(`wrote ${outPath}: ${back.length} characters, ${Buffer.byteLength(back, "utf8")} bytes`);
