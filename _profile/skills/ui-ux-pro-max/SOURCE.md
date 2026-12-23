# Installation provenance

- Prepared: 2026-11-20 (Asia/Seoul).
- Source: [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/tree/2de1134dc4d1cfe112934611ae5803ae17a1bd7e/.claude/skills/ui-ux-pro-max).
- Pinned commit: `2de1134dc4d1cfe112934611ae5803ae17a1bd7e`.
- License: MIT; upstream license retained in LICENSE.
- Downloaded with the official Codex skill-installer helper to an isolated staging folder at the pinned commit. No npm CLI, hooks, or sibling skills were installed.
- Preserved upstream search scripts, CSV data, and the two on-demand reference files. Removed upstream test fixtures from the installed payload; executable modules remain unchanged.
- Replaced the broad Claude-oriented SKILL entrypoint with a compact Codex catalog entrypoint. It uses the existing global skill root, absolute script invocation, targeted lookup, real-language font checks, and scoped optional file output.
- Added Codex agents/openai.yaml with implicit invocation enabled. Existing frontend owners retain implementation and audit duties.
- Search engine modules use the Python standard library and local data. Optional persistence/preview output is governed by the user's requested deliverable. HTML previews can load Google Fonts when opened.
- Review updates against local integration; do not overwrite with the upstream installer automatically.
