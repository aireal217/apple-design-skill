# Data visualization and maps for the web

## Purpose

Choose a chart from the data's relationship, not its decoration, and make the result readable without color, pointer hover, or vision. This supplement adds web implementation checks for charts, tables, dashboards, and maps while keeping Apple's chart guidance authoritative.

## Authority and source class

- **Apple authority:** `charting-data.md`, `charts.md`, `maps.md`, `color.md`, `accessibility.md`, and `loading.md` govern chart purpose, simplicity, common chart types, axes, annotations, accessible labels, color, map controls, and loading.
- **Supplemental sources:** WCAG 2.2, WAI-ARIA, and selected chart and map rules adapted from ui-ux-pro-max-skill (MIT; see `third-party-notices.md`).
- **Source class:** label Apple principles and chart semantics **Apple HIG**; label contrast, keyboard, and data-table requirements **WCAG 2.2** or **WAI-ARIA**; label data-volume or layout heuristics **Implementation suggestion**.
- **Checked:** 2026-12-23 against the repository HIG pages, WCAG 2.2, WAI-ARIA, and ui-ux-pro-max-skill commit 2f9be02.

## When to load

Load this file for line, bar, area, pie, donut, scatter, heat map, funnel, geographic, real-time, KPI, or dashboard visualizations; when a chart is interactive; when a map has custom controls; or when color, labels, tooltips, or large data are under review.

## Choose the chart from the question

| Relationship | Prefer | Avoid when | Source class |
| --- | --- | --- | --- |
| Change over time | Line or bar | Fewer than a few meaningful points can be a stat or sentence; too many series become noise | Apple HIG (`charts.md › Marks`; `charting-data.md › Designing effective charts`), implementation suggestion |
| Compare categories | Bar, sorted when ranking is the point | More categories than can be labeled clearly; switch to search or a table | Apple HIG (`charts.md › Marks`), implementation suggestion |
| Part to whole | Stacked bar, or pie or donut for a small number of clearly different parts | Many slices, tiny differences, or need for precise comparison | Apple HIG (`charts.md › Marks`), implementation suggestion |
| Distribution or correlation | Scatter, box plot, or another common statistical form | Too few points to show a pattern, or a non-statistical audience needs a simpler comparison | Apple HIG (`charting-data.md › Designing effective charts`), implementation suggestion |
| Hierarchy or flow | Labeled table or tree first; treemap, Sankey, or network only when the relationship justifies it | Deep, dense, or looping structures that cannot be read or navigated | Apple HIG (`charting-data.md › Designing effective charts`), implementation suggestion |
| Geographic pattern | Map when place is essential; bar or table when region size would mislead | A map adds decoration rather than answering the question | Apple HIG (`charting-data.md › Designing effective charts`; `maps.md › Best practices`) |

## Accessible data

1. **Start with a message.** Give the chart a clear title, a short summary of what it shows, and useful annotations. Do not require interaction to learn the main finding (`charting-data.md › Designing effective charts`; `charts.md › Best practices`).
2. **Offer the data another way.** Provide a visible data table or an operable table view for a non-trivial chart. A small sparkline may use a concise text summary and accessible value, but it still needs an equivalent. Source: Apple HIG (`charting-data.md › Best practices`; `charts.md › Enhancing the accessibility of a chart`), WCAG 2.2 1.1.1 and 1.3.1.
3. **Describe meaning, values, and context.** Give marks or meaningful groups accessible names with the series, actual value, unit, date or category, and the context needed to interpret them. Avoid subjective words such as "rapidly" when the value is available (`charts.md › Enhancing the accessibility of a chart`).
4. **Do not make color carry alone.** Pair hue with direct labels, line styles, shapes, patterns, signed values, or position (`charts.md › Color`; WCAG 2.2 1.4.1).
5. **Meet contrast.** Keep text at 4.5:1 or better in every mode. Data marks, control boundaries, and meaningful graphic state need at least 3:1 against adjacent colors. Source: `tokens.md › Contrast, hit regions, and control sizes` (skill floor), WCAG 2.2 1.4.3 and 1.4.11.
6. **Use semantic color roles.** Take surfaces, labels, and accents from `tokens.md`, unless a documented brand extension is needed in the content layer. Test light, dark, and increased contrast independently. Source: Apple HIG (`color.md › Inclusive color`; `dark-mode.md › Dark Mode colors`).

