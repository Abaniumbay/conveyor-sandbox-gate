import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';

test('ok610dd0pnf greets a name', () => {
  const result = spawnSync(process.execPath, ['bin/greet.mjs', 'ok610dd0pnf', 'Ada'], { encoding: 'utf8' });
  assert.equal(result.status, 0);
  assert.equal(result.stdout, 'Good ok610dd0pnf, Ada!\n');
});
