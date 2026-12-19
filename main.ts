import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Honey, I labeled the leftovers with dates and threats. Your brother ate 2019. Pray for him, sweetie.";

if (line.length > 120) throw new Error("entry exceeds 120 characters");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
