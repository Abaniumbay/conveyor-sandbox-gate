import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';

test('ci88ae439f4 greets a name', () => {
  const result = spawnSync(process.execPath, ['bin/greet.mjs', 'ci88ae439f4', 'Ada'], { encoding: 'utf8' });
  assert.equal(result.status, 0);
  assert.equal(result.stdout, 'Good ci88ae439f4, Ada!\n');
});
