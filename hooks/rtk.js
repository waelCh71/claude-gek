// Runs `rtk hook claude` when rtk is installed; does nothing when it is not (rtk is optional).
const { spawnSync } = require('child_process');
const input = require('fs').readFileSync(0);
const r = spawnSync('rtk', ['hook', 'claude'], { input, stdio: ['pipe', 'inherit', 'inherit'] });
if (r.error) process.exit(r.error.code === 'ENOENT' ? 0 : 1);
process.exit(r.status ?? 1);
