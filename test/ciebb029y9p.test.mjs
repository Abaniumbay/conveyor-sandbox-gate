import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';

test('ciebb029y9p greets a name', () => {
  const result = spawnSync(process.execPath, ['bin/greet.mjs', 'ciebb029y9p', 'Ada'], { encoding: 'utf8' });
  assert.equal(result.status, 0);
  assert.equal(result.stdout, 'Good ciebb029y9p, Ada!\n');
});
