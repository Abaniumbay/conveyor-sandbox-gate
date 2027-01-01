import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';

test('ok09ed80jf9 greets a name', () => {
  const result = spawnSync(process.execPath, ['bin/greet.mjs', 'ok09ed80jf9', 'Ada'], { encoding: 'utf8' });
  assert.equal(result.status, 0);
  assert.equal(result.stdout, 'Good ok09ed80jf9, Ada!\n');
});
