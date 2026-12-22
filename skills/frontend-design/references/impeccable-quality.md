# Impeccable quality guidance — local adaptation

Use the relevant checks when a design decision is unresolved or the changed UI needs polish. The current task's owner, approved brief, and project design system stay authoritative. A critique remains read-only. These are design references; no Impeccable executable, detector, hook, live session, or additional agent is required.

## Match the visitor's job

- **Persuade / experience:** composition, imagery, and display typography can carry the identity; the next action must remain clear.
- **Operate:** lead with recognizable navigation, work areas, task states, filters, and controls. Express the identity through typography, palette, density, and a useful distinguishing detail without hiding the work.
- **Read:** prioritize text hierarchy, comfortable measure, orientation, and sustained reading. Use the actual content and language to tune the layout.

Different regions can serve different jobs. Preserve an accepted layout; this distinction is not a reason to restart discovery or create alternatives.

## Make the design system visible in code

- Locate the existing token and component sources before adding values. Reuse the current CSS variables, theme, or utility configuration.
- For a new system, define the small set of semantic roles the changed screens need: foreground/surface/action/state colors, type roles, spacing, radii, and motion. Keep repeated roles consistent; avoid inventing a full library for one screen.
- Map a visual choice to its token and its use in the component. Check actual computed styles for inconsistent overrides, contrast, spacing, and states; a token file alone proves little.
- Color should communicate hierarchy, selection, state, or data as well as identity. Preserve distinctions without relying on hue alone, and check contrast on the surfaces actually rendered.

## Tune typography to real content

- Make heading, body, label, metadata, and numeric roles distinguishable through a deliberate combination of size, weight, spacing, and tone.
- Tune measure and line height to the face, language, width, and density. A Latin `ch` measure is not a Korean line-length specification; inspect actual Korean wrapping and fallback glyphs.
- Check long headings, translated labels, zoom, narrow containers, missing font weights, and font fallback. Load only used assets and avoid invisible text or disruptive reflow.
- Preserve confirmed fonts and identity. Add a family only when it has a distinct useful role.

## Verify the built experience

- Inspect one relevant desktop and mobile render together for first-screen comprehension, grouping, hierarchy, token consistency, real text, and overflow.
- Exercise changed controls and meaningful hover, focus, disabled, loading, empty, error, and success states. Scope the checks to the actual change.
- Use motion to explain an action, transition, or change in state. Keep a usable static/reduced-motion path; decorative entrances should earn their cost.
- Inspect the complete changed region, including browser-provided focus and form behavior. Theme a native feature only when that helps the design and preserves usability.
- Fix findings supported by rendered or source evidence. Report the evidence and any unverified behavior without claiming that a mechanical pass proves design quality.

## Source

Adapted and condensed on 2026-11-04 from [pbakaus/impeccable](https://github.com/pbakaus/impeccable/tree/f864521bbb1c9350e8f6cf7742c139a04a1020af/plugin/skills/impeccable/reference), Apache-2.0: `craft-floor.md`, `mode-operate.md`, `mode-persuade.md`, `mode-read.md`, `typeset.md`, `layout.md`, `colorize.md`, and `animate.md`. The upstream [license](IMPECCABLE-LICENSE.txt) and [notice](IMPECCABLE-NOTICE.md) are retained beside this adaptation. This local adaptation omits upstream runtime calls, universal style bans, automatic delegation, publishing, and mandatory document creation.
