import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';

test('cia641bazth greets a name', () => {
  const result = spawnSync(process.execPath, ['bin/greet.mjs', 'cia641bazth', 'Ada'], { encoding: 'utf8' });
  assert.equal(result.status, 0);
  assert.equal(result.stdout, 'Good cia641bazth, Ada!\n');
});
