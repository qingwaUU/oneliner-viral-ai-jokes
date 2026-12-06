import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

function main(): void {
  // One original line: the AI turns code reviewer and apologizes to its user.
  const joke =
    "I asked the AI to review my code and it apologized — to me — for what I had written.";
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), joke + "\n", "utf8");
}

main();
