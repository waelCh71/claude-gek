# gek — Grounded Engineer Kit

A starter kit for software engineers who want to use Claude Code properly: the rules, skills, hooks and companion plugins that make Claude work well, and the tools they need, installed with one command. It works on any project, a new one or one that already exists and runs.

## What it's for

| When you need to | gek gives you |
|---|---|
| Understand a codebase you did not write, or bring Claude up to speed on it | `/gek:graphify` builds a knowledge graph of the code and docs that you can query. `/gek:codebase-onboarding` writes an onboarding guide and a starter `CLAUDE.md`. `/gek:rederive` teaches the design by having you re-derive it. `/gek:architecture-decision-records` reads existing ADRs to explain past decisions. |
| Read specs that live in office files | `/gek:convert-documents-to-markdown` turns Word, Excel, PowerPoint, OpenDocument, RTF, EPUB and CSV files into Markdown Claude can read. |
| Plan a feature or a change before building it | `/gek:grill-me` questions the plan until its gaps show. `/gek:prototype` answers a design question with throwaway code. `/gek:architecture-decision-records` records the decision. EGM reviews design documents with fresh reviewers, and diagram-design draws the architecture. |
| Change code without breaking what works | ponytail keeps each change as small as it can be. `/gek:tdd` works test-first. `gek:silent-failure-hunter` looks for swallowed errors and bad fallbacks. `/security-review` runs when a feature is finished. context7 fetches current library docs. The advisor rule makes Claude name the biggest risk first and say how sure it is. |
| Build and test web interfaces | `/gek:hallmark` designs new pages, `/gek:impeccable` critiques and polishes existing ones, and `/gek:playwright-cli` drives a browser to test them. |
| Keep secrets out of Claude's reach | A hook blocks any tool call that names a `.env*` file. `/gek:setup` adds matching deny rules and turns telemetry off. |
| Spend fewer tokens | The rtk hook shortens shell output when rtk is installed, and caveman keeps chat replies short. |
| Hand work over to someone else | Handoff files follow a fixed six-section format. `/gek:humanizer` cleans up prose other people will read, and `/gek:slidev` builds slide decks. |
| Improve your Claude setup over time | `/gek:task-observer` turns corrections into reviewed skill updates. `/gek:find-skills` searches for existing skills, and `/gek:skill-inspector` checks one before you install it. `/gek:writing-for-agents` helps write skills and `CLAUDE.md` files, and claude-code-setup recommends automations for a repo. |

## Install

You need Claude Code 2.1.324 or later and Node.js 20 or later ([why](SETUP.md#1-requirements)).

**1. Install the plugin.** In a terminal:

```bash
claude plugin install gek --marketplace waelCh71/claude-gek
```

Or from inside a Claude Code session:

```
/plugin install gek --marketplace waelCh71/claude-gek
```

This also installs the companion plugins: ponytail, caveman, diagram-design, egm, context7 and claude-code-setup.

**2. Restart Claude Code, then run the setup once:**

```
/gek:setup
```

A plugin cannot change your settings by itself, so `/gek:setup` does it one step at a time:

- Shows each setting it would add to `~/.claude/settings.json` (telemetry off, caveman off until you ask for it, the `.env` deny rules and a few more) and says what it does.
- Writes nothing until you say yes, and backs up the file first.
- Adds only what is missing. Settings you already have stay as they are.
- Lists the command-line tools some skills need (uv, graphify, anydoc and others) with the install command for your system. You run those commands yourself.

**3. Restart Claude Code once more** so the new settings take effect.

Every setting, tool and known limit is listed in [SETUP.md](SETUP.md).

## What you get

**Rules** ([rules.md](rules.md)), added to every session by a SessionStart hook:

- never touch `.env*` files;
- advisor mode ("Zoro"): the biggest risk first, confidence marks, disagreement stated plainly;
- `/security-review` runs automatically when a feature is finished;
- Hallmark for new websites, with Impeccable proposed for existing interfaces;
- EGM, grilling and Humanizer are proposed when they fit, never started unasked;
- the task-observer protocol for improving skills from real sessions;
- a fixed six-section handoff file format;
- response style: ponytail for code, caveman for chat prose.

**Hooks**

| Hook | Does |
|---|---|
| SessionStart | Adds `rules.md` to Claude's context. |
| `.env` guard (before Read, Edit, Write, Grep, Glob, Bash, PowerShell) | Blocks any call that names a file starting with `.env`. |
| rtk (before Bash) | Shortens shell output with `rtk` when it is installed; otherwise does nothing. |

**Skills** (run as `/gek:<name>`)

| Skill | Use |
|---|---|
| architecture-decision-records | Record decisions as numbered ADRs. |
| codebase-onboarding | Onboarding guide and starter `CLAUDE.md` for an unfamiliar codebase. |
| convert-documents-to-markdown | Word, PowerPoint, Excel, OpenDocument, RTF, EPUB, CSV → Markdown. |
| find-skills | Search the open skills directory (recommends, never installs). |
| graphify | Knowledge graph of a codebase or document set, with query, path and explain. |
| grill-me, grilling | Stress-test a plan with relentless questions. |
| hallmark | Design new websites and landing pages. |
| humanizer | Remove AI-sounding patterns from prose. |
| impeccable | Critique, audit and polish an existing interface or design system. |
| playwright-cli | Drive a browser and test web pages. |
| prototype | Throwaway prototype to answer a design question. |
| rederive | Learn a codebase by re-deriving its design decisions. |
| setup | Apply gek's settings to `settings.json` (asks first). |
| skill-inspector | Review a skill before installing it (NVIDIA SkillSpector). |
| slidev | Developer slide decks. |
| task-observer | Turn session corrections into small, evidenced skill updates. |
| tdd | Test-driven development. |
| writing-for-agents | Write skills and agent instruction files. |

**Agent:** `gek:silent-failure-hunter` reviews code for swallowed errors and bad fallbacks, on request.

**Companion plugins**, installed as dependencies: ponytail, caveman, diagram-design, egm, context7, claude-code-setup.

Third-party sources, versions, licenses and gek's local changes: [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## Platforms

Windows, Linux and macOS. The hooks are Node.js scripts. The graphify skill carries upstream's PowerShell and bash instructions and picks one by OS. gek has been tested on Windows only so far.

## Checks

```bash
node hooks/env-guard.test.js
node skills/setup/merge-settings.test.js
claude plugin validate .
```
