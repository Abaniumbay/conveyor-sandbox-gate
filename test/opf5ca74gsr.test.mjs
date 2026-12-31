import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';

test('opf5ca74gsr greets a name', () => {
  const result = spawnSync(process.execPath, ['bin/greet.mjs', 'opf5ca74gsr', 'Ada'], { encoding: 'utf8' });
  assert.equal(result.status, 0);
  assert.equal(result.stdout, 'Good opf5ca74gsr, Ada!\n');
});
