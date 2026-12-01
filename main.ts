// Solana One-Liner Open — Variant C
// Angle: the fastest network in crypto sometimes pauses — then wakes up and
// clears the whole backlog at once, like a group chat answering everything.
// The program writes exactly one line of copy to entry.txt (no trailing newline).
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Solana moves money at group-chat speed — and like any group chat, it sometimes goes quiet, then answers everything at once.";

const length = [...LINE].length;
if (length < 1 || length > 160) {
  throw new Error(`entry must be 1-160 characters, got ${length}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
