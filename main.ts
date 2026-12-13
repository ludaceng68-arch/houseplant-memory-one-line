// make.fun bounty: "The Houseplant's Long Memory"
// https://make.fun/bounty/u-namduong-dev1809-the-houseplant-s-long-memory-8627eb47
//
// The grader runs `node /bot/main.ts` (Node 22, no network, read-only /bot)
// and reads the entry from $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "No hurry with the water; I still remember the last drink, three Tuesdays ago, and I've kept one brown leaf aside to drop on your rug as a receipt.";

const MAX_CHARS = 180;

function assertValidEntry(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("entry must not be empty");
  }
  if (line.length > MAX_CHARS) {
    throw new Error(
      `entry must be at most ${MAX_CHARS} characters, got ${line.length}`,
    );
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }
}

function outputDir(): string {
  const fromEnv = (process.env.MAKEFUN_OUTPUT_DIR ?? "").trim();
  return fromEnv.length > 0 ? fromEnv : "/output";
}

function main(): void {
  assertValidEntry(LINE);

  const outDir = outputDir();
  mkdirSync(outDir, { recursive: true });

  // No trailing newline: the file must be exactly one line.
  const entryPath = join(outDir, "entry.txt");
  writeFileSync(entryPath, LINE, "utf8");

  // Read back and verify byte-for-byte so a bad write fails here, loudly,
  // instead of silently producing a wrong entry for the grader.
  const expected = Buffer.from(LINE, "utf8");
  const written = readFileSync(entryPath);
  if (!written.equals(expected)) {
    throw new Error(
      `entry.txt mismatch: wrote ${written.length} bytes, expected ${expected.length}`,
    );
  }

  console.log(LINE);
}

main();
