# Visual composition review

## Purpose

Help a reviewer find the real cause of a flat, generic, over-boxed, or visually noisy screen without imposing another design system. This supplement adds composition diagnostics and implementation refinements only; Apple's Human Interface Guidelines, the skill's design-craft lens, and `tokens.md` remain authoritative.

## Authority and source class

- **Apple authority:** `design-principles.md`, `layout.md › Visual hierarchy`, `typography.md › Conveying hierarchy`, `color.md › Best practices`, `materials.md`, and the component pages in play decide visual hierarchy, grouping, restraint, color roles, materials, and platform style.
- **Supplemental source:** selected review-layer, hierarchy-preview, Squint Test, Strip-Box Test, and optical-detail ideas adapted from naplesblue/apple-design-skill at commit `060f4d3` on 2026-12-26 (MIT; see `third-party-notices.md`).
- **Source class:** label layout, grouping, type, color, and material rules as **Apple HIG** when they rest on a cited page. Label the diagnostic exercises and optical refinements **Implementation suggestion** or **Craft judgment**. Never present a third-party ratio, container budget, or signature style as an Apple rule.
- **Checked:** 2026-12-26. This file does not import the external anti-card quota, fixed hero ratios, mandatory band alternation, gradient recipes, decorative light orbs, device-frame drawings, or icon library.

## When to load

Load this file when planning a page's visual hierarchy before coding, reviewing a screenshot or CSS/template that feels generic, flat, repetitive, or card-heavy, or explaining where a visual problem actually lives in a codebase.

## Find the surface that decides the pixels

Before judging generated output, locate what actually sets its appearance. A content generator, Markdown file, CMS record, JSON feed, or API usually has no visual design of its own; the design moves through the theme, template, component styles, or rendering layer that consumes it.

Read that rendering layer and the rendered result when available. State the lever plainly, such as "the layout comes from the page template and its component styles, not from the article data." If only the content source is available, say the visual composition cannot be reviewed yet. Source: implementation suggestion; this prevents reviewing the wrong file.

## Plan hierarchy before polishing

For a new page or major redesign, write a short hierarchy brief before choosing boxes or decoration:

1. **Primary:** what a person should notice first and why it serves the screen's single job.
2. **Supporting:** the two or three groups that explain, qualify, or continue the primary task.
3. **Background:** dense lists, specifications, metadata, or secondary details that should stay easy to scan without competing.

The exact number of tiers is flexible: a settings screen, editor, or data table may deliberately have no heroic focal area. The point is to name relative importance before styling it. Apple's `layout.md › Visual hierarchy` asks for content ordered by importance, deliberate alignment and indentation, related items grouped, and progressive disclosure; `design-principles.md › Simplicity` says every element earns its place. The three-line brief is an implementation suggestion.

Do not turn the brief into a universal fixed ratio, a required card percentage, or one mandatory focal size. Those quotas are not Apple HIG.

## Run two fast diagnostics

### Squint Test

View the rendered screen at thumbnail size, unfocused, or blurred. Ask:

- What appears first, second, and third?
- Is that order the intended one for the task?
- Does one noisy accent, badge, shadow, or border steal attention from the primary content?
- Do unrelated areas look equally important because weight, color, scale, and spacing are flat?

If the answer is "everything at once," restore hierarchy with relative scale, weight, spacing, grouping, contrast, or progressive disclosure. Do not add decoration to compensate. Source: implementation suggestion grounded in `layout.md › Visual hierarchy`, `typography.md › Conveying hierarchy`, and `color.md › Best practices`.

### Strip-Box Test

In the browser inspector or mentally, temporarily suppress card fills, shadows, and decorative borders. Ask:

- Are groups still understandable from typography, alignment, indentation, separators, and whitespace?
- Does removing every container collapse the page into an undifferentiated list?
- Do borders and shadows clarify real grouping, elevation, or interaction, or merely repeat what spacing already says?

