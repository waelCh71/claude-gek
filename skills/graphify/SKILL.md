---
name: graphify
description: "Use for any question about a codebase, its architecture, file relationships, or project content — especially when graphify-out/ exists, where the question should be treated as a graphify query first. Turns any input (code, docs, papers, images, videos) into a persistent knowledge graph with god nodes, community detection, and query/path/explain tools."
---

# graphify (gek: one skill, two platform bodies)

Before doing anything else, read the full body for the operating system this session runs on, then follow it as this skill's instructions:

- **Windows:** `${CLAUDE_PLUGIN_ROOT}/skills/graphify/windows.md` (PowerShell commands).
- **Linux or macOS:** `${CLAUDE_PLUGIN_ROOT}/skills/graphify/posix.md` (bash commands).

Pick by operating system, not by shell: on Windows, use `windows.md` even when the Bash tool runs Git Bash.

In that body, "this SKILL.md" means this folder, `${CLAUDE_PLUGIN_ROOT}/skills/graphify/`, and the `references/` files it names are in `${CLAUDE_PLUGIN_ROOT}/skills/graphify/references/`. The body calls the command `/graphify`; in gek it is `/gek:graphify`.

The `graphify` CLI must already be installed, pinned to 0.9.113 (see the gek `SETUP.md`). If `graphify` is not found, stop and tell the user to install it from a normal terminal; do not let the body install an unpinned version.
