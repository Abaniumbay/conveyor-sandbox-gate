import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';

test('rl86652eqwp greets a name', () => {
  const result = spawnSync(process.execPath, ['bin/greet.mjs', 'rl86652eqwp', 'Ada'], { encoding: 'utf8' });
  assert.equal(result.status, 0);
  assert.equal(result.stdout, 'Good rl86652eqwp, Ada!\n');
});
