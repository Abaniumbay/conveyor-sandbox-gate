import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';

test('ci00f5fd54t greets a name', () => {
  const result = spawnSync(process.execPath, ['bin/greet.mjs', 'ci00f5fd54t', 'Ada'], { encoding: 'utf8' });
  assert.equal(result.status, 0);
  assert.equal(result.stdout, 'Good ci00f5fd54t, Ada!\n');
});
