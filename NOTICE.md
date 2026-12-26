# Notice

## Origin

This skill merges two works:

- **Base:** [dickwu/apple-design-skill](https://github.com/dickwu/apple-design-skill), MIT License, Copyright (c) 2026 Peilin Wu. Review method, lenses, severity scale, citation format, specialized modes, cross-platform translation, code audit, the generator script, and the Apple guideline pages in `references/hig/`.
- **Added:** a web build track, a token table with sources, a contrast checker, Brazilian Portuguese copy notes, and evaluation prompts. The MIT License in `LICENSE` covers the code and the text written for this fork.
- **Supplemental implementation source:** [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill), MIT License, Copyright (c) 2024 Next Level Builder. Selected browser accessibility, form, motion, text-resilience, data-visualization, framework, persistence, and pre-delivery ideas were adapted at commit `2f9be02`, checked on 2026-12-23. Its 89 visual styles, 194 palettes, 74 font pairings, landing-page patterns, icon catalog, and GSAP presets are intentionally not incorporated.
- **Supplemental visual-composition source:** [naplesblue/apple-design-skill](https://github.com/naplesblue/apple-design-skill), MIT License, Copyright (c) 2026 naplesblue. Selected rendering-layer, hierarchy-brief, Squint Test, Strip-Box Test, rhythm, optical-detail, concentric-radius, and border-or-shadow review ideas were adapted at commit `060f4d3`, checked on 2026-12-26. Its fixed container budgets, headline ratio, forced band alternation, decorative gradients or light orbs, device-frame drawings, advertising layouts, and Lucide icon implementation are intentionally not incorporated.
- **Supplemental motion source:** [emilkowalski/skills](https://github.com/emilkowalski/skills), MIT License, Copyright (c) 2026 Emil Kowalski. Selected immediate-response, direct-manipulation, pointer-capture, gesture-threshold, velocity-handoff, momentum-projection, rubber-banding, spring, transition-choice, motion-vocabulary, and motion-review ideas were adapted at commit `f76bece`, checked on 2026-12-26. The review included `skills/apple-design/SKILL.md` and the wider repository; the user-supplied attentiondotnet mirror points to the same apple-design guidance. Third-party numeric spring, curve, and duration defaults, blanket keyframe bans, absolute timing rules, and mandatory bounce are not presented as Apple guidance.

This published fork is maintained by [aireal217](https://github.com/aireal217) at
[aireal217/apple-design-skill](https://github.com/aireal217/apple-design-skill). The upstream
project remains credited above, and its MIT copyright notice is kept unchanged in `LICENSE`.
The dickwu repository was rechecked at commit `1a49b22` on 2026-12-26. This fork already contains
the later HIG refreshes, media descriptions, web build track, and implementation supplements, so
the upstream snapshot did not replace local work.

## What this fork adds

| Path | Added or changed |
| --- | --- |
| `references/tokens.md` | Added: one table of values with source class and check date |
| `references/web-build.md` | Added: build track for new HTML/CSS screens |
| `references/pt-br-copy.md` | Added: copy in Brazilian Portuguese, with status for each suggested label |
| `references/web-accessibility.md` | Added: focus, modal and route focus, status announcements, drag alternatives, and autoplay, with WCAG and WAI-ARIA source classes |
| `references/forms-and-feedback.md` | Added: validation timing, error summaries, input preservation, IME, autosave, and unsaved changes |
| `references/motion-and-performance.md` | Added and expanded: immediate press response, direct manipulation, pointer capture, gesture physics, spring and transition choice, shared elements, motion vocabulary, reduced motion, loading, performance, and Core Web Vitals |
| `references/visual-composition-review.md` | Added: real rendering layer, hierarchy brief, Squint Test, Strip-Box Test, rhythm, optical type, concentric radii, and border or shadow roles |
| `references/text-resilience.md` | Added: reflow, long-token wrapping, compact labels, truncation, and numeric alignment |
| `references/data-viz-web.md` | Added: chart choice, data-table alternatives, keyboard access, responsive axes, and maps |
| `references/framework-implementation.md` | Added: subordinate implementation notes for SwiftUI, Flutter, React Native, Tauri, Electron, HTML, and Tailwind |
| `references/design-system.md` | Added: persistent master plus page overrides, DTCG and CSS export, and provenance |
| `references/pre-delivery-checklist.md` | Added: one Apple-grounded final-pass checklist across craft, layout, states, accessibility, motion, and data |
| `references/third-party-notices.md` | Added: attribution and full MIT notices for ui-ux-pro-max-skill, naplesblue/apple-design-skill, and emilkowalski/skills; included in the plugin |
| `assets/apple-style.css` | Added: tokens and components for web output, light and dark |
| `assets/exemplo.html` | Added: self-contained responsive example |
| `scripts/contrast.mjs` | Added: WCAG contrast checks and token table check, no dependencies |
| `scripts/contrast.test.mjs` | Added: tests for the contrast script |
| `scripts/export-tokens.mjs` | Added: DTCG-shaped JSON and CSS variable export with light and dark values, no dependencies |
| `scripts/export-tokens.test.mjs` | Added: token parsing, typing, round-trip, and command tests |
| `scripts/check-refs.mjs` | Added: checks that referenced paths exist and citations point to real headings |
| `scripts/pull-hig.mjs` | Changed: preserves Apple's image and video descriptions as evidence notes instead of dropping media guidance |
| `references/hig/` | Refreshed from Apple's Human Interface Guidelines: 123 platform-relevant pages and 893 preserved image and video descriptions |
| `evals/` | Added: 28 prompts in Portuguese with expected and forbidden behaviors. The upstream `.gitignore` excluded this folder; the exclusion is removed. |
| `SKILL.md` | Changed: description sentence, modes table, build mode, implementation-supplement routing, language and copy, source-class rules, and a fallback for `references/hig/` |
| `AGENTS.md` | Changed: file map rows and checks |
| `references/cross-platform.md` | Changed: section on tokens per framework |
| `README.md` | Changed: a paragraph on these additions after the introduction |

## Third-party licenses

The adapted ideas are used under the MIT License of ui-ux-pro-max-skill:

Copyright (c) 2024 Next Level Builder

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

The adapted visual-composition diagnostics are used under the MIT License of naplesblue/apple-design-skill:

MIT License

Copyright (c) 2026 naplesblue

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

The adapted fluid-interaction ideas are used under the MIT License of emilkowalski/skills:

MIT License

Copyright (c) 2026 Emil Kowalski

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

The same notices ship inside the Markdown-only plugin at `references/third-party-notices.md`. Supplemental rules never override Apple HIG or `references/tokens.md`.

## Apple's text

`references/hig/` contains Apple's guideline text and media descriptions, reproduced from developer.apple.com for AI-assisted design review. The MIT License does not cover that text. The upstream repository says the same.

The repository and installs from it with the skills CLI include those pages. The plugin in `plugin/`, which the Claude plugin directory and the plugin marketplaces install, leaves out Apple's guideline pages and `references/hig-lookup.md`, which holds Apple's summaries. The plugin does without that text: its reviews name Apple's pages and paraphrase them.

Whether publishing the full text is permitted is a question for a lawyer, not for this file.

## Not verified here

- Hex values for semantic colors such as `label` and `systemGroupedBackground`. Apple's color page names them without values. The system colors and grays do have values: see `color.md › Specifications › System colors` and `color.md › Specifications › iOS, iPadOS system gray colors`.
- Control sizes for visionOS, tvOS, and watchOS. The upstream `accessibility.md` covers iOS, iPadOS, and macOS only. The values in `tokens.md` come from Apple's full Accessibility page, a copy checked on 2026-10-03.
- The content of the Apple Pay and iPhone Duo pages, which the review modes cite. Read them before relying on a specific claim.
- Framework API names in `cross-platform.md` and `framework-implementation.md`. Check each one against the version of the framework you use.
- Framework catalog rows in `framework-implementation.md`. They were adapted from ui-ux-pro-max-skill rows marked verified on 2026-08-13 but were not executed here; confirm them against the target framework version.
- Portuguese label strings in `pt-br-copy.md`. They are suggestions until checked against iOS in Portuguese.

## Plugin manifests

`.claude-plugin/`, `.agents/`, and `plugin/` point to this fork at
`aireal217/apple-design-skill`. The upstream repository is cited in this notice and in `README.md`.

## Checks

Run the checks in `AGENTS.md`, under "Checks before finishing any change".
