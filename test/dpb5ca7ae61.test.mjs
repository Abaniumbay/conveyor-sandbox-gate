import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';

test('dpb5ca7ae61 greets a name', () => {
  const result = spawnSync(process.execPath, ['bin/greet.mjs', 'dpb5ca7ae61', 'Ada'], { encoding: 'utf8' });
  assert.equal(result.status, 0);
  assert.equal(result.stdout, 'Good dpb5ca7ae61, Ada!\n');
});
