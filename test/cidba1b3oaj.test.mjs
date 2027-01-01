import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';

test('cidba1b3oaj greets a name', () => {
  const result = spawnSync(process.execPath, ['bin/greet.mjs', 'cidba1b3oaj', 'Ada'], { encoding: 'utf8' });
  assert.equal(result.status, 0);
  assert.equal(result.stdout, 'Good cidba1b3oaj, Ada!\n');
});
