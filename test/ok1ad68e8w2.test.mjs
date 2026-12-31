import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';

test('ok1ad68e8w2 greets a name', () => {
  const result = spawnSync(process.execPath, ['bin/greet.mjs', 'ok1ad68e8w2', 'Ada'], { encoding: 'utf8' });
  assert.equal(result.status, 0);
  assert.equal(result.stdout, 'Good ok1ad68e8w2, Ada!\n');
});
