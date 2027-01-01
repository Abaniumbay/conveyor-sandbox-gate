import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';

test('ci34d566hd7 greets a name', () => {
  const result = spawnSync(process.execPath, ['bin/greet.mjs', 'ci34d566hd7', 'Ada'], { encoding: 'utf8' });
  assert.equal(result.status, 0);
  assert.equal(result.stdout, 'Good ci34d566hd7, Ada!\n');
});
