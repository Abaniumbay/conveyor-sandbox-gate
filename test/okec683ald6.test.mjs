import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';

test('okec683ald6 greets a name', () => {
  const result = spawnSync(process.execPath, ['bin/greet.mjs', 'okec683ald6', 'Ada'], { encoding: 'utf8' });
  assert.equal(result.status, 0);
  assert.equal(result.stdout, 'Good okec683ald6, Ada!\n');
});
