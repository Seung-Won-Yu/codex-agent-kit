# Notice

This repository is a curated personal Codex configuration snapshot.

Some skills are original workflow notes and some are adapted or vendored from community or official skill packs. When a skill directory contains its own `LICENSE`, `LICENSE.txt`, or `NOTICE.txt`, that file governs the corresponding material.

The frontend-design adaptation retains its upstream license and the Impeccable reference notices. See [source history](skills/frontend-design/SOURCE.md). The optional specialist installer retrieves separately maintained sources at the revisions listed in [the lock file](scripts/specialists.lock.json). Each source remains subject to its upstream terms.

The Pages site bundles the Latin variable subset of [Archivo](https://github.com/Omnibus-Type/Archivo), distributed by @fontsource-variable/archivo 5.3.1 under the [SIL Open Font License 1.1](assets/fonts/Archivo-OFL.txt). PressSans is a renamed Hangul subset of [Pretendard](https://github.com/orioncactus/pretendard), distributed under the [SIL Open Font License 1.1](assets/fonts/PressSans-OFL.txt). The printer and crew illustrations are original Blender renders.

## Full profile

The [profile manifest](_profile/manifest.json) pins the distributed files. The review retained scoped Codex entry points and explicit invocation policies, adapted tool locations, removed development fixtures and replaced an example home path. License texts and third-party notices are in [_profile/licenses](_profile/licenses) and the relevant skill directories. The restored runtime keeps copies under `kit-licenses` and in the installed skills.

- The 23 [Emil Kowalski skills](https://github.com/emilkowalski/skills), [Hairline](https://github.com/lucasmarkes/hairline), and the balance, game-feel and prototype skills from [abagames](https://github.com/abagames/agentic-gamedev-skills) retain MIT terms.
- [21st CLI](https://www.npmjs.com/package/@21st-dev/cli) 1.19.12 and [Astryx CLI](https://www.npmjs.com/package/@astryxdesign/cli) 0.7.32 provide the six explicitly invoked design-tool integrations. Their packages declare MIT terms.
- [Impeccable](https://github.com/pbakaus/impeccable) 4.13.20 by Paul Bakaus is provided under Apache-2.0. See the associated [third-party notices](_profile/licenses/impeccable-notice.txt). [Unslop](https://github.com/heydamir/unslop) by Damir Sokolovsky is under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Codex invocation metadata is included.
- Hallmark contributors, Cathryn Lavery’s [Diagram Design](https://github.com/cathrynlavery/diagram-design), [REA](https://github.com/morluto/rea), [Taste](https://github.com/Leonxlnx/taste-skill) and [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) retain their local MIT notices. See the [Diagram Design third-party licenses](_profile/skills/diagram-design/THIRD_PARTY_LICENSES.md).
- The Graphify wrapper is local. See its [provenance](_profile/skills/graphify-codebase/SOURCE.md). Python and npm dependencies are fetched separately under their respective terms.
