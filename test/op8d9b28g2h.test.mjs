import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';

test('op8d9b28g2h greets a name', () => {
  const result = spawnSync(process.execPath, ['bin/greet.mjs', 'op8d9b28g2h', 'Ada'], { encoding: 'utf8' });
  assert.equal(result.status, 0);
  assert.equal(result.stdout, 'Good op8d9b28g2h, Ada!\n');
});
