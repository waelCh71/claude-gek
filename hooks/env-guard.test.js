// Run: node hooks/env-guard.test.js
const assert = require('assert');
const { touchesEnv } = require('./env-guard');

const blocked = [
  ['Read', { file_path: '/app/.env' }],
  ['Read', { file_path: 'C:\\app\\.env.local' }],
  ['Edit', { file_path: '.env.production' }],
  ['Grep', { pattern: 'KEY', path: 'config/.envrc' }],
  ['Grep', { pattern: 'KEY', glob: '**/.env*' }],
  ['Glob', { pattern: '**/.env.example' }],
  ['Bash', { command: 'cat .env' }],
  ['Bash', { command: 'source ./.env && run' }],
  ['Bash', { command: 'grep KEY "app/.env.local"' }],
  ['PowerShell', { command: 'Get-Content .\\.env' }],
];
const allowed = [
  ['Read', { file_path: '/app/src/env.ts' }],
  ['Read', { file_path: '/app/dotenv.md' }],
  ['Bash', { command: 'node -e "console.log(process.env.HOME)"' }],
  ['Bash', { command: 'pip install python-dotenv' }],
  ['Glob', { pattern: '**/*.ts' }],
  ['WebFetch', { url: 'https://example.com' }],
];
for (const [t, i] of blocked) assert.ok(touchesEnv(t, i), `should block ${t} ${JSON.stringify(i)}`);
for (const [t, i] of allowed) assert.ok(!touchesEnv(t, i), `should allow ${t} ${JSON.stringify(i)}`);
console.log(`env-guard: ${blocked.length + allowed.length} checks passed`);
