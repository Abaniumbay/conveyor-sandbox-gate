import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';

test('ok6435bb633 greets a name', () => {
  const result = spawnSync(process.execPath, ['bin/greet.mjs', 'ok6435bb633', 'Ada'], { encoding: 'utf8' });
  assert.equal(result.status, 0);
  assert.equal(result.stdout, 'Good ok6435bb633, Ada!\n');
});
