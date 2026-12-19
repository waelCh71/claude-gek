// Run: node skills/setup/merge-settings.test.js
const assert = require('assert');
const { merge } = require('./merge-settings');

const mine = { model: 'x', env: { A: '1', B: 'mine' }, permissions: { deny: ['Read(**/.env)'], allow: ['Bash(ls)'] } };
const r = merge(mine, { env: { B: 'gek', C: '1' }, permissions: { deny: ['Read(**/.env)', 'Edit(**/.env)'] }, pluginConfigs: { p: { options: { ledger: false } } } });
assert.deepStrictEqual(mine.env, { A: '1', B: 'mine', C: '1' });
assert.deepStrictEqual(mine.permissions.deny, ['Read(**/.env)', 'Edit(**/.env)']);
assert.deepStrictEqual(mine.permissions.allow, ['Bash(ls)']);
assert.deepStrictEqual(mine.pluginConfigs, { p: { options: { ledger: false } } });
assert.strictEqual(mine.model, 'x');
assert.strictEqual(r.conflicts.length, 1);
assert.deepStrictEqual(merge(mine, { env: { C: '1' } }).added, []);
console.log('merge-settings: checks passed');
