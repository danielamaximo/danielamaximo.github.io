# OpenCode integration (project-local)

This folder makes the existing AG Kit content in `.agents/` discoverable by OpenCode.

- `agents/` -> symlink to `../.agents/agent` (Markdown agent definitions)
- `skills/` -> symlink to `../.agents/skills` (skill folders with `SKILL.md`)

The source of truth remains `.agents/`. Edit skills/agents there, not here.

Project config lives in `opencode.jsonc` (schema-validated). Global CLI settings remain in your user config (`~/.config/opencode/cli.json`), per OpenCode docs.
