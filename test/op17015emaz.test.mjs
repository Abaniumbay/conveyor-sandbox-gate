import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';

test('op17015emaz greets a name', () => {
  const result = spawnSync(process.execPath, ['bin/greet.mjs', 'op17015emaz', 'Ada'], { encoding: 'utf8' });
  assert.equal(result.status, 0);
  assert.equal(result.stdout, 'Good op17015emaz, Ada!\n');
});
