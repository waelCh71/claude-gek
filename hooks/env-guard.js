// Blocks tool calls that touch a file whose name starts with .env (replaces settings.json permissions.deny).
const ENV_NAME = /(^|[\s"'`=:;|&<>(\/\\])\.env[\w.\-]*/;

function touchesEnv(toolName, input = {}) {
  if (['Bash', 'PowerShell'].includes(toolName)) return ENV_NAME.test(input.command || '');
  const fields = [input.file_path, input.notebook_path, input.path, input.pattern, input.glob];
  return fields.some((v) => typeof v === 'string' && ENV_NAME.test(v));
}

if (require.main === module) {
  let data;
  try {
    data = JSON.parse(require('fs').readFileSync(0, 'utf8'));
  } catch {
    process.exit(0); // not a tool call we can read: let Claude Code's own checks decide
  }
  if (touchesEnv(data.tool_name, data.tool_input)) {
    process.stdout.write(JSON.stringify({
      hookSpecificOutput: {
        hookEventName: 'PreToolUse',
        permissionDecision: 'deny',
        permissionDecisionReason: 'gek: files whose name starts with .env are off limits. Ask the user to paste the needed values instead.',
      },
    }));
  }
}

module.exports = { touchesEnv };
