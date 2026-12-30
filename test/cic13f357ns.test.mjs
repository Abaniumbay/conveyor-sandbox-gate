import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';

test('cic13f357ns greets a name', () => {
  const result = spawnSync(process.execPath, ['bin/greet.mjs', 'cic13f357ns', 'Ada'], { encoding: 'utf8' });
  assert.equal(result.status, 0);
  assert.equal(result.stdout, 'Good cic13f357ns, Ada!\n');
});
