import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';

test('cib15064gsl greets a name', () => {
  const result = spawnSync(process.execPath, ['bin/greet.mjs', 'cib15064gsl', 'Ada'], { encoding: 'utf8' });
  assert.equal(result.status, 0);
  assert.equal(result.stdout, 'Good cib15064gsl, Ada!\n');
});
