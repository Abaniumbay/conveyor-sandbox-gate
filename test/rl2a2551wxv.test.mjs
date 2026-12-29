import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';

test('rl2a2551wxv greets a name', () => {
  const result = spawnSync(process.execPath, ['bin/greet.mjs', 'rl2a2551wxv', 'Ada'], { encoding: 'utf8' });
  assert.equal(result.status, 0);
  assert.equal(result.stdout, 'Good rl2a2551wxv, Ada!\n');
});
