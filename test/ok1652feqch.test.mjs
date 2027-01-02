import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';

test('ok1652feqch greets a name', () => {
  const result = spawnSync(process.execPath, ['bin/greet.mjs', 'ok1652feqch', 'Ada'], { encoding: 'utf8' });
  assert.equal(result.status, 0);
  assert.equal(result.stdout, 'Good ok1652feqch, Ada!\n');
});
