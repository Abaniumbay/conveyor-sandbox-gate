import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';

test('cicards greets a name', () => {
  const result = spawnSync(process.execPath, ['bin/greet.mjs', 'cicards', 'Ada'], { encoding: 'utf8' });
  assert.equal(result.status, 0);
  assert.equal(result.stdout, 'Good cicards, Ada!\n');
});
