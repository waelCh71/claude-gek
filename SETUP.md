# gek setup

What a plugin cannot do on its own, and how to do it. Run the commands in a normal terminal (on Windows: a normal PowerShell window, not the terminal inside the Claude desktop app, whose installs other programs cannot see).

## 1. Requirements

- **Claude Code 2.1.324 or later** (one-command install and commit-pinned plugin sources).
- **Node.js 20 or later.** gek's hooks run with `node`. Without it, the `.env` guard cannot run and is set to fail closed, so Claude Code blocks file reads, edits, searches and shell commands until Node.js is installed.

## 2. Install

```bash
claude plugin install gek --marketplace waelCh71/claude-gek
```

This adds the gek marketplace, installs gek, and installs its companion plugins: ponytail, caveman, diagram-design and egm (pinned to reviewed commits in the gek marketplace), and context7 and claude-code-setup (from Anthropic's official marketplace). Inside a session, the same is `/plugin marketplace add waelCh71/claude-gek` and then `/plugin install gek@gek`.

## 3. Settings: run `/gek:setup`

A plugin cannot set environment variables, permission rules or another plugin's options. `/gek:setup` shows what it would add to `~/.claude/settings.json`, asks first, backs the file up, and adds only what is missing. Restart Claude Code afterwards.

| Setting | Value | Why |
|---|---|---|
| `env.CLAUDE_CODE_EXPERIMENTAL_CODE_MODE` | `1` | Turns on Claude Code's experimental code mode. |
| `env.CAVEMAN_DEFAULT_MODE` | `manual` | caveman stays off until a rule or the user turns it on (see the response-style rule). |
| `env.DISABLE_TELEMETRY` | `1` | Turns off Claude Code's usage telemetry. |
| `env.NO_UPDATE_NOTIFIER` | `1` | Stops playwright-cli's daily npm update check (and other update-notifier checks). |
| `env.IMPECCABLE_NO_TELEMETRY` | `1` | Turns off the Impeccable skill's telemetry. |
| `env.GRAPHIFY_QUERY_LOG_DISABLE` | `1` | graphify does not log your queries. |
| `env.GRAPHIFY_BACKEND` | `none` | Headless `graphify extract` never sends documents to an outside LLM API, even when a provider key is set. |
| `permissions.deny` | six `.env` rules | A second layer behind the gek `.env` guard hook. |
| `pluginConfigs."ponytail@gek".options.ledger` | `false` | ponytail does not keep its savings ledger file. |

## 4. Tools

Skills that call a command-line tool need it installed and pinned. Install only the ones you use. `/gek:setup` lists what is missing.

| Tool | Needed by | Windows (PowerShell) | Linux / macOS |
|---|---|---|---|
| uv | graphify, skill-inspector | `winget install --id astral-sh.uv --exact --source winget` | `curl -LsSf https://astral.sh/uv/install.sh \| sh` |
| graphify CLI 0.9.113 | `/gek:graphify` | `uv tool install "graphifyy[video]==0.9.113"` | same |
| anydoc 0.2.5 | `/gek:convert-documents-to-markdown` | `npm install -g "@firecrawl/anydoc@0.2.5"` | same |
| playwright-cli 0.1.25 | `/gek:playwright-cli` | `npm install -g "@playwright/cli@0.1.25"` | same |
| SkillSpector (commit f9bb13d) | `/gek:skill-inspector` | `uv tool install --python 3.13 "git+https://github.com/NVIDIA/SkillSpector@f9bb13dd1667eb4e7ac97b8ebace3160041ed571"` | same |
| rtk 1.2.1 (OSS build), optional | the rtk hook (shorter shell output) | see below | see below |

After `uv tool install`, run `uv tool update-shell` once if `graphify` is not found in a new terminal. The graphify skill stops and asks you to install the CLI rather than installing an unpinned version itself. Slidev needs nothing global: each deck is its own Node project.

On Windows, keep uv out of `AppData` before installing (once per device, then open a new terminal):

```powershell
[Environment]::SetEnvironmentVariable('UV_PYTHON_INSTALL_DIR', "$env:USERPROFILE\.local\share\uv\python", 'User')
[Environment]::SetEnvironmentVariable('UV_TOOL_DIR', "$env:USERPROFILE\.local\share\uv\tools", 'User')
[Environment]::SetEnvironmentVariable('UV_CACHE_DIR', "$env:USERPROFILE\.cache\uv", 'User')
```

### rtk (optional)

gek runs `rtk hook claude` before shell commands when `rtk` is on your PATH, and does nothing when it is not. Use the Apache-2.0 OSS build and check its checksum. Do not run `rtk init -g`: it edits your Claude settings directly, and gek already provides the hook.

Windows:

```powershell
$base = "https://github.com/rtk-ai/rtk/releases/download/v1.2.1"
Invoke-WebRequest "$base/rtk-oss-x86_64-pc-windows-msvc.zip" -OutFile rtk-oss.zip -UseBasicParsing
(Get-FileHash rtk-oss.zip -Algorithm SHA256).Hash.ToLower()   # must be 43124168ec0733b50f7e9e1f1b994ced9b0693b9e92281428f64990c308bf1c8
Expand-Archive rtk-oss.zip -DestinationPath rtk-oss; Copy-Item rtk-oss\rtk.exe "$env:USERPROFILE\.local\bin\rtk.exe"
```

Linux (x86_64; for ARM or macOS pick the matching `rtk-oss-*` file from the same release):

```bash
base=https://github.com/rtk-ai/rtk/releases/download/v1.2.1
curl -LO "$base/rtk-oss-x86_64-unknown-linux-musl.tar.gz" -LO "$base/checksums.txt"
sha256sum --ignore-missing -c checksums.txt     # must print: OK
tar -xzf rtk-oss-x86_64-unknown-linux-musl.tar.gz
install -m 755 rtk ~/.local/bin/rtk             # adjust if the archive puts rtk in a subfolder
rtk --version
```

## 5. Optional: doc-coauthoring

The `doc-coauthoring` skill is not in gek: its upstream (anthropics/skills) has no license file, so it cannot be redistributed. It is available in Anthropic's `example-skills` plugin, which also brings 11 other skills: `/plugin marketplace add anthropics/skills`, then `/plugin install example-skills@anthropic-agent-skills`.

## Known limits

- **`.env` guard false positives.** Any shell command that names a `.env…` file is blocked, including harmless ones such as `echo .env >> .gitignore`. Edit `.gitignore` with the editor tools instead, or make that change yourself.
- **The guard cannot see everything.** A script that opens `.env` by itself, or a broad `grep -r` that happens to read it, is not caught. The rule in `rules.md` covers those.
- **Rules cost context.** `rules.md` (about 9,000 characters, roughly 2,300 tokens) is added to every session, and again after each compaction.
- **task-observer updates.** Approved skill updates stay staged in `~/.task-observer/skill-updates/`; they are never applied to the installed plugin copy, which gek updates overwrite.
- **Impeccable `hooks on`** looks for the skill under `~/.claude/skills/`; with gek the skill lives in the plugin folder, so that optional command may not find it.
- **graphify on Linux and macOS** uses upstream's bash instructions unmodified; gek has not been tested on those systems yet.
