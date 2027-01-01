import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';

test('rl6435bb633 greets a name', () => {
  const result = spawnSync(process.execPath, ['bin/greet.mjs', 'rl6435bb633', 'Ada'], { encoding: 'utf8' });
  assert.equal(result.status, 0);
  assert.equal(result.stdout, 'Good rl6435bb633, Ada!\n');
});
