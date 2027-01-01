import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';

test('cicb3001noz greets a name', () => {
  const result = spawnSync(process.execPath, ['bin/greet.mjs', 'cicb3001noz', 'Ada'], { encoding: 'utf8' });
  assert.equal(result.status, 0);
  assert.equal(result.stdout, 'Good cicb3001noz, Ada!\n');
});
