import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';

test('opcb3001noz greets a name', () => {
  const result = spawnSync(process.execPath, ['bin/greet.mjs', 'opcb3001noz', 'Ada'], { encoding: 'utf8' });
  assert.equal(result.status, 0);
  assert.equal(result.stdout, 'Good opcb3001noz, Ada!\n');
});
