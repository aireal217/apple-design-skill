# Pre-delivery checklist

## Purpose

Give every review or build one final pass that feels like Apple rather than a pile of disconnected rules. Check the eight principles first, then verify the details that most often break: focus, state, appearance, safe areas, scaling, motion, text, and data.

## Authority and source class

- **Apple authority:** use `design-principles.md` and the HIG pages cited in `SKILL.md` as the rule. The checklist does not replace them or create new Apple values.
- **Supplemental sources:** selected app-polish, accessibility, and pre-delivery checks adapted from ui-ux-pro-max-skill; visual-composition diagnostics adapted from naplesblue/apple-design-skill; direct-manipulation and motion-review checks adapted from emilkowalski/skills; plus WCAG 2.2, WAI-ARIA, and Core Web Vitals where named. All three external sources are MIT; see `third-party-notices.md`.
- **Source class:** label an item **Apple HIG**, **WCAG 2.2**, **WAI-ARIA**, **Core Web Vitals**, or **Implementation suggestion** in the final notes. If an item uses a value, cite the class from `tokens.md`.
- **Checked:** 2026-12-26. The checklist is deliberately scoped to the frameworks and platforms this skill supports. Android-only rules and Material values are not imported.

## When to load

Load this file before delivering any build, redesign, code change, or full accessibility review. For a small component review, load only the sections that apply.

## Close with Apple's principles

- [ ] **Purpose:** the screen's single job is obvious and every major element serves it.
- [ ] **Agency:** people can explore, skip, cancel, undo, recover, and choose their input method.
- [ ] **Responsibility:** permissions, data use, destructive actions, and AI behavior are honest and in context.
- [ ] **Familiarity:** navigation, controls, gestures, terminology, and window behavior match the platform.
- [ ] **Flexibility:** compact, regular, landscape, resized window, large text, keyboard, touch, pointer, and supported writing directions hold together.
- [ ] **Simplicity:** an accessory has been removed where possible; nothing essential was removed with it.
- [ ] **Craft:** alignment, spacing, copy, focus, state, and transition feel finished.
- [ ] **Delight:** the product has an appropriate human quality, and it is not decoration covering a weak interaction.

## Visual and component craft

- [ ] Icons form one consistent family, weight, size system, and filled or outline role. No emoji acts as a structural icon. Decorative icons beside text are hidden from assistive technology; meaningful icons have a text alternative. **Apple HIG:** `icons.md`, `sf-symbols.md`, `accessibility.md › Vision`; icon implementation is a skill suggestion.
- [ ] Every tap, click, press, focus, selected, disabled, loading, error, and empty state is visibly distinct. Press feedback does not shift surrounding layout. **Apple HIG:** `buttons.md`, `feedback.md`, `focus-and-selection.md`.
- [ ] Light and dark appearances were both inspected with system semantic colors. Dividers, borders, scrims, icons, images, and states remain visible in both. There is no app-level appearance switch. **Apple HIG:** `dark-mode.md`, `color.md`, `materials.md`.
- [ ] Glass is confined to the floating control layer, never used as a content card, and turns into a solid elevated surface when transparency is reduced. **Apple HIG:** `materials.md › Liquid Glass`, `liquid-glass.md`.
- [ ] The screen has one point of view, one signature moment at most, intentional typography, and no generic template palette or framing that has no product reason. **Apple guidance plus craft judgment.**
- [ ] One accessory or decoration was considered for removal, and the result was either removed or deliberately retained.

## Visual composition

- [ ] Before judging generated output, identify the theme, template, component styles, or rendering layer that actually decides its appearance; do not critique only the Markdown, CMS record, or data source. **Implementation suggestion; `visual-composition-review.md`.**
- [ ] For a new page or major redesign, a short hierarchy brief names what should register first, supporting groups, and background detail without assigning a fixed size or container quota. **Apple HIG:** `layout.md › Visual hierarchy`, `design-principles.md › Simplicity`; the brief is an implementation suggestion.
- [ ] The Squint Test produces the intended order of attention: one noisy accent, badge, shadow, or border does not steal focus from the primary task. **Implementation suggestion grounded in Apple hierarchy guidance.**
- [ ] The Strip-Box Test leaves groups understandable through typography, spacing, alignment, indentation, or separators when decorative fills, shadows, and borders are suppressed. Cards and panels remain valid when Apple's component pattern or the content genuinely needs them. **Implementation suggestion; Apple HIG:** `layout.md › Visual hierarchy`.

