import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';

test('dp54669bcgt greets a name', () => {
  const result = spawnSync(process.execPath, ['bin/greet.mjs', 'dp54669bcgt', 'Ada'], { encoding: 'utf8' });
  assert.equal(result.status, 0);
  assert.equal(result.stdout, 'Good dp54669bcgt, Ada!\n');
});
