import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';

test('rl7b1ddahrw greets a name', () => {
  const result = spawnSync(process.execPath, ['bin/greet.mjs', 'rl7b1ddahrw', 'Ada'], { encoding: 'utf8' });
  assert.equal(result.status, 0);
  assert.equal(result.stdout, 'Good rl7b1ddahrw, Ada!\n');
});
