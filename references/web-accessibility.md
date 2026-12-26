# Web accessibility implementation

## Purpose

Turn Apple's accessibility principles into browser checks that are easy to miss in reviews: focus that stays visible, modal focus containment, route announcements, status messages, non-drag alternatives, and user control over automatic motion. Use this file for HTML, CSS, React, Vue, Svelte, Tailwind, Tauri, Electron, and other web-rendered interfaces.

## Authority and source class

- **Apple authority:** Apple's Human Interface Guidelines and `tokens.md` remain authoritative for principles, platform conventions, focus appearance, control sizes, and trade-offs. Load `accessibility.md`, `focus-and-selection.md`, `modality.md`, `motion.md`, and the component pages in play before citing Apple.
- **Supplemental sources:** WCAG 2.2, WAI-ARIA Authoring Practices, and selected implementation rules adapted from ui-ux-pro-max-skill (MIT; see `third-party-notices.md`). They add browser mechanics; they do not redefine Apple's rules.
- **Source class:** In a finding, say **Apple HIG**, **WCAG 2.2**, **WAI-ARIA**, **Core Web Vitals**, or **Implementation suggestion**. Keep Apple text, computed values, skill suggestions, and not-verifiable values distinct as `tokens.md › Source classes` requires.
- **Checked:** 2026-12-23. Apple platform rules are checked against the HIG pages in this repository; browser rules are checked against WCAG 2.2, WAI-ARIA, and ui-ux-pro-max-skill commit 2f9be02.

## When to load

Load this file when a web screen has a keyboard path, modal or sheet, sticky or fixed chrome, asynchronous status, drag interaction, carousel, route transition, or an accessibility review that goes beyond contrast and labels. Pair it with `motion-and-performance.md` for reduced motion and with `forms-and-feedback.md` for forms.

## Focus and keyboard

| Check | Implementation | Source class |
| --- | --- | --- |
| Visible focus | Never remove the focus indicator without a replacement. Use the 3 px `--accent` ring with a 2 px offset, or at least a 2 CSS px perimeter with 3:1 state contrast. Focus appearance at that minimum is WCAG 2.4.13 AAA, so label it as a quality target, not the AA floor | Apple HIG (`focus-and-selection.md › Best practices`), WCAG 2.2 2.4.7 and 2.4.13, skill suggestion |
| Focus not obscured | Keep the focused control fully visible. Set scroll padding or scroll margins to clear sticky toolbars, fixed tab bars, chat launchers, cookie banners, and persistent overlays. WCAG's AA floor is partial visibility; full visibility is the stricter target here | WCAG 2.2 2.4.11 and 2.4.12, implementation suggestion |
| Skip link | Make "Skip to main content" the first focusable control on navigation-heavy pages, reveal it on focus, and point it to the main landmark | WCAG 2.2 2.4.1, WAI-ARIA |
| Logical order | Keep DOM order, visual order, and Tab order aligned. Do not use positive tab indices. Verify the whole path with a keyboard and Full Keyboard Access | Apple HIG (`keyboards.md › Best practices`), WCAG 2.2 2.4.3 |
| Names and state | Prefer native controls. Give every icon-only control a programmatic name that matches its visible purpose, and expose selected, pressed, expanded, current, invalid, or busy state | Apple HIG (`accessibility.md › Vision`), WCAG 2.2 4.1.2, WAI-ARIA |
| Decorative elements | Hide decorative icons beside visible text from assistive technology. A meaningful standalone icon needs a text alternative | Apple HIG (`accessibility.md › Vision`), WAI-ARIA |
| Standard keys | Preserve platform and browser shortcuts. Support Enter or Space activation, Tab traversal, Escape dismissal where dismissal is allowed, and arrow-key navigation only inside an established composite widget | Apple HIG (`keyboards.md › Best practices`), WAI-ARIA |

## Modals, sheets, and route changes

