import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';

const greet = (...args) => spawnSync(process.execPath, ['bin/greet.mjs', ...args], { encoding: 'utf8' });

test('hello greets a name', () => {
  const result = greet('hello', 'Ada');
  assert.equal(result.status, 0);
  assert.equal(result.stdout, 'Hello, Ada!\n');
});

test('an unknown command prints the usage and exits 2', () => {
  const result = greet('nope');
  assert.equal(result.status, 2);
  assert.match(result.stderr, /Usage: greet <command> \[name\]/);
});
