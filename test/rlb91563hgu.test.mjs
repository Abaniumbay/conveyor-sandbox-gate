import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';

test('rlb91563hgu greets a name', () => {
  const result = spawnSync(process.execPath, ['bin/greet.mjs', 'rlb91563hgu', 'Ada'], { encoding: 'utf8' });
  assert.equal(result.status, 0);
  assert.equal(result.stdout, 'Good rlb91563hgu, Ada!\n');
});
