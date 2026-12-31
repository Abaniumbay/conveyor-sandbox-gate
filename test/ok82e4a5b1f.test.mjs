import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';

test('ok82e4a5b1f greets a name', () => {
  const result = spawnSync(process.execPath, ['bin/greet.mjs', 'ok82e4a5b1f', 'Ada'], { encoding: 'utf8' });
  assert.equal(result.status, 0);
  assert.equal(result.stdout, 'Good ok82e4a5b1f, Ada!\n');
});