## Layout, safe areas, and scaling

- [ ] Small phone, large phone, tablet, desktop pane or window, portrait, and landscape were tested at supported breakpoints. For web, include the narrow reflow width. **Apple HIG:** `layout.md › Adaptability`; web test width is WCAG 2.2.
- [ ] Content respects safe areas and system bars. Fixed headers, tab bars, bottom actions, sheets, and banners do not cover content or keyboard focus. **Apple HIG:** `layout.md › Guides and safe areas`, `scroll-views.md`; focus clearance is WCAG 2.2 2.4.11 and above.
- [ ] Dynamic Type or system text scaling reaches the largest supported size without losing content, controls, hierarchy, or focus. Web text reflows at 200% and narrow width. **Apple HIG:** `typography.md › Supporting Dynamic Type`; WCAG 2.2 1.4.4 and 1.4.10.
- [ ] Long URLs, IDs, user content, headings, chip collections, and numeric columns wrap, expand, truncate with disclosure, or reflow without page-level horizontal scrolling. **Implementation suggestion; WCAG 2.2 1.4.10.**
- [ ] Spacing and sizing follow the platform's rhythm and the values in `tokens.md`. No imported Material or arbitrary scale is presented as Apple's.

## Interaction, forms, and recovery

- [ ] Every interaction has immediate feedback; longer work has visible progress, cancellation where appropriate, and an error or empty outcome. **Apple HIG:** `feedback.md`, `loading.md`, `progress-indicators.md`.
- [ ] Modality is rare, scoped, one at a time, and has an obvious exit. Unsaved edits get a clear save, discard, or keep-editing path. **Apple HIG:** `modality.md`, `sheets.md`, `alerts.md`; focus containment is WAI-ARIA.
- [ ] Reversible actions prefer Undo; irreversible or destructive actions name the object and offer a safe cancel path. **Apple HIG:** `undo-and-redo.md`, `alerts.md`, `action-sheets.md`.
- [ ] Forms have persistent labels, appropriate input modes, tolerant validation, and actionable errors. Corrected fields clear stale errors. **Apple HIG:** `entering-data.md`, `text-fields.md`, `virtual-keyboards.md`; web error-summary mechanics are WCAG 2.2 and WAI-ARIA.
- [ ] Failed submission preserves input. Multiple errors get a linked summary with deliberate focus. Submit disables only in flight, with a busy state and duplicate protection. **Implementation suggestion; WCAG 2.2 3.3.1 and 3.3.7.**
- [ ] Paste, password managers, autofill, and one-time-code entry work. Authentication does not require an unnecessary cognitive transcription test. **WCAG 2.2 3.3.8; Apple HIG:** `entering-data.md`.
- [ ] IME composition Enter does not submit chat, search, or comments; Shift+Enter and the intended modifier policy still work. **Implementation suggestion; `forms-and-feedback.md`.**
- [ ] Long forms autosave when interruption is plausible, and leaving with unsaved changes explains the consequence. **Implementation suggestion; Apple HIG:** `modality.md`.

## Accessibility

