---
name: routing-doctor
description: 'Own audits and authorized edits of local Codex config.toml, model/agent settings, AGENTS.md, skills, routing boundaries, and routing tests. Use openai-docs as supporting product documentation when needed. Not for general Codex usage questions or dispatching ordinary domain work.'
---

# Routing Doctor

Keep routing native and measurable. Diagnose the setup, change it only when authorized, then validate the same behavioral contract.

## Workflow

1. Read the active global/project `AGENTS.md`, `config.toml`, custom agent definitions, the actual visible skill catalog and relevant metadata, and relevant project skill roots.
2. Establish the request's intent and effect ceiling. An audit or proposal is read-only; configuration edits require explicit create/modify authority.
3. Prefer direct domain-skill selection. Allow one conditional intent-refiner intake pass for consequential ambiguity; remove redundant dispatcher stages and repeated prompt rewriting.
4. Check optional `intake` (intent-refiner only), then domain `primary`, optional `adapter`, optional `verifier`, and conditional `safety`. Intake does not replace the domain owner.
5. Check agent economics: parallel work requires at least two independent substantial axes; keep one writer and depth one. A sequential reviewer/verifier is allowed after substantial or risky work.
6. Compare active model, review_model, profile overlays and installed agent files separately. A profile changes the root, not the agents with pinned models. Do not assume the live session refreshed. Check new CLI visibility, then a clean invocation trace for new owners. Preserve private keys, paths, permissions and unrelated user settings.
7. Run the static validator and routing corpus check before and after changes.
8. For a costly behavioral evaluation, run only a representative sample first; run the full corpus only when the user wants it or a major routing change warrants it.

## Commands

From this skill directory:

```bash
python3 scripts/audit_routing.py
python3 scripts/audit_routing.py --run --ids R03,R35,R39,R55,R57,R59
python3 scripts/audit_routing.py --run
```

Use `--codex /path/to/codex` to test the intended runtime when app and terminal versions differ.

Use --static for portable structure checks. Default validation checks installed skill visibility without model calls. --run inherits the configured model and effort unless overridden. Use --ids to select representative cases. The default check confirms policy metadata only for explicit-only skills. Test a named invocation in a clean session to verify actual loading. Check the actual tool trace separately for task completion. `--run` launches ephemeral read-only Codex classification tasks and compares their JSON output with the corpus.

Read [references/routing-policy.md](references/routing-policy.md) for invariants and score gates. Optional cases are skipped only when their specialist is absent. A requested skipped ID fails the run. The labeled Korean cases are in [references/routing-cases.yaml](references/routing-cases.yaml).

## Boundaries

- Never select skills for an ordinary user task from inside this skill.
- Never treat a rough prompt as permission to write.
- Do not optimize for more skill or agent activation; optimize for correct ownership, authorized effects, independent evidence, and verified outcomes.
- Report exact failing case IDs and fields instead of subjective routing impressions.
