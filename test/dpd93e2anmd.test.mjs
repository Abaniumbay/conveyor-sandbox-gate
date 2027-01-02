import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';

test('dpd93e2anmd greets a name', () => {
  const result = spawnSync(process.execPath, ['bin/greet.mjs', 'dpd93e2anmd', 'Ada'], { encoding: 'utf8' });
  assert.equal(result.status, 0);
  assert.equal(result.stdout, 'Good dpd93e2anmd, Ada!\n');
});
