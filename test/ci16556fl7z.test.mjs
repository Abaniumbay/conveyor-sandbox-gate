import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';

test('ci16556fl7z greets a name', () => {
  const result = spawnSync(process.execPath, ['bin/greet.mjs', 'ci16556fl7z', 'Ada'], { encoding: 'utf8' });
  assert.equal(result.status, 0);
  assert.equal(result.stdout, 'Good ci16556fl7z, Ada!\n');
});