If hierarchy collapses, strengthen the underlying typography, spacing, alignment, or grouping first. Then restore any container that Apple's component pattern or the content genuinely needs, such as a grouped settings list, modal, popover, or a collection of distinct objects. Cards and panels are valid Apple patterns; the test is diagnostic, not a ban. Source: implementation suggestion; `layout.md › Visual hierarchy` explains grouping with negative space, container shapes, and separators.

## Check rhythm and optical detail

- **Repetition should serve the content.** Repeated rows are useful in tables and feeds; repeated large containers can flatten emphasis. Check whether consecutive sections or groups differ only because a template cycled through boxes. If so, consider whether one section should use a simpler row, a different density, or progressive disclosure. Do not force alternating backgrounds, columns, or surface polarity as a universal law. Source: Apple HIG (`layout.md › Visual hierarchy`, `design-principles.md › Craft`), implementation suggestion.
- **Keep type optical.** Use the scale and letter-spacing suggestions in `tokens.md` first. Large display text usually tolerates tighter tracking and leading than body text; small labels often need slightly more openness and weight. Tune by reading the real font at real sizes and locales, not by applying one tracking value everywhere. Source: Apple HIG (`typography.md › Using system fonts` notes optical sizing; `typography.md › Conveying hierarchy`), implementation suggestion.
- **Nested rounded shapes look concentric.** When a rounded child sits inside a padded rounded parent, start with an inner radius near the outer radius minus the inset, never below zero, then verify visually. Apple states concentric margins for Live Activity layouts; applying this geometric starting point to general web radii is a skill suggestion. See `tokens.md › Liquid Glass and materials`. Source: Apple HIG for the concept, implementation suggestion for the web formula.
- **Borders and shadows must do different work.** Check both in light and dark mode. A shadow can imply elevation while a border clarifies an edge, focus, or increased-contrast mode. If either is decorative noise, remove it and let spacing or tone carry the separation. Source: Apple HIG (`materials.md`, `layout.md › Visual hierarchy`), craft judgment.
- **Color stays a role, not decoration.** If accent fills, gradients, or colored bars appear only to energize a flat composition, restore hierarchy with layout and typography first; use Apple's semantic color roles and `tokens.md`. Source: Apple HIG (`color.md › Best practices`, `branding.md › Best practices`).

## Use composition suggestions without importing a style

These ideas can improve web craft when the product and Apple's platform rules call for them, but they are not a house style:

- An open layout can let content and typography lead instead of wrapping every region in a container.
- A focal, asymmetric, or editorial composition can clarify one product story, while a settings screen may correctly remain quiet and uniform.
- Thin separators, tabular numbers, shared alignment, and measured whitespace can make dense information easier to scan.
- Real imagery can carry emphasis when it represents the actual object; decorative gradients or placeholder art must not pretend to be content.
- A single signature moment is enough when it has a product reason; removing one accessory is often the stronger craft move.

Before using any of these, ask whether it improves the current task and survives Apple's principles of Purpose, Agency, Flexibility, Simplicity, Craft, and Delight. If it exists only to make the result look "more Apple," it is decoration.

## Review output

Lead with the actual visual lever and the highest-impact composition problem. Cite the Apple guideline for every claim that rests on Apple's authority, measure concrete values when available, and label the Squint Test, Strip-Box Test, hierarchy brief, and optical starting points as implementation suggestions or craft judgment.

Do not declare a design non-Apple merely because it uses cards, one surface polarity, equal columns, a modest headline, or a quiet hierarchy. Judge whether the composition serves the content and the platform conventions in front of it.

## Do and avoid

- **Do:** inspect the rendered result, name the real rendering file, state the content priority, and remove noise before adding style.
- **Do:** use Squint and Strip-Box as quick evidence-gathering exercises, then confirm findings against Apple's current HIG pages.
- **Avoid:** fixed container percentages, a mandatory headline-to-body ratio, a one-grid-per-page quota, forced alternating bands, generic "anti-card" rules, or any numeric taste rule presented as Apple guidance.
- **Avoid:** copying another project's gradients, light orbs, device frames, editorial advertising slots, or icon library as part of Apple's design language.
