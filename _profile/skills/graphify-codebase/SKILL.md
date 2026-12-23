---
name: graphify-codebase
description: Analyze large or unfamiliar source repositories with a local AST knowledge graph when repeated cross-module, dependency, or change-impact questions justify indexing. Use rg and direct file reads for small lookups; not general memory, document/media ingestion, or binary reverse engineering.
---

# Graphify Codebase

Use Graphify as supporting evidence for a substantial structural question. Keep the current implementation, diagnosis, or architecture owner when one already exists. Start with the actual repository root and a cheap `rg`/file inventory; index only when relationships across modules would reduce repeated exploration. An explicit Graphify request can use it directly.

## Local integration

The reviewed Graphify `0.9.102` runtime is isolated at `~/.codex/tools/kit`. Use `scripts/graphify_local.py`; it fixes extraction to code-only AST with no clustering or semantic LLM pass, caps extraction workers, disables query logging and upstream skill auto-refresh, and stores generated files in a per-root temporary cache outside the target repository. Different worktrees have distinct caches. It never installs the upstream skill, MCP server, hooks, or graph-first rules.

```bash
python3 <skill-dir>/scripts/graphify_local.py build /absolute/repository
python3 <skill-dir>/scripts/graphify_local.py query /absolute/repository "PaymentService"
python3 <skill-dir>/scripts/graphify_local.py path /absolute/repository "entrypoint" "PaymentService"
python3 <skill-dir>/scripts/graphify_local.py affected /absolute/repository "PaymentService"
python3 <skill-dir>/scripts/graphify_local.py status /absolute/repository
```

Replace `<skill-dir>` with this skill's directory. Quote paths and query strings. Query with exact symbol/file terms found in source; local keyword traversal is not a general semantic search or a Korean-language reasoning engine. `status` reports the graph's build time and cache location, not freshness.

## Evidence and updates

- `build` is an explicit local indexing operation. Reuse its output while current; rebuild after relevant changes, branch changes, or a no-match result that could reflect stale data. Queries do not rebuild automatically. Temporary cache retention is controlled by the OS.
- A read-only inspection may create its temporary analysis cache; target source and project configuration must remain unchanged. Do not index broader folders than needed, follow external URLs, ingest media, export to a cloud/GraphDB, or invoke semantic/model backends without a corresponding user request.
- Inspect target `.graphifyignore` and `.graphifyrc` when present before indexing an unfamiliar repository. Respect ignored/excluded material; do not bypass ignore rules to increase coverage.
- Follow returned paths to the actual source before a consequential edit or claim. An AST graph can omit dynamic calls, reflection, unsupported languages, generated code, and external dependencies. A missing edge is not proof that no dependency exists; graph edges do not establish runtime behavior or authorization.
- Exit `3` means an ambiguous match: use a qualified symbol/path from the candidates. Exit `4` means no match: check spelling, coverage, and freshness, then use `rg`/source inspection rather than repeated indexing.
- Stop if the runtime is missing or fails; report the specific issue and fall back to direct code inspection. Do not run `graphify install`, `codex install`, `always-on`, `watch`, or `serve` to repair it, and do not change `AGENTS.md`, `config.toml`, or hooks as part of ordinary use.

Provenance and limitations: [SOURCE.md](SOURCE.md).
