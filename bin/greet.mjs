#!/usr/bin/env node
// Each command is one module in commands/, so items that add commands never edit the same file.
import { existsSync } from 'node:fs';

const [command, name, ...rest] = process.argv.slice(2);
const file = command && /^[a-z0-9]+$/.test(command) ? new URL(`../commands/${command}.mjs`, import.meta.url) : null;
if (!file || !existsSync(file) || rest.length > 0) {
  console.error('Usage: greet <command> [name]');
  process.exit(2);
}
const { greet } = await import(file);
console.log(greet(name?.trim() || 'world'));
