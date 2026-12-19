# Third-party notices

gek redistributes the skills and the agent below. Each one keeps its upstream license; the license file sits in the skill's folder (for the agent, in `licenses/`). "Local change" means gek's copy differs from upstream, usually only in the `description` line, so the skill runs when asked instead of on its own.

| Item | Upstream | Version | License | Local change |
|---|---|---|---|---|
| architecture-decision-records | affaan-m/ECC `skills/architecture-decision-records` | commit bf100d5 | MIT | Description narrowed to an explicit request |
| codebase-onboarding | affaan-m/ECC `skills/codebase-onboarding` | commit bf100d5 | MIT | Description narrowed to an explicit request |
| convert-documents-to-markdown | firecrawl/anydoc skill | v0.2.5 | MIT | Uses the installed pinned `anydoc` CLI (no `npx`); hosted OCR only with the user's OK |
| find-skills | vercel-labs/skills `find-skills` | v1.9.0 | MIT | Search and recommend only; install step removed |
| graphify | Graphify-Labs/graphify `graphify/skill.md` and `skill-windows.md` | v0.9.113 | Apache-2.0 (see `NOTICE`) | Both bodies unmodified; a short `SKILL.md` picks one by OS and stops if the CLI is missing |
| grill-me | mattpocock/skills `productivity/grill-me` | commit 5da0a43 | MIT | Calls `gek:grilling` instead of `grilling` |
| grilling | mattpocock/skills `productivity/grilling` | commit 5da0a43 | MIT | Description narrowed to an explicit request |
| hallmark | nutlope/hallmark | v2.0.0 (04977e1) | MIT | Description narrowed to websites and web pages |
| humanizer | blader/humanizer | v4.0.0 (a32f244) | MIT | Description narrowed to an explicit request |
| impeccable | pbakaus/impeccable `plugin/` skill folder | v4.11.1 (2fc5e14) | Apache-2.0 (see `NOTICE.md`) | Skill only (no plugin hooks or agent); description narrowed |
| playwright-cli | microsoft/playwright-cli | v0.1.25 | Apache-2.0 | `allowed-tools` line removed (no auto-approved commands) |
| prototype | mattpocock/skills `engineering/prototype` | commit 4cf254e | MIT | Description narrowed to an explicit request |
| rederive | EricJujianZou/rederive | commit f8f4629 | MIT | Description narrowed to an explicit request |
| skill-inspector | NVIDIA/SkillSpector `skills/skill-inspector` | commit f9bb13d | Apache-2.0 | URL targets are cloned into a named folder instead of a temp folder |
| slidev | slidevjs/slidev `skills/slidev` | v53.1.0 | MIT | None |
| task-observer | rebelytics/one-skill-to-rule-them-all `skills/task-observer` | v3.14.0 (407f624) | MIT | None |
| tdd | mattpocock/skills `engineering/tdd` | commit 4cf254e | MIT | Codex metadata file not copied |
| writing-for-agents | mattpocock/skills `productivity/writing-for-agents` | commit 4cf254e | MIT | Description narrowed to an explicit request |
| silent-failure-hunter (agent) | affaan-m/ECC `agents/silent-failure-hunter.md` | commit bf100d5 | MIT (`licenses/silent-failure-hunter-LICENSE`) | Unused Bash tool removed; description narrowed |

The companion plugins (ponytail, caveman, diagram-design, egm, context7, claude-code-setup) are not copied into gek. Claude Code downloads them from their own repositories at the commits pinned in the marketplace file, under their own licenses.
