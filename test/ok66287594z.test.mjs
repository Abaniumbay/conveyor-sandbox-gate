import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';

test('ok66287594z greets a name', () => {
  const result = spawnSync(process.execPath, ['bin/greet.mjs', 'ok66287594z', 'Ada'], { encoding: 'utf8' });
  assert.equal(result.status, 0);
  assert.equal(result.stdout, 'Good ok66287594z, Ada!\n');
});
