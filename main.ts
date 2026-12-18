import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const coatSecret = "Sweetie, I hid $20 in your coat.";
const motherCover = "If your mother asks, it was always there";
const frailLiarPunch = "and I'm just a frail old liar.";

function composeLine(parts: string[]): string {
  return parts.join(" ");
}

const entryLine = composeLine([coatSecret, motherCover, frailLiarPunch]);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${entryLine}\n`, "utf8");
