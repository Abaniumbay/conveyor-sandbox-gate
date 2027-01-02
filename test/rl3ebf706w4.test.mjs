import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';

test('rl3ebf706w4 greets a name', () => {
  const result = spawnSync(process.execPath, ['bin/greet.mjs', 'rl3ebf706w4', 'Ada'], { encoding: 'utf8' });
  assert.equal(result.status, 0);
  assert.equal(result.stdout, 'Good rl3ebf706w4, Ada!\n');
});
