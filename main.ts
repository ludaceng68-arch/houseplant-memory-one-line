// make.fun bounty: "The Houseplant's Long Memory"
// https://make.fun/bounty/u-namduong-dev1809-the-houseplant-s-long-memory-8627eb47
//
// The grader runs `node /bot/main.ts` (Node 22, no network, read-only /bot)
// and reads the entry from $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "No hurry with the water; I still remember the last drink, three Tuesdays ago, and I've kept one brown leaf aside to drop on your rug as a receipt.";

// Fail loudly instead of ever submitting an over-long entry: the limit is
// 180 characters on one line (this line is 146 characters).
if (LINE.length > 180 || LINE.trim().length === 0 || LINE.includes("\n")) {
  throw new Error(`entry must be one line of 1-180 characters, got ${LINE.length}`);
}

const outDir = (process.env.MAKEFUN_OUTPUT_DIR ?? "").trim() || "/output";
mkdirSync(outDir, { recursive: true });
// No trailing newline: the file must be exactly one line.
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, LINE, "utf8");

// Read back and verify byte-for-byte so a bad write fails here, not silently.
const written = readFileSync(entryPath, "utf8");
if (written !== LINE) {
  throw new Error(
    `entry.txt mismatch: wrote ${written.length} chars, expected ${LINE.length}`,
  );
}
console.log(LINE);
