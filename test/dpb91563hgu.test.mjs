import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';

test('dpb91563hgu greets a name', () => {
  const result = spawnSync(process.execPath, ['bin/greet.mjs', 'dpb91563hgu', 'Ada'], { encoding: 'utf8' });
  assert.equal(result.status, 0);
  assert.equal(result.stdout, 'Good dpb91563hgu, Ada!\n');
});
