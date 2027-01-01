import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';

test('ci172cc5zy5 greets a name', () => {
  const result = spawnSync(process.execPath, ['bin/greet.mjs', 'ci172cc5zy5', 'Ada'], { encoding: 'utf8' });
  assert.equal(result.status, 0);
  assert.equal(result.stdout, 'Good ci172cc5zy5, Ada!\n');
});
