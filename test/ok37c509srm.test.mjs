import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';

test('ok37c509srm greets a name', () => {
  const result = spawnSync(process.execPath, ['bin/greet.mjs', 'ok37c509srm', 'Ada'], { encoding: 'utf8' });
  assert.equal(result.status, 0);
  assert.equal(result.stdout, 'Good ok37c509srm, Ada!\n');
});