- [ ] Keyboard-only use reaches every action in a logical order, with visible focus that is not hidden by sticky UI or persistent overlays. **Apple HIG:** `accessibility.md › Mobility`, `keyboards.md`; WCAG 2.2 2.1.1, 2.4.3, 2.4.7, 2.4.11.
- [ ] Modals move focus inside, contain it while open, close with Escape when dismissal is allowed, and return focus to the opener. **WAI-ARIA; Apple HIG:** `modality.md`.
- [ ] Screen-reader order matches visual order. Icon-only controls have names, decorative elements are hidden, states are exposed, and async status is announced once with context. **Apple HIG:** `accessibility.md › Vision`, `voiceover.md`; WAI-ARIA.
- [ ] Color is never the only signal. Text meets the skill's 4.5:1 floor in both modes; meaningful non-text graphics and states meet 3:1. **Apple HIG plus `tokens.md`; WCAG 2.2 1.4.1, 1.4.3, 1.4.11.**
- [ ] Hit regions meet Apple's sizes in `tokens.md`: 44 by 44 pt for iOS and iPadOS, 28 by 28 pt default for macOS. Extend the region without changing visual bounds when needed. **Apple HIG:** `accessibility.md › Mobility`, `buttons.md › Best practices`.
- [ ] Reduce Motion, Reduce Transparency, Increase Contrast, reduced motion on the web, and supported caption or audio alternatives all have a designed response. **Apple HIG:** `accessibility.md › Vision`, `motion.md`, `materials.md`.
- [ ] Dragging, swiping, hover, and gesture-only actions have keyboard and single-pointer alternatives. **Apple HIG:** `accessibility.md › Mobility`; WCAG 2.2 2.5.7 and WAI-ARIA.
- [ ] Auto-rotating content has play or pause and previous or next controls, stops on focus and hover, pauses offscreen, and stops under reduced motion. **WCAG 2.2 2.2.2; Apple HIG:** `accessibility.md › Vision`.

## Motion and performance

- [ ] Motion is purposeful, brief, cancellable, and never blocks input. The interface becomes correct and operable without waiting for an animation to finish. **Apple HIG:** `motion.md`; state independence and interruption are implementation suggestions.
- [ ] Press feedback begins on pointer down; a drag follows the pointer 1:1 from the grab point, captures the pointer, and rejects extra touches that would make the object jump. **Apple HIG:** `gestures.md › Best practices`, `drag-and-drop.md › Providing feedback`; pointer mechanics are implementation suggestions.
- [ ] Rapid input interrupts and retargets from the current on-screen value. Flick-like gestures preserve release direction and velocity into the settle animation; over-drag resists progressively at a boundary. A keyboard or single-pointer alternative exists. **Apple HIG:** `gestures.md › Best practices`, `drag-and-drop.md › Best practices`; gesture physics are implementation suggestions.
- [ ] Transitions name exact properties, use transform and opacity where possible, avoid `transition: all` and `scale(0)` entrances, stay origin-aware, and send enter and exit along the same path. Stagger never delays access to content or controls. **Implementation suggestion; Apple HIG:** `motion.md › Providing feedback`.
- [ ] Animation does not cause layout jitter, and timers, observers, animation frames, listeners, and gesture recognizers are cleaned up. **Implementation suggestion.**
- [ ] Reduced motion removes spatial, zooming, parallax, repetitive, and peripheral movement with a scoped override; helpful opacity, color, focus, and state cues remain available. **Apple HIG:** `accessibility.md › Vision`, `motion.md`; WCAG 2.2 2.3.3.
- [ ] Images and media reserve space. Lists virtualize when needed. Routes and heavy media load on demand. Field performance is checked against Core Web Vitals targets when applicable. **Core Web Vitals; implementation suggestion.**
- [ ] Loading states preserve layout, empty states invite the next action, and errors remain visible with recovery. **Apple HIG:** `loading.md`, `feedback.md`.

## Charts and maps

- [ ] The chart type fits the data relationship, uses common forms, and has a title and takeaway summary. **Apple HIG:** `charting-data.md`, `charts.md`.
- [ ] A data table or equivalent, keyboard-readable values, direct labels, patterns or shapes, and non-hover details exist. **Apple HIG:** `charts.md › Enhancing the accessibility of a chart`; WCAG 2.2.
- [ ] Loading, empty, partial, stale, and error states are explicit. Live updates do not steal focus and can pause. **Apple HIG:** `loading.md`, `charts.md`; implementation suggestion.
- [ ] Maps have non-drag navigation, keyboard markers, readable data ramps, muted basemap where appropriate, clustering where useful, reduced-motion camera behavior, and correct attribution. **Apple HIG:** `maps.md`; WCAG 2.2.

## Delivery note

State what was checked, at which appearances and sizes, and what could not be verified from the artifact. A short honest limit is stronger than a blanket "fully accessible" claim. If anything Critical remains, do not call the work ready.

