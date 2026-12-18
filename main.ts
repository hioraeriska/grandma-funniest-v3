import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const greeting = "Sweetie, I hid $20 in your coat.";
const coverStory = "If your mother asks, it was always there";
const punchline = "and I'm just a frail old liar.";

const line = `${greeting} ${coverStory} ${punchline}`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${line}\n`, "utf8");
