import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';

test('rl9b3e22ib8 greets a name', () => {
  const result = spawnSync(process.execPath, ['bin/greet.mjs', 'rl9b3e22ib8', 'Ada'], { encoding: 'utf8' });
  assert.equal(result.status, 0);
  assert.equal(result.stdout, 'Good rl9b3e22ib8, Ada!\n');
});
