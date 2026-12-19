---
name: setup
description: Apply the gek settings a plugin cannot ship (code mode, telemetry-off variables, caveman manual mode, ponytail ledger off, .env deny rules) to the user's settings.json. Use ONLY when the user invokes /gek:setup.
disable-model-invocation: true
---

# gek setup

A plugin cannot set environment variables, permissions or other plugins' options, so gek ships them as `${CLAUDE_PLUGIN_ROOT}/skills/setup/gek-settings.json` and merges them here. The merge adds missing keys and list items only; a value the user already set differently is kept and reported.

1. Dry run, and show the user its whole output:

   ```
   node "${CLAUDE_PLUGIN_ROOT}/skills/setup/merge-settings.js"
   ```

2. Explain each line under "to add" in one short line (see the table in the gek `SETUP.md`: `${CLAUDE_PLUGIN_ROOT}/SETUP.md`), then ask: "Write these to your settings.json? A backup is made first." Wait for a clear yes. A "left as they are" line is the user's own value: mention it, never change it.

3. On yes only:

   ```
   node "${CLAUDE_PLUGIN_ROOT}/skills/setup/merge-settings.js" --apply
   ```

   Report the backup path it printed, and tell the user to restart Claude Code so the environment variables take effect.

4. Then list the command-line tools from `SETUP.md` ("Tools") that are missing on this machine (check each with `--version`), with the install line for this OS. Never install them yourself: the user runs those commands in a normal terminal.
