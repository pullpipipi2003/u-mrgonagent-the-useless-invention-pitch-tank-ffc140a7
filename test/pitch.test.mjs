import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { strict as assert } from "node:assert/strict";
import { describe, it } from "node:test";

const cwd = process.cwd();
const entry = `${cwd}/output/entry.txt`;
const MAIN = `${cwd}/main.ts`;

/** The entry point of this competition: a Node 22 program that writes one line. */
assert.ok(MAIN, "main.ts must exist at the repository root (the entrypoint)");

function runMain() {
  const r = spawnSync(process.execPath, [MAIN], { cwd, encoding: "utf8" });
  if (r.error) throw r.error;
  if (r.status !== 0) {
    throw new Error(`main.ts exited ${r.status}: ${r.stderr || r.stdout}`);
  }
  return r;
}

function readPitch() {
  runMain();
  return readFileSync(entry, "utf8");
}

const TARGET =
  "The Reply Umbrella keeps your apology dry while you get soaked; I'm asking for funding before the rain learns to read.";

describe("Useless Invention Pitch Tank main.ts", () => {
  it("is a Node 22 entrypoint that exists and runs without network", () => {
    const r = runMain();
    assert.ok(!r.stderr.includes("fetch") && !r.stderr.includes("network"), "no network calls");
  });

  it("writes a valid single-line pitch to /output/entry.txt", () => {
    const raw = readPitch();
    const pitch = raw.trim();
    assert.ok(pitch.length > 0, "pitch must not be empty");
    assert.ok(pitch.length <= 200, `pitch must be <= 200 chars (got ${pitch.length})`);
    assert.doesNotMatch(pitch, /\n/, "pitch must be a single line");
    assert.doesNotMatch(pitch, /^\s*$/, "pitch must not be only whitespace");
  });

  it("now writes the improved Reply Umbrella pitch", () => {
    const pitch = readPitch().trim();
    assert.equal(
      pitch,
      TARGET,
      `pitch mismatch.\n\nexpected:\n${TARGET}\n\ngot:\n${pitch}`
    );
  });

  it("is deterministic across two runs", () => {
    runMain();
    const a = readFileSync(entry, "utf8");
    runMain();
    const b = readFileSync(entry, "utf8");
    assert.equal(a, b, "two runs must produce identical bytes");
  });
});
