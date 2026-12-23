# Graphify integration provenance

- Reviewed: 2026-11-04 (Asia/Seoul).
- Upstream: https://github.com/Graphify-Labs/graphify/tree/59b5ab1151e031fb42e39cfc9a50bf96f2d57ae0
- Runtime: official PyPI `graphifyy==0.9.102`, installed with binary wheels only into `~/.codex/tools/graphify/0.9.102`; no optional extras. The installed `cli.py`, `__main__.py`, `detect.py`, `extract.py`, `rcfile.py`, `querylog.py`, and `security.py` were byte-for-byte equal to the reviewed commit.
- Upstream license: Apache-2.0; the upstream distribution also includes MIT terms for its generated skill material. Runtime licenses remain in its Python distribution metadata. This wrapper and its entrypoint were written locally; the broad upstream `skill-codex.md` was not installed.
- Purpose: bounded structural code queries, preserving existing direct search, agent limits, and domain ownership. No permanent MCP process, graph-first policy, AGENTS rewrite, hook installation, semantic/model extras, or automatic dependency updates.
- Tradeoffs: local AST relationships only; no semantic understanding of documents/media and no community clustering. Cache data may contain code structure and is temporary; there is no claim of permanent agent memory or complete call-graph coverage.
- Update deliberately: review a new upstream version and its dependencies, install it into a new isolated version directory, update the wrapper's pin, and verify extraction/queries before retiring this version.
