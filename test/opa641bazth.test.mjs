import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';

test('opa641bazth greets a name', () => {
  const result = spawnSync(process.execPath, ['bin/greet.mjs', 'opa641bazth', 'Ada'], { encoding: 'utf8' });
  assert.equal(result.status, 0);
  assert.equal(result.stdout, 'Good opa641bazth, Ada!\n');
});