## Keyboard and pointer behavior

| Interaction | Requirement | Source class |
| --- | --- | --- |
| Inspect a value | Make every meaningful mark or group focusable, or expose a keyboard-navigable data table with the same values. Hover and tap must not be the only detail path | Apple HIG (`charts.md › Enhancing the accessibility of a chart`), WCAG 2.2 2.1.1 |
| Move through data | Provide a predictable arrow-key sequence, Home and End where useful, or focusable summary groups for large datasets. Announce the focused series, category, and value | WAI-ARIA, implementation suggestion |
| Zoom and filter | Offer visible, named controls for zoom, reset, filter, and series visibility. Do not make drag or pinch the only way to change the range | WCAG 2.2 2.1.1 and 2.5.7 |
| Enlarge hit areas | Expand the interactive plot or marker region so a finger or limited pointer can reach it without requiring tiny exact targets | Apple HIG (`charts.md › Enhancing the accessibility of a chart`) |
| Keep focus stable | Live updates must not steal focus or move a focused mark. Offer pause for streaming data | WAI-ARIA, implementation suggestion |

## Axes, scale, and responsive layout

- Prefer familiar tick sequences and start bar charts at zero unless the data's meaning justifies another baseline. Choose fixed ranges when the bounds are meaningful, such as 0 to 100 percent, and dynamic ranges when the data varies widely (`charts.md › Axes`).
- Make the data the strongest visual layer. Keep grid lines and tick labels quiet, label units once, and avoid ambiguous abbreviations (`charts.md › Best practices`).
- Narrow the label set before rotating text into unreadable angles. In compact layouts, prioritize plot area, shorten vertical-axis labels without losing meaning, and move longer context into the title or annotation (`charts.md › Best practices`).
- Preserve the same color, mark, annotation, layout, and vocabulary when the same dataset appears in more than one chart (`charting-data.md › Designing effective charts`).
- Show loading, empty, partial, stale, and error states explicitly. Empty states invite the next action; errors explain what to do and preserve controls and filters. Source: Apple HIG (`loading.md › Best practices`; `feedback.md › Best practices`).

## Large data and live data

- Aggregate, bucket, sample, or offer drill-down when rendering every point would hurt clarity or responsiveness. Let people move among useful subsets instead of forcing a linear walk through every mark (`charts.md › Enhancing the accessibility of a chart`). Source: Apple HIG plus implementation suggestion.
- Keep a readable summary and table available even when the visual layer is sampled.
- For live data, show current value and status as text, expose a pause control, pause work in a hidden tab, and avoid flashing or unrequested motion (`accessibility.md › Vision`; `charts.md › Best practices`).
- Do not treat numeric library thresholds as Apple rules. Choose rendering technology from measured scale and the task.

## Maps

- Use a muted basemap when data or custom annotations must dominate (`maps.md › Best practices`).
- Use a sequential single-hue or perceptually uniform ramp for ordered intensity, and a diverging ramp only around a meaningful midpoint. Never use a rainbow ramp that creates false boundaries. Source: implementation suggestion, WCAG 2.2 1.4.1 and 1.4.11.
- Show normalized rates in a choropleth; use proportional symbols for totals. Label regions and pair fill with boundaries or patterns where possible. Source: implementation suggestion.
- Cluster close points when zoomed out, provide keyboard pan and zoom, make markers focusable, and offer search, a place list, or a region table so dragging is never required. Source: Apple HIG (`maps.md › Best practices`), WCAG 2.2 2.1.1 and 2.5.7.
- Keep provider attribution visible and placed according to the provider's terms; for Apple maps, preserve the Apple mark and legal link placement described in `maps.md › Best practices`.
- Honor reduced motion. Camera flights, spin loops, and animated tours become immediate moves or static views. Source: Apple HIG (`accessibility.md › Vision`).

## Do and avoid

- **Do:** state the takeaway, show exact values, label series directly, and test without color, pointer, or animation.
- **Do:** make every tooltip, filter, zoom, drill-down, and map marker keyboard reachable and touch reachable.
- **Avoid:** pie charts with many similar slices, rainbow heat maps, unlabeled color-only series, hover-only tooltips, auto-scrolling dashboards, and decorative 3D.
- **Avoid:** importing a third-party palette or chart-style catalog over the Apple semantic tokens.

