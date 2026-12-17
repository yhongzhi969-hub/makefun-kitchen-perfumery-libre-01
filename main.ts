import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// An original, inspired-by kitchen perfume: lavender brightness over
// orange blossom and jasmine, resting on musk, vanilla and cedar.
// Every ingredient is weighed in grams for one small 30 g bottle.
const recipe = [
  "Lavender Freedom — a kitchen-table perfume (30 g bottle)",
  "An original blend inspired by lavender, orange blossom and musk;",
  "not a copy of any proprietary formula.",
  "",
  "You need a kitchen scale (0.1 g), a clean glass bottle, a small",
  "funnel, and these fragrance oils or absolutes, weighed in grams:",
  "Top:    lavender oil 2.4 g, mandarin oil 1.2 g,",
  "        blackcurrant bud absolute 0.3 g, petitgrain oil 0.6 g",
  "Heart:  lavender absolute 1.8 g, orange blossom absolute 1.5 g,",
  "        jasmine absolute 0.9 g",
  "Base:   white musk fragrance oil 2.1 g, vanilla absolute 1.2 g,",
  "        cedarwood oil 0.9 g, ambergris accord 0.6 g",
  "Carrier: perfumer's alcohol 16.5 g",
  "Total: 30.0 g",
  "",
  "1. Put the bottle on the scale and tare it. Add the base oils",
  "   first, then the heart, then the top, checking each weight.",
  "2. Pour in the perfumer's alcohol through the funnel, cap the",
  "   bottle, and roll it gently between your palms for 30 seconds.",
  "3. Macerate in a cool dark cupboard for 14 days, rolling the",
  "   bottle once a day; the lavender softens and the musk rounds",
  "   out after the first week.",
  "4. Rest 2 more days, then decant into a spray bottle if you like.",
  "",
  "Safety: patch-test one drop on the inner elbow and wait 24 hours",
  "before wearing; stop if it itches or reddens. Keep away from",
  "flames and eyes, and do not use on broken skin.",
  "",
  "Scent: bright lavender and mandarin first, a white-flower heart,",
  "then warm vanilla musk with dry cedar underneath.",
].join("\n");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe + "\n", "utf8");
