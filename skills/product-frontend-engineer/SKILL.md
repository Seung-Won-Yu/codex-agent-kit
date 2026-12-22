---
name: product-frontend-engineer
description: 'Plan, design, implement, and verify a working web product or substantial frontend feature from rough intent. Use for idea-to-code ownership; not for small UI edits, audit-only work, visual mockups, or settled component specs.'
---

# Product Frontend Engineer

Use this skill to move from product intent to a working, verified frontend without drifting into generic UI, overbuilt architecture, or untested code.

## Operating Loop

1. Reuse the established brief, decisions, and acceptance criteria; frame the product problem only where these are missing.
2. Fill in domain-specific flow or screen states needed for implementation without repeating intake or settled questions.
3. Inspect the existing codebase and design conventions.
4. Implement the smallest useful version that satisfies the acceptance criteria.
5. Verify behavior, responsiveness, accessibility, and performance with the best available checks.
6. Report what changed, what was verified, and what remains uncertain.

## Reference Selection

For a small feature with agreed behavior, use the defaults below directly. Consult a reference only to resolve a specific open question:

- Product discovery or feature planning: `references/product-planning.md`
- UI composition, interaction design, or visual polish: `references/frontend-design.md`
- Unresolved visitor mode, type hierarchy, or token consistency: the relevant section of [the shared Impeccable adaptation](../frontend-design/references/impeccable-quality.md); keep product ownership here.
- React, Next.js, data fetching, rendering, or component architecture: `references/react-next-implementation.md`
- Lighthouse, Core Web Vitals, accessibility, SEO, or production readiness: `references/web-quality.md`

## Product Before UI

- Use an existing refined brief as the starting point. Clarify the user, job, flow, or success signal only where a consequential gap remains.
- Prefer one primary workflow over many speculative options.
- Define empty, loading, error, success, disabled, and mobile states before implementation when they affect the experience.
- Keep acceptance criteria observable: a person or test should be able to confirm each one.

## Frontend Defaults

- Build the actual usable screen first, not a marketing explanation of the screen.
- Match the existing app's framework, styling system, density, spacing, and component patterns.
- Use domain-appropriate UI: operational tools should be quiet, scannable, and efficient; consumer or creative surfaces can be more expressive.
- Make visual choices specific to the subject and brief. Repetitive cards, vague hero copy, or unmotivated effects are symptoms to inspect, not blanket bans. For unresolved expressive visual direction, consult frontend-design without adding a second product workflow.
- Use icons, controls, states, and layout constraints that make the workflow faster to use.

## Implementation Defaults

- Prefer server rendering, data locality, and platform primitives where the framework already supports them.
- Avoid client state, effects, memoization, global stores, and new dependencies unless the codebase or behavior requires them.
- Keep components small around real responsibilities, not arbitrary abstraction boundaries.
- Verify the primary action, reversal and repeated use. Derive visible results, counts and accessible control state from the same state. Preserve keyboard operation, focus visibility and a clear way back.
- Check narrow and wide views and the actual rendered outcome where allowed. When browser testing is excluded, verify what can be exercised locally and name the untested behavior.

## Verification

- Discover relevant project checks during initial inspection. For a small self-contained change, group independent structural and interaction checks in a single pass over the actual artifact. Reuse available tooling. Avoid separate version probes or duplicate syntax checks when a behavior test already parses the source. Preserve failures and investigate them individually.
- For frontend changes, verify at least one desktop and one mobile viewport when practical.
- Check keyboard access, focus states, label semantics, contrast, overflow, and layout stability for changed UI.
- If a check cannot run, explain why and give the highest-confidence substitute.
