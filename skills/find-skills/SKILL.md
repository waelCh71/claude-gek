---
name: find-skills
description: Search the open agent skills directory (skills.sh) for an existing skill when the user explicitly asks to find, search for, or discover a skill or plugin (e.g. "find a skill for X", "is there a skill that does X"). Search and recommend only — never install.
---

# Find Skills

> Local modification of `vercel-labs/skills` `skills/find-skills/SKILL.md` (v1.9.0), made in the user's Claude config workspace: install step removed, trigger narrowed to explicit requests, CLI pinned to the reviewed version, telemetry off (`DISABLE_TELEMETRY=1` in settings). See `warnings/security/find-skills.md`.

This skill helps you discover skills from the open agent skills ecosystem. It never installs anything: every candidate goes through the user's review process first.

## When to Use This Skill

Use it only when the user explicitly asks to find, search for or discover a skill/plugin ("find a skill for X", "is there a skill for X", "search skills.sh for X"). Do **not** use it for ordinary "how do I do X" or "can you do X" questions — answer those directly.

## The Skills CLI

Use the version that was reviewed:

- `npx skills@1.9.0 find [query] [--owner <owner>]` — search by keyword, optionally scoped to a GitHub owner

**Browse skills at:** https://skills.sh/

Never run `npx skills add`, `npx skills update`, or any other command that installs or changes skills.

## How to Find Skills

### Step 1: Understand What They Need

Identify the domain (e.g. React, testing, design, deployment) and the specific task.

### Step 2: Check the Leaderboard First

Check the [skills.sh leaderboard](https://skills.sh/) for well-known skills in the domain. It ranks skills by total installs.

### Step 3: Search

If the leaderboard doesn't cover the need:

```bash
npx skills@1.9.0 find [query] [--owner <owner>]
```

Examples: `npx skills@1.9.0 find react performance`, `npx skills@1.9.0 find pr review`, `npx skills@1.9.0 find changelog`.

### Step 4: Verify Quality Before Recommending

Do not recommend a skill based on search results alone. Check:

1. **Install count** — prefer 1K+; be cautious under 100.
2. **Source reputation** — official sources (`vercel-labs`, `anthropics`, `microsoft`) over unknown authors.
3. **GitHub stars** — treat repos with <100 stars with skepticism.

Popularity is a filter, not a security review.

### Step 5: Present Candidates

For each candidate give: name and what it does, install count and source, the GitHub repository URL, and the skills.sh link.

### Step 6: Hand Off to the Review Process

Do **not** install. Tell the user that, if they want a candidate, they should send its repository URL into their Claude config workspace review process (clone into `repos/`, review, warnings entry if needed, install via the workspace after approval).

## Common Skill Categories

| Category        | Example Queries                          |
| --------------- | ---------------------------------------- |
| Web Development | react, nextjs, typescript, css, tailwind |
| Testing         | testing, jest, playwright, e2e           |
| DevOps          | deploy, docker, kubernetes, ci-cd        |
| Documentation   | docs, readme, changelog, api-docs        |
| Code Quality    | review, lint, refactor, best-practices   |
| Design          | ui, ux, design-system, accessibility     |
| Productivity    | workflow, automation, git                |

## Tips for Effective Searches

1. Use specific keywords: "react testing" beats "testing".
2. Try alternative terms: "deploy" → "deployment", "ci-cd".
3. Check popular sources such as `vercel-labs/agent-skills` or `ComposioHQ/awesome-claude-skills`.

## When No Skills Are Found

Say that nothing relevant was found and offer to help with the task directly. If it is something the user does often, mention they could create their own skill (e.g. with the skill-creator skill) — and add it through the workspace.
