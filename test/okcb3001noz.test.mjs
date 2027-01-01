import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';

test('okcb3001noz greets a name', () => {
  const result = spawnSync(process.execPath, ['bin/greet.mjs', 'okcb3001noz', 'Ada'], { encoding: 'utf8' });
  assert.equal(result.status, 0);
  assert.equal(result.stdout, 'Good okcb3001noz, Ada!\n');
});
