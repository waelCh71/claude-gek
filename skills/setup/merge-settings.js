// Merges gek-settings.json into the user's settings.json. Dry run unless --apply.
// Adds missing keys and array items; never overwrites a value the user already set differently.
const fs = require('fs');
const os = require('os');
const path = require('path');

function merge(target, source, at = '', report = { added: [], conflicts: [] }) {
  for (const [key, value] of Object.entries(source)) {
    const where = at ? `${at}.${key}` : key;
    if (!(key in target)) {
      target[key] = value;
      report.added.push(where);
    } else if (Array.isArray(value) && Array.isArray(target[key])) {
      for (const item of value) {
        if (!target[key].includes(item)) { target[key].push(item); report.added.push(`${where}: ${item}`); }
      }
    } else if (value && typeof value === 'object' && target[key] && typeof target[key] === 'object') {
      merge(target[key], value, where, report);
    } else if (JSON.stringify(target[key]) !== JSON.stringify(value)) {
      report.conflicts.push(`${where}: yours=${JSON.stringify(target[key])}, gek=${JSON.stringify(value)} (kept yours)`);
    }
  }
  return report;
}

if (require.main === module) {
  const apply = process.argv.includes('--apply');
  const dir = process.env.CLAUDE_CONFIG_DIR || path.join(os.homedir(), '.claude');
  const file = path.join(dir, 'settings.json');
  const exists = fs.existsSync(file);
  const settings = exists ? JSON.parse(fs.readFileSync(file, 'utf8')) : {};
  const wanted = JSON.parse(fs.readFileSync(path.join(__dirname, 'gek-settings.json'), 'utf8'));
  const { added, conflicts } = merge(settings, wanted);
  console.log(`settings file: ${file}${exists ? '' : ' (new)'}`);
  console.log(added.length ? `to add:\n  ${added.join('\n  ')}` : 'to add: nothing, already set');
  if (conflicts.length) console.log(`left as they are:\n  ${conflicts.join('\n  ')}`);
  if (!apply || !added.length) { if (!apply) console.log('dry run: nothing written (pass --apply to write)'); process.exit(0); }
  if (exists) {
    const backup = `${file}.gek-backup-${new Date().toISOString().replace(/[:.]/g, '-')}`;
    fs.copyFileSync(file, backup);
    console.log(`backup: ${backup}`);
  } else {
    fs.mkdirSync(dir, { recursive: true });
  }
  fs.writeFileSync(file, JSON.stringify(settings, null, 2) + '\n');
  console.log('written. Restart Claude Code for env changes to take effect.');
}

module.exports = { merge };
