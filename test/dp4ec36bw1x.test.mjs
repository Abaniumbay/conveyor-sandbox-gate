import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';

test('dp4ec36bw1x greets a name', () => {
  const result = spawnSync(process.execPath, ['bin/greet.mjs', 'dp4ec36bw1x', 'Ada'], { encoding: 'utf8' });
  assert.equal(result.status, 0);
  assert.equal(result.stdout, 'Good dp4ec36bw1x, Ada!\n');
});
