import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';

test('dp54669bfey greets a name', () => {
  const result = spawnSync(process.execPath, ['bin/greet.mjs', 'dp54669bfey', 'Ada'], { encoding: 'utf8' });
  assert.equal(result.status, 0);
  assert.equal(result.stdout, 'Good dp54669bfey, Ada!\n');
});
