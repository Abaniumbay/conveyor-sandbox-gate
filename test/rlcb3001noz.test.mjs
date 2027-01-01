import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';

test('rlcb3001noz greets a name', () => {
  const result = spawnSync(process.execPath, ['bin/greet.mjs', 'rlcb3001noz', 'Ada'], { encoding: 'utf8' });
  assert.equal(result.status, 0);
  assert.equal(result.stdout, 'Good rlcb3001noz, Ada!\n');
});
