import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';

test('op00f5fd54t greets a name', () => {
  const result = spawnSync(process.execPath, ['bin/greet.mjs', 'op00f5fd54t', 'Ada'], { encoding: 'utf8' });
  assert.equal(result.status, 0);
  assert.equal(result.stdout, 'Good op00f5fd54t, Ada!\n');
});
