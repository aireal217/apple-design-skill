# Text and compact-component resilience

## Purpose

Keep layouts readable under long words, URLs, identifiers, dynamic content, large text, narrow panes, zoom, wrapping, compact labels, and numbers. This supplement protects Apple's typography hierarchy while adding browser and cross-platform overflow checks.

## Authority and source class

- **Apple authority:** `typography.md`, `layout.md`, `accessibility.md`, `right-to-left.md`, `inclusion.md`, and `writing.md` govern hierarchy, legibility, Dynamic Type, reflow, and localization. `tokens.md` governs the Apple type scale and minimums.
- **Supplemental sources:** WCAG 2.2, WAI-ARIA, and selected text-resilience rules adapted from ui-ux-pro-max-skill (MIT; see `third-party-notices.md`).
- **Source class:** label type values **Apple HIG** or the exact class in `tokens.md`; label reflow and resize rules **WCAG 2.2**; label wrapping, chips, tabular numbers, and balancing **Implementation suggestion**.
- **Checked:** 2026-12-23. WCAG reflow and text-spacing targets are standards; the 320 CSS px reflow width and 200% text target are WCAG test conditions, not Apple device values.

## When to load

Load this file for tables, dashboards, lists, chips, badges, tags, URLs, IDs, code-like tokens, prices, timers, headings, narrow sidebars, large Dynamic Type, zoomed text, localization, or any report of horizontal scrolling or clipped text.

## Rules

| Area | Check | Source class |
| --- | --- | --- |
| Reflow | Support 200% text enlargement and a 320 CSS px equivalent narrow web viewport without losing content or requiring two-dimensional scrolling for vertical content | WCAG 2.2 1.4.4 and 1.4.10 |
| Native scaling | Use semantic text styles and Dynamic Type; never disable scaling to make a layout fit. Test the largest supported accessibility size | Apple HIG (`typography.md › Supporting Dynamic Type`) |
| Fluid layout | Let rows, labels, toolbars, and buttons grow with text. Avoid fixed heights that clip when a line wraps; use minimums and intrinsic sizing | Apple HIG (`layout.md › Adaptability`), implementation suggestion |
| Long tokens | For URLs, IDs, hashes, user content, and long words, use `overflow-wrap: anywhere` where supported and let flex or grid children shrink with `min-width: 0`. Do not apply `word-break: break-all` to whole paragraphs | WCAG 2.2 1.4.10, implementation suggestion |
| Compact labels | Keep one short badge or chip label on one line when practical. Bound unpredictable content with `min-width: 0`, truncate visibly, and provide an operable way to read the full value | Implementation suggestion |
| Collections | Wrap chips and tags into rows before shrinking labels. If a `+n` summary is necessary, make it a real button that opens or expands the full set; never hide values silently | Implementation suggestion, WCAG 2.2 4.1.2 |
| Truncation | Truncation must not be the only route to information. Provide an expand action or detail view reachable by keyboard, pointer, and touch. A hover-only title is insufficient | WCAG 2.2 1.4.10, WAI-ARIA, implementation suggestion |
| Numeric alignment | Use tabular figures for columns, prices, timers, counters, and changing numbers when alignment or jitter matters | Implementation suggestion |
| Heading wrap | Balance short headings to avoid orphans while preserving natural word breaks. Do not scale font size continuously with viewport width | Implementation suggestion |
| Font stack | Keep Apple's system font stack for web output and avoid remote fonts in a self-contained artifact (`web-build.md › Limits`). Do not embed SF font files | Apple HIG (`typography.md › Using system fonts`), skill suggestion |
| Direction | Test wrapping, truncation, chips, icons, and numbers in every supported writing direction; mirrors follow `right-to-left.md` rather than hard-coded left and right assumptions | Apple HIG (`right-to-left.md › Text alignment`) |

## Component patterns

- **Chips and filters.** Use a wrapping flex or grid collection with a consistent gap. Interactive chips are buttons with pressed or selected state, not clickable decorations. Static status badges are text, not fake controls. Source: WAI-ARIA and implementation supplement.
- **Dismissible chips.** Keep the label shrinkable and the dismiss control fixed-size. Do not let the dismiss icon compress or disappear first. Source: implementation suggestion.
- **Tables.** Allow text columns to wrap where comparison still works; keep numeric columns tabular and aligned. If the table cannot reflow, provide a card or list transformation rather than a hidden horizontal scrollbar. Source: WCAG 2.2 1.4.10 and implementation supplement.
- **Navigation and toolbars.** A label that wraps must expand its container instead of overlapping adjacent controls. Keep icon hit regions at least at the Apple size in `tokens.md`. Source: Apple HIG (`layout.md › Adaptability`), skill suggestion.
- **Full-value disclosure.** An expansion tooltip can help pointer users for truncated field content (`entering-data.md › Platform considerations`), but keyboard and touch users still need a focusable or tappable route.

## Verification

1. Test with the longest realistic label, URL, filename, localized string, and number, plus one adversarial string.
2. Repeat at 200% text, the largest supported Dynamic Type size, a narrow phone width, a narrow desktop pane, and landscape.
3. Check that no page-level horizontal scroll appears, no label overlaps a neighbor, no dismiss control shrinks, and focus remains visible.
4. Open any `+n` control, then verify the full content is reachable and the focus order makes sense.

## Do and avoid

- **Do:** design with minimum sizes and intrinsic growth; use line wrapping before hiding data.
- **Do:** give truncation an accessible expansion and make numeric columns stable.
- **Avoid:** viewport-scaled font sizes, fixed-height text rows, `white-space: nowrap` on flexible text, global `break-all`, and `title` as the only full-text path.
- **Avoid:** replacing an Apple type value with a convenient 16 px body or a Material size system.

