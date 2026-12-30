import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';

test('op6126828du greets a name', () => {
  const result = spawnSync(process.execPath, ['bin/greet.mjs', 'op6126828du', 'Ada'], { encoding: 'utf8' });
  assert.equal(result.status, 0);
  assert.equal(result.stdout, 'Good op6126828du, Ada!\n');
});
