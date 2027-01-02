import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';

test('opd7342a7r7 greets a name', () => {
  const result = spawnSync(process.execPath, ['bin/greet.mjs', 'opd7342a7r7', 'Ada'], { encoding: 'utf8' });
  assert.equal(result.status, 0);
  assert.equal(result.stdout, 'Good opd7342a7r7, Ada!\n');
});
