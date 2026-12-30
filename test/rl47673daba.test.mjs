import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';

test('rl47673daba greets a name', () => {
  const result = spawnSync(process.execPath, ['bin/greet.mjs', 'rl47673daba', 'Ada'], { encoding: 'utf8' });
  assert.equal(result.status, 0);
  assert.equal(result.stdout, 'Good rl47673daba, Ada!\n');
});
