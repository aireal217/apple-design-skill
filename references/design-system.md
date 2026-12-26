# Persistent design systems and token export

## Purpose

Keep design decisions reusable across sessions and pages without drifting away from Apple's system. This supplement defines a small project-level source of truth, page-specific overrides, provenance, and machine-readable token exports. It deliberately does not add a style selector, industry palette catalog, Google Fonts pairing catalog, or marketing landing template.

## Authority and source class

- **Apple authority:** Apple HIG and `tokens.md` always outrank a project design system for principles, platform conventions, semantic system roles, type floors, contrast floors, hit regions, and motion settings. A project file records decisions; it cannot redefine Apple.
- **Supplemental source:** the master-plus-override persistence and DTCG export idea is adapted from ui-ux-pro-max-skill (MIT; see `third-party-notices.md`). The token values and editorial policy here come from this skill.
- **Source class:** every project token and rule names one of **Apple text**, **Computed**, **Skill suggestion**, **Not verifiable here**, **Project brand extension**, or the applicable **WCAG 2.2**, **WAI-ARIA**, **Core Web Vitals**, or **Implementation suggestion** class.
- **Checked:** 2026-12-26. `tokens.md` is the value authority; the export format follows the W3C Design Tokens Community Group convention with `$type` and `$value`.

## When to load

Load this file when a user wants a persistent design system, shared tokens, a multi-page visual language, a theme file, a token JSON or CSS export, or a page-specific variation that must not disturb the rest of the product. For a one-off screen, use `web-build.md` and skip persistence.

## Project layout

Store one folder per project:

| Path stem | Role | May be overridden by |
| --- | --- | --- |
| `design-system/<project-slug>/MASTER` | Global source of truth for the product's platform, thesis, semantic roles, components, states, motion, accessibility floors, and brand extensions | A later explicit revision only |
| `design-system/<project-slug>/pages/<page-name>` | Page-specific differences for one screen, flow, or campaign surface | Nothing automatic |
| `design-system/<project-slug>/tokens.json` and `tokens.css` | Master-level machine outputs | Regenerate from the master only |

The names in this file omit file extensions so the plugin copy does not treat them as links.

### Precedence

1. Apple HIG and `tokens.md` are the non-overridable base.
2. A product master chooses among Apple's semantic roles and records any approved brand extension.
3. A page file changes only the local fields it explicitly lists: composition, emphasis, content-layer brand expression, density within the approved scale, or a local component variant.
4. A page file never changes the global semantic color names, contrast floors, status meaning, Apple control vocabulary, system appearance behavior, motion accessibility, or safe-area and fixed-bar behavior.

## What the master must contain

Keep it short enough to read before work:

- **Context:** product, audience, platform, framework, and the single job of the product.
- **Thesis and signature:** one sentence for the visual idea and the one defining element, or an explicit statement that the product is deliberately quiet.
- **Color roles:** every surface, content, accent, and signal role with light and dark values, contrast against its real surface, source class, and check date. Use Apple semantic names as the organizing vocabulary.
- **Type roles:** semantic styles from the Apple scale, weight, line height, and where a brand face is allowed. Keep body and control text on Apple floors.
- **Layout:** content measure, spacing scale, radii, adaptive behavior, safe areas, and how fixed bars clear content and focus.
- **Components and states:** controls, focus, pressed, selected, disabled, loading, error, empty, and destructive states.
- **Motion:** which moments move, which never do, shared durations and easing, how rapid input interrupts or retargets motion, where drag follows the pointer 1:1 and hands off release velocity, how menus and popovers stay origin-aware, and the scoped reduced-motion behavior.
- **Accessibility floor:** the applicable requirements from `tokens.md`, `web-accessibility.md`, and `pre-delivery-checklist.md`.
- **Brand extensions:** anything outside Apple's semantic system, why it exists, where it may appear, and its contrast evidence. Brand expression lives primarily in content, imagery, type moments, and copy, not in re-styling system controls.

## Create or update safely

1. Read the existing master first. Never overwrite it from a new prompt before reading it.
2. If the master already exists, leave it untouched unless the user explicitly authorizes a revision. If it does not exist, create it once.
3. Read the page file if it exists. If it does not, create it from the master's locked baseline and list only the page's differences.
4. If a page needs a global change, propose the change to the master and wait for the user's decision. Do not fork the semantic system silently inside one page.
5. Keep token values traceable. A value without a source class is not ready to ship.
6. Run the contrast check after any color change and rerun the relevant pre-delivery checks.

## Token export

Export from the master, never from a single page.

### DTCG JSON

Use a JSON document with:

- Top-level `$description` naming the project, platform, source, and check date.
- Token groups such as `color`, `font`, `spacing`, `radius`, `typography`, and `motion`.
- Each leaf token with `$type` and `$value`.
- `$extensions` for the exact CSS custom-property name, light and dark values, source class, and check date.

DTCG value shapes used here:

| Type | Value shape |
| --- | --- |
| `color` | An sRGB object with `colorSpace`, numeric `components`, `alpha`, and `hex`; the dark mode lives in the extension rather than replacing the light value |
| `dimension` | An object with a numeric `value` and `unit`, such as `px` or `rem` |
| `duration` | An object with a numeric `value` and `unit`, such as `ms` |
| `cubicBezier` | Four control-point numbers |
| `fontFamily` | A string or ordered array of family names and generic fallbacks |

Do not put a page-only brand accent into the master token file without a master decision. Do not invent a third color mode; Apple's system follows appearance. An explicit theme preview attribute is for previews and examples only.

### CSS variables

Export light values in the base root block, automatic dark overrides in a prefers-color-scheme block, and manual preview overrides only when needed for an example. Preserve the semantic custom-property names from `tokens.md`.

<!-- repository-only -->
In this repository, generate both formats from the stylesheet:

```bash
node scripts/export-tokens.mjs assets/apple-style.css --format dtcg --out tokens.json
node scripts/export-tokens.mjs assets/apple-style.css --format css --out tokens.css
```

The script reads the root and both dark blocks, preserves the exact values, emits DTCG-style color, dimension, duration, Bezier, and font-family tokens, and records dark values in a custom extension. It uses no packages and does not contact the network.
<!-- /repository-only -->

Without the export script, author the same shapes by hand or with another local tool. Preserve exact values and source classes rather than rounding, renaming, or recomputing them.

## Provenance table

For every non-Apple value and every adapted rule, record:

| Field | Meaning |
| --- | --- |
| Value or rule | Exact token, number, behavior, or check |
| Source class | Apple text, Computed, Skill suggestion, Not verifiable here, Project brand extension, WCAG 2.2, WAI-ARIA, Core Web Vitals, or Implementation suggestion |
| Source | Page and heading, computed formula, project decision, or named standard |
| Checked | Date checked |
| Scope | Global, platform, component, or page |
| Limit | What is not verified or what would invalidate it |

## Do and avoid

- **Do:** preserve one master, small page deltas, explicit provenance, and reproducible exports.
- **Do:** treat existing design-system files as user-owned; read before proposing a change.
- **Avoid:** copying the 89 visual styles, 194 palettes, 74 font pairings, landing-page sequences, GSAP presets, or icon catalog from a general UI skill into an Apple design system.
- **Avoid:** letting a page override global semantics, silently regenerating an existing master, or exporting a token without its mode and source class.

