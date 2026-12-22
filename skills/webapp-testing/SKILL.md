---
name: webapp-testing
description: Independently test a web flow or reproduce responsive breakage in a real browser. Routine feature checks stay with the implementer.
---

# Web flow verification

Use the permitted browser for the affected page. Prefer the in-app browser for interactive checks. Use existing project tests for repeatable coverage. A code-only review is not a browser run.

1. Define the expected behavior and the smallest path that can disprove it. Reuse a running preview. For an authorized local test needing server management, see scripts/with_server.py --help.
2. Reproduce from the visible controls. For responsive issues, check the first failing width and a wider control. Compare document and element bounds, then inspect the rendered result. Open embedded content separately if emulation changes its scale.
3. Check keyboard access and the highest-risk state transition such as cancellation, retry or returning to a previous view. Respect reduced motion. Use synthetic data and avoid external writes.
4. Record observed vs expected behavior, viewport, blockers and console errors. Keep test-only requests free of product edits. Stop servers you started.
