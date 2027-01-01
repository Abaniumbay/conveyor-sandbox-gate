import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';

test('rl54669bcgt greets a name', () => {
  const result = spawnSync(process.execPath, ['bin/greet.mjs', 'rl54669bcgt', 'Ada'], { encoding: 'utf8' });
  assert.equal(result.status, 0);
  assert.equal(result.stdout, 'Good rl54669bcgt, Ada!\n');
});
