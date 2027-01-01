import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';

test('rl69b84di5i greets a name', () => {
  const result = spawnSync(process.execPath, ['bin/greet.mjs', 'rl69b84di5i', 'Ada'], { encoding: 'utf8' });
  assert.equal(result.status, 0);
  assert.equal(result.stdout, 'Good rl69b84di5i, Ada!\n');
});
