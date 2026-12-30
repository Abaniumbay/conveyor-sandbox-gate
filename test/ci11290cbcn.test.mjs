import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';

test('ci11290cbcn greets a name', () => {
  const result = spawnSync(process.execPath, ['bin/greet.mjs', 'ci11290cbcn', 'Ada'], { encoding: 'utf8' });
  assert.equal(result.status, 0);
  assert.equal(result.stdout, 'Good ci11290cbcn, Ada!\n');
});
