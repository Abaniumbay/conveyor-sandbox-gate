import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';

test('op11290cbcn greets a name', () => {
  const result = spawnSync(process.execPath, ['bin/greet.mjs', 'op11290cbcn', 'Ada'], { encoding: 'utf8' });
  assert.equal(result.status, 0);
  assert.equal(result.stdout, 'Good op11290cbcn, Ada!\n');
});
