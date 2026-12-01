import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { strict as assert } from 'node:assert';
import { describe, it } from 'node:test';

const cwd = process.cwd();
const entry = `${cwd}/output/entry.txt`;

function runMain() {
  const r = spawnSync(process.execPath, ['main.ts'], {
    cwd,
    encoding: 'utf8',
  });
  if (r.error) throw r.error;
  if (r.status !== 0) {
    throw new Error(`main.ts exited ${r.status}: ${r.stderr || r.stdout}`);
  }
  return r;
}

describe('Useless Invention Pitch Tank main.ts', () => {
  it('writes a valid single-line pitch to /output/entry.txt', () => {
    runMain();
    const raw = readFileSync(entry, 'utf8');
    const pitch = raw.trim();
    assert.ok(pitch.length > 0, 'pitch must not be empty');
    assert.ok(pitch.length <= 200, `pitch must be <= 200 chars (got ${pitch.length})`);
    assert.doesNotMatch(pitch, /\n/, 'pitch must be a single line');
    assert.doesNotMatch(pitch, /^\s*$/, 'pitch must not be only whitespace');
  });
});
