---
name: intent-refiner
description: Clarify consequential ambiguity in outcomes, quality goals, requirements, or proposed methods into an actionable brief. Skip clear requests and routine implementation details.
---

# Intent Refiner

Turn consequential ambiguity into a compact internal brief, then continue the task in the current model. This is a bounded intake step, not a dispatcher or a separate model call. Return a rewritten prompt alone only when requested.

Prompt length is not a trigger. A vague complaint with a clear audit/proposal deliverable normally goes directly to the domain task.

## Make Success Concrete

Use the conversation and relevant artifacts to resolve only what could change the result. Do not launch broad research, a repository audit, or extra skill calls merely to complete intake.

Capture the unresolved decisions that matter:

- Outcome and use: what the user should accomplish with the result, and for whom.
- Deliverable and constraints: the target, format, established facts, and authorized scope.
- Completion conditions: observable qualities that make the result usable, beyond literal compliance.
- Uncertainty: the consequential assumption or missing decision that could change the work.

Skip obvious fields and keep the brief internal. When interpretation materially affects the result, state it and the consequential assumption concisely; do not turn intake into a checklist or PRD.

Translate quality words into relevant outcomes. For a beginner handout, this may mean prerequisites, ordered steps, and recognizable success; for an operational screen, the repeated task, readable information, and relevant states. These are examples, not required checklists.

Distinguish the goal from a suggested method. If the method would miss the goal, explain and choose a better reversible approach within the authorized scope. Preserve an explicitly required method. Refinement adds no authority, business facts, or optional features; apply the existing permission and clarification rules.

## Continue With The Brief

Proceed directly to the domain task and resolve implementation details there. Reuse the brief on follow-ups, updating only changed decisions. Use its completion conditions to judge the delivered result.
