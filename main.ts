import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The battery's last text to its charger: one line, at most 200 characters.
// It has to read like a real text, land its joke in the final words, and
// carry a voice — needy, a little spiteful, done pretending.
const TEXT =
  "I waited all day on 1% for you, and you show up now acting like the hero. My last text: I didn't die — I just stopped pretending you saved me.";

function run(): void {
  const trimmed = TEXT.trim();
  if (trimmed.length < 1 || trimmed.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${trimmed.length}`);
  }
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), trimmed + "\n", "utf8");
  console.log(trimmed);
}

run();
