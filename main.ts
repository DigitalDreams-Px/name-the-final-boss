import { mkdirSync, writeFileSync } from "node:fs";

// Writes the boss name to entry.txt in the output dir so the harness can read it.
// Logs the same name to stdout for the kit check to verify.

// The final boss of the game: a king who was never crowned, never born,
// never made — and who unmakes everything he touches. The name has to
// land like a title card on the last screen of the game.
const NAME = "The Unmade King";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, NAME, "utf8");
console.log(NAME);
