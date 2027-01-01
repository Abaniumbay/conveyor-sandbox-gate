import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';

test('rl30b8f9p63 greets a name', () => {
  const result = spawnSync(process.execPath, ['bin/greet.mjs', 'rl30b8f9p63', 'Ada'], { encoding: 'utf8' });
  assert.equal(result.status, 0);
  assert.equal(result.stdout, 'Good rl30b8f9p63, Ada!\n');
});
