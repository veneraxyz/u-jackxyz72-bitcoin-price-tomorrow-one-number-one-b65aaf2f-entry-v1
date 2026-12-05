import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const PRICE = "$44,750";
const REASON =
  "A rejected $42,000 wick with RSI 14 oversold points to a relief bounce retracing about 78.6% of the $45,500-to-$42,000 selloff, just short of the Dec 4 close.";

const ENTRY = PRICE + "\n" + REASON + "\n";

function main(): void {
  const rawDir = process.env.MAKEFUN_OUTPUT_DIR;
  const outDir = rawDir ? resolve(rawDir) : "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, { encoding: "utf8" });
}

main();
