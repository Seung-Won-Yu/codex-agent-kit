---
name: code-review-and-quality
description: 'Review a completed change or PR for correctness, regressions, quality, security, performance, and tests. Use for explicit or independent review and merge readiness; not as the implementation workflow.'
---

# Evidence-based code review

Review the requested change against its contract. A review does not grant permission to edit, merge or publish. Keep routine checks with the implementer. When assigned as the independent reviewer, do not delegate.

1. Inspect the diff, affected callers and nearest tests. Identify changed guarantees, not every possible improvement.
2. Trace a concrete failure path. Prioritize data loss, authorization, incorrect results, compatibility and user-visible regressions. Check retries, cancellation, partial failures and migration only where relevant. Use security-and-hardening for material trust boundaries.
3. Test a discriminating example where permitted, or explain the untested assumption. Distinguish existing defects from introduced ones. Do not infer a speedup from a refactor.
4. Report actionable findings first, ordered by impact. Give file and line, trigger, consequence and smallest confirming check. Skip styling preferences. If none, state what was examined and any residual gap. Do not approve on the user's behalf.
