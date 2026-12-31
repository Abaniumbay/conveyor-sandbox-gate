import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';

test('dp8859e6j8h greets a name', () => {
  const result = spawnSync(process.execPath, ['bin/greet.mjs', 'dp8859e6j8h', 'Ada'], { encoding: 'utf8' });
  assert.equal(result.status, 0);
  assert.equal(result.stdout, 'Good dp8859e6j8h, Ada!\n');
});
