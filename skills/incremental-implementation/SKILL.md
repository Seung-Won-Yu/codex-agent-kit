---
name: incremental-implementation
description: Implement an isolated configuration, environment variable or behavior change or multi-step general code change in testable slices. Prefer a narrower domain owner or explicit test-first workflow when applicable.
---

# Incremental Implementation

For a single behavior, use one slice. Inspect the named code, closest tests and affected user changes together. Preserve the public contract, unrelated edits and existing project conventions.

1. Identify the observable result and a likely boundary failure. Reuse agreed acceptance criteria.
2. Make the smallest complete change. Keep adjacent cleanup and speculative abstractions out of scope.
3. Run the nearest meaningful check and a discriminating edge case with independently expected results. Check the real output and preserve existing tests. Combine independent checks, keep dependent steps ordered.
4. Inspect the resulting change for unintended effects. Report what passed and any unverified behavior. Repeat a check only after relevant changes or to resolve uncertainty.

For environment setup, follow existing loaders and precedence. Use placeholders in a tracked example, preserve local values and verify missing keys without printing secrets. Use security-and-hardening for secret boundaries.

For larger work, keep each slice usable and reversible. Consult [slicing patterns](references/slicing.md) for uncertain contracts, integration risks, recovery or rollout. Expand to integration checks where changes cross boundaries. Never infer authority to commit, deploy or discard user changes.
