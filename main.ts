// Make the Judge Laugh in One Line — entry program.
// Emits a single joke line, short enough for the 200-character gate, into entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "My phone's screen-time report just staged an intervention — it printed itself out, sat me down, and said, 'We need to talk about us.'";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length} characters to ${target}`);
