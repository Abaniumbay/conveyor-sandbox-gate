import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';

test('ci86652eqwp greets a name', () => {
  const result = spawnSync(process.execPath, ['bin/greet.mjs', 'ci86652eqwp', 'Ada'], { encoding: 'utf8' });
  assert.equal(result.status, 0);
  assert.equal(result.stdout, 'Good ci86652eqwp, Ada!\n');
});
