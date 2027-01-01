import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';

test('ci54669bgha greets a name', () => {
  const result = spawnSync(process.execPath, ['bin/greet.mjs', 'ci54669bgha', 'Ada'], { encoding: 'utf8' });
  assert.equal(result.status, 0);
  assert.equal(result.stdout, 'Good ci54669bgha, Ada!\n');
});
