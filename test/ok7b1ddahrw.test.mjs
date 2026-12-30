import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';

test('ok7b1ddahrw greets a name', () => {
  const result = spawnSync(process.execPath, ['bin/greet.mjs', 'ok7b1ddahrw', 'Ada'], { encoding: 'utf8' });
  assert.equal(result.status, 0);
  assert.equal(result.stdout, 'Good ok7b1ddahrw, Ada!\n');
});
