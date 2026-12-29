import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';

test('ci2a2551wxv greets a name', () => {
  const result = spawnSync(process.execPath, ['bin/greet.mjs', 'ci2a2551wxv', 'Ada'], { encoding: 'utf8' });
  assert.equal(result.status, 0);
  assert.equal(result.stdout, 'Good ci2a2551wxv, Ada!\n');
});
