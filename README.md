# gek — Grounded Engineer Kit

A Claude Code plugin for software engineers starting a new project: reviewed skills, a review agent, working rules, a `.env` guard, and a pinned set of companion plugins, installed with one command.

```bash
claude plugin install gek --marketplace <owner>/<repo>
```

Inside a session, the same is `/plugin install gek --marketplace <owner>/<repo>`. Then run `/gek:setup` for the settings a plugin cannot ship. Requirements, tools and known limits are in [SETUP.md](SETUP.md).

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
