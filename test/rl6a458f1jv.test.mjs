import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';

test('rl6a458f1jv greets a name', () => {
  const result = spawnSync(process.execPath, ['bin/greet.mjs', 'rl6a458f1jv', 'Ada'], { encoding: 'utf8' });
  assert.equal(result.status, 0);
  assert.equal(result.stdout, 'Good rl6a458f1jv, Ada!\n');
});
