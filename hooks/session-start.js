// Prints gek's rules; Claude Code adds SessionStart stdout to the context (cap: 10,000 characters).
const fs = require('fs');
const path = require('path');
process.stdout.write(fs.readFileSync(path.join(__dirname, '..', 'rules.md'), 'utf8'));
