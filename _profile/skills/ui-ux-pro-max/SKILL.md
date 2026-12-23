---
name: ui-ux-pro-max
description: 'Search a local UI/UX catalog for styles, palettes, font pairings, landing patterns, and design-system recommendations. Use for selecting these options; existing frontend owners handle page builds, UI fixes, and audits.'
license: MIT; see LICENSE
---

# UI/UX Pro Max — Codex Catalog

Use the bundled offline catalog to compare concrete design choices. This adaptation keeps the upstream Python search engine and data, with a narrower Codex entrypoint. See [SOURCE.md](SOURCE.md) for the pinned source and local changes.

## Fit the current task

- Own a request to compare styles, palettes, font pairings, landing patterns, or a coherent design-system recommendation. In a larger frontend task, provide only the missing lookup; keep the current implementation or design owner.
- Reuse confirmed brand, navigation, content, tokens, and stack. Catalog entries are suggestions, not requirements or permission to redesign an accepted interface.
- Search only the relevant domain. Do not generate a whole design system for a small change or routinely run every search category.
- Use short English search terms for the catalog, translating the user's intent without changing it. Explain the result in the user's language. Confirm the result category and fit before recommending it.

## Search from any project

Run the script by its absolute path. Python 3 and the standard library are sufficient; no npm installation or API key is needed. `-B` avoids writing Python bytecode caches.

```bash
python3 -B "$HOME/.codex/skills/ui-ux-pro-max/scripts/search.py" "editorial photography studio" --domain style --max-results 3
python3 -B "$HOME/.codex/skills/ui-ux-pro-max/scripts/search.py" "coffee brand warm" --domain color --max-results 3
python3 -B "$HOME/.codex/skills/ui-ux-pro-max/scripts/search.py" "editorial expressive" --domain typography --max-results 3
python3 -B "$HOME/.codex/skills/ui-ux-pro-max/scripts/search.py" "interactive product demo" --domain landing --max-results 3
```

Choose `style`, `color`, `typography`, `landing`, or `product` for visual choices; `ux`, `icons`, or `gsap` for a specific unresolved interaction question. Use `--stack` only for the detected or requested stack; inspect `--help` for supported values. Add `--json` for structured results.

For a requested system-wide recommendation, this prints the result without persisting it:

```bash
python3 -B "$HOME/.codex/skills/ui-ux-pro-max/scripts/search.py" "creative studio editorial portfolio" --design-system --format markdown
```

If results are empty or off-topic, rewrite the query or specify the domain once. State when no verified catalog match exists rather than treating a fallback as a match.

## Apply with judgment

- Compare the few best candidates against the product, audience, existing identity, and main action. Explain concrete differences rather than treating a database rank as creative authority.
- Check fonts against the real language. For Korean, verify Hangul coverage and fallback before using a Latin pairing, then inspect actual wrapping on desktop and mobile.
- Preserve confirmed colors and components; check contrast on the rendered surfaces. Do not introduce a framework, font service, icon library, or motion dependency just because a row mentions one.
- Read [quick-reference.md](references/quick-reference.md) or [pro-rules.md](references/pro-rules.md) only for a relevant missing check. Dedicated accessibility, quality, or usability audits keep their existing owners.

## Optional file output

Ordinary searches and `--design-system` print recommendations. Use `--persist`, `--preview`, output redirection, or token export only when the requested deliverable calls for those files, including as part of an already authorized implementation. A proposal-only request remains read-only.

For persisted files, pass `--output-dir` with the intended project root and a specific `--project-name`. Inspect existing output before using `--force`. Preview generation writes HTML and may load Google Fonts when opened; use the project's font/privacy constraints. Never run persistence from the global skill folder.
