import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';

test('okd7342a7r7 greets a name', () => {
  const result = spawnSync(process.execPath, ['bin/greet.mjs', 'okd7342a7r7', 'Ada'], { encoding: 'utf8' });
  assert.equal(result.status, 0);
  assert.equal(result.stdout, 'Good okd7342a7r7, Ada!\n');
});
