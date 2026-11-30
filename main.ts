// Defend Your Weirdest Food Combo in One Line.
// Entry program for make.fun bounty
// u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870.
// It validates the one-line defense against the bounty gate, then writes
// it to $MAKEFUN_OUTPUT_DIR/entry.txt (defaults to ./output).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Crushed dry Indomie, seasoning dust and all, is not a snack gone wrong — it's a crunchy, salty, MSG-laced childhood that cooks itself in your mouth, no pot required.";

// Gate (RULES.txt): /output/entry.txt must be UTF-8 text of 1 to 199
// characters, not only white space, and a single line.
function checkGate(text: string): void {
  if (text.length < 1 || text.length > 199) {
    throw new Error(
      `gate failed: entry is ${text.length} characters, must be 1-199`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("gate failed: entry is only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("gate failed: entry must be a single line");
  }
}

checkGate(ENTRY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
// Read the file back and confirm it round-trips byte for byte, so a
// truncated or re-encoded write can never slip past the gate check.
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY) {
  throw new Error("round-trip failed: entry.txt does not match the entry");
}
checkGate(written);
console.log(`wrote ${ENTRY.length} characters to ${outPath}`);
