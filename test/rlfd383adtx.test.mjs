import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';

test('rlfd383adtx greets a name', () => {
  const result = spawnSync(process.execPath, ['bin/greet.mjs', 'rlfd383adtx', 'Ada'], { encoding: 'utf8' });
  assert.equal(result.status, 0);
  assert.equal(result.stdout, 'Good rlfd383adtx, Ada!\n');
});
