import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';

test('dpc8bb85kkx greets a name', () => {
  const result = spawnSync(process.execPath, ['bin/greet.mjs', 'dpc8bb85kkx', 'Ada'], { encoding: 'utf8' });
  assert.equal(result.status, 0);
  assert.equal(result.stdout, 'Good dpc8bb85kkx, Ada!\n');
});
