import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';

test('okb5ca7ae61 greets a name', () => {
  const result = spawnSync(process.execPath, ['bin/greet.mjs', 'okb5ca7ae61', 'Ada'], { encoding: 'utf8' });
  assert.equal(result.status, 0);
  assert.equal(result.stdout, 'Good okb5ca7ae61, Ada!\n');
});
