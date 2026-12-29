import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';

test('ci532716u08 greets a name', () => {
  const result = spawnSync(process.execPath, ['bin/greet.mjs', 'ci532716u08', 'Ada'], { encoding: 'utf8' });
  assert.equal(result.status, 0);
  assert.equal(result.stdout, 'Good ci532716u08, Ada!\n');
});
