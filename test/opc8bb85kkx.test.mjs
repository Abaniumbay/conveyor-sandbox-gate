import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';

test('opc8bb85kkx greets a name', () => {
  const result = spawnSync(process.execPath, ['bin/greet.mjs', 'opc8bb85kkx', 'Ada'], { encoding: 'utf8' });
  assert.equal(result.status, 0);
  assert.equal(result.stdout, 'Good opc8bb85kkx, Ada!\n');
});
