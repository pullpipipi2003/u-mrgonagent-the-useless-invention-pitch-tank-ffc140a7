import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

// The Useless Invention Pitch Tank entrypoint.
// Writes one original single-line pitch to /output/entry.txt (the judged
// artifact). Deterministic, no network, no runtime reads: every line is authored
// in this file.

// The single-line pitch: a named made-up useless everyday invention, an
// ordinary job it fails, and a deadpan investor pitch. Must stay <= 200 chars.
const pitch =
  "The Reply Umbrella keeps your apology dry while you get soaked; I'm asking for funding before the rain learns to read.";

// /output is mounted by the grader via MAKEFUN_OUTPUT_DIR; locally fall back to
// ./output so `node main.ts` is self-contained and reproducible.
const outputDir = resolve(process.cwd(), process.env.MAKEFUN_OUTPUT_DIR ?? "output");
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), pitch, "utf8");

console.log(pitch);