- **Prefer a native dialog.** Use the platform dialog element when it fits, or an equivalent dialog role with an accessible name and description. Apple still governs the task: a modal is short, scoped, has an obvious way out, and never stacks over another modal (`modality.md › Best practices`; `sheets.md › Best practices`).
- **Move focus in and restore it.** On open, move focus to the dialog heading, first meaningful control, or the task's starting point. Keep Tab and Shift+Tab inside while the modal is active. On close, return focus to the opener or the next logical control when the opener no longer exists. Source: WAI-ARIA and implementation supplement.
- **Handle Escape deliberately.** Escape closes a normal modal or sheet. If closing would discard edits, follow Apple's confirmation guidance instead of silently losing data (`modality.md › Best practices`). Source: Apple HIG plus WAI-ARIA.
- **Do not announce hidden pages as active.** Mark background content inert or hidden from the accessibility tree while the modal is active. Do not allow focus to leak into it. Source: WAI-ARIA.
- **Manage route focus.** After a single-page route change, move focus to the new page heading or main landmark and announce the page name when needed. Do not steal focus on every data refresh, and preserve browser back behavior. Source: WAI-ARIA and implementation supplement.
- **One live task.** A sheet or modal has one clear title and one obvious exit. If a dialog opens another, close the first before presenting the next (`modality.md › Best practices`; `sheets.md › Best practices`).

## Status and feedback

| Need | Implementation | Source class |
| --- | --- | --- |
| Polite status | Put meaningful asynchronous updates in one restrained status region with a complete phrase, such as "3 items in cart", not a bare number. Keep unrelated regions quiet | WCAG 2.2 4.1.3, WAI-ARIA |
| Urgent error | Use an assertive alert only for errors that need immediate attention. Keep the message visible until resolved or dismissed; do not auto-dismiss a failed save | Apple HIG (`feedback.md › Best practices`), WCAG 2.2 4.1.3, implementation suggestion |
| Loading | Expose a busy state without moving focus. Preserve layout and do not make screen readers repeat an animated indicator endlessly | Apple HIG (`loading.md › Best practices`), WAI-ARIA |
| Success | Confirm a significant completion, or state the new result in place. A routine success may use a short non-critical notice when the result is also visible elsewhere | Apple HIG (`feedback.md › Best practices`) |

## Non-drag and automatic interactions

- **Drag has an equivalent.** Reordering, resizing, scrubbing, map panning, and comparison sliders need a keyboard path and a single-pointer path that does not require dragging. Add named Move up, Move down, Move to position, zoom, or step controls beside the visual handle. Source: WCAG 2.2 2.5.7 and 2.1.1; Apple also requires alternatives to gestures (`accessibility.md › Mobility`).
- **Maps stay keyboard reachable.** Arrow keys pan, plus and minus zoom, markers are focusable, Enter opens details, and visible zoom buttons or search offer a non-drag path. Source: WCAG 2.2 2.1.1 and 2.5.7; `maps.md › Best practices`.
- **Automatic rotation has controls.** A carousel, ticker, or auto-advancing panel provides previous and next plus play or pause, stops when focus enters or the pointer rests on it, pauses offscreen and in hidden tabs, and stops rotation when reduced motion is requested. Source: Apple HIG (`accessibility.md › Vision`), WCAG 2.2 2.2.2, implementation suggestion.
- **Custom controls use native meaning.** Prefer a button, link, checkbox, radio group, switch, or select to a clickable container. Expose role, name, state, focus, and keyboard operation together. Source: WAI-ARIA and implementation supplement.

## Apple limits

- Keep the iOS and iPadOS hit region at 44 by 44 pt from `tokens.md`; do not replace it with Android's 48 dp or browser-only minimums. The WCAG web minimum is a floor, not an Apple rule. Source: Apple HIG (`accessibility.md › Mobility`; `buttons.md › Best practices`).
- Follow system appearance, Reduce Motion, Reduce Transparency, Increase Contrast, text size, and Full Keyboard Access. Do not add an app-specific appearance switch (`dark-mode.md › Best practices`).
- Keep `.visually-hidden` content available to assistive technology; use display removal only when content should be absent from everyone.

## Do and avoid

- **Do:** test focus on a scrolled page under every fixed bar, through every modal, and after every route change.
- **Do:** pair every visual state with a programmatic state and a non-color cue.
- **Avoid:** trapping focus, restoring focus to the page top after a dialog, leaving hover as the only detail path, cancelling paste, or treating one animated cue as the only notification.
- **Avoid:** citing a WCAG AAA criterion as mandatory AA, or presenting a browser implementation rule as Apple guidance.

