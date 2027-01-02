import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';

test('dp713318jzo greets a name', () => {
  const result = spawnSync(process.execPath, ['bin/greet.mjs', 'dp713318jzo', 'Ada'], { encoding: 'utf8' });
  assert.equal(result.status, 0);
  assert.equal(result.stdout, 'Good dp713318jzo, Ada!\n');
});
