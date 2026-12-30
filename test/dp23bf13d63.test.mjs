import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';

test('dp23bf13d63 greets a name', () => {
  const result = spawnSync(process.execPath, ['bin/greet.mjs', 'dp23bf13d63', 'Ada'], { encoding: 'utf8' });
  assert.equal(result.status, 0);
  assert.equal(result.stdout, 'Good dp23bf13d63, Ada!\n');
});
