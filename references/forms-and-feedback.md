# Forms and feedback

## Purpose

Make long, error-prone, or interrupted data entry recoverable in real interfaces. This supplement covers validation timing, linked error summaries, input preservation, in-flight submission, password managers, IME composition, autosave, and unsaved-change protection without changing Apple's principles of agency, feedback, and forgiveness.

## Authority and source class

- **Apple authority:** `entering-data.md`, `text-fields.md`, `virtual-keyboards.md`, `feedback.md`, `alerts.md`, `undo-and-redo.md`, and `modality.md` govern purpose, labels, system input, dynamic validation, and recovery. Follow Apple where a native platform pattern differs.
- **Supplemental sources:** WCAG 2.2, WAI-ARIA, and selected form and feedback rules adapted from ui-ux-pro-max-skill (MIT; see `third-party-notices.md`). They refine web and cross-platform implementation.
- **Source class:** label each recommendation **Apple HIG**, **WCAG 2.2**, **WAI-ARIA**, or **Implementation suggestion**. Do not call a browser mechanics rule an Apple requirement.
- **Checked:** 2026-12-23 against the repository HIG pages, WCAG 2.2, WAI-ARIA, and ui-ux-pro-max-skill commit 2f9be02.

## When to load

Load this file for sign-up, checkout, settings, search, chat, feedback, upload, or any multi-step form; when a submit fails; when validation fires; when an edit can be lost; or when users type with an IME, virtual keyboard, password manager, paste, or assistive input.

## Labels, help, and validation

| Check | Do | Source class |
| --- | --- | --- |
| Persistent label | Give every field a visible label and a programmatic name. Keep the placeholder as an example or hint, not the only label | Apple HIG (`text-fields.md › Best practices`), WCAG 2.2 3.3.2 |
| Help before error | Put format requirements and helpful examples beside the field before failure. Use the right input mode and keyboard for the expected value | Apple HIG (`entering-data.md › Best practices`; `virtual-keyboards.md › Best practices`) |
| Validation timing | For most fields, validate a format after entry and blur; report an untouched empty required field on submit. Keep live feedback only where people need it while typing, such as password rules or character limits | Apple HIG (`text-fields.md › Best practices`), implementation suggestion |
| Clear stale error | Once a field has shown an error, recheck it while editing and remove the message, error style, and invalid state as soon as it passes. Recheck dependent fields such as password confirmation | Implementation suggestion, WCAG 2.2 3.3.1 and 3.3.3 |
| Actionable wording | Say what is wrong and how to fix it in the field's language. Avoid "Invalid", raw codes, blame, and apologies | Apple HIG (`writing.md › Best practices`), WCAG 2.2 3.3.3 |
| Error association | Connect each inline message to its field programmatically and expose the invalid state. Do not rely on red alone | WCAG 2.2 1.4.1 and 3.3.1, WAI-ARIA |
| Error persistence | Keep an error visible until the cause is corrected or the message is dismissed. Auto-dismiss only a non-critical success that is also available elsewhere | Apple HIG (`feedback.md › Best practices`), implementation suggestion |

## Error summary and focus

1. **Use a summary for multiple errors.** After a failed submit with two or more fields, place a titled error summary at the top of the form, before the fields. Source: WCAG 2.2 3.3.1 and WAI-ARIA.
2. **Make it reachable.** Give the summary a heading or labelled container that can receive programmatic focus, and move focus there after the failed attempt. Announce it once. Source: WAI-ARIA.
3. **Link every item to its field.** Each summary item names the field and links to the invalid control. Retain the same wording beside the field. Source: implementation supplement.
4. **Choose a single target when only one field failed.** Focus the invalid field, or the summary if it carries the only explanation; do not bounce focus during every blur. Source: implementation suggestion.
5. **Revalidate and clean up.** On resubmit, rebuild the summary, remove corrected items, and keep unresolved items. Source: implementation suggestion.

## Submission, recovery, and interruption

| Situation | Required behavior | Source class |
| --- | --- | --- |
| Before submit | Do not pre-disable Submit only because validity is hidden; let activation reveal what needs correction. On native Apple interfaces, follow Apple's entry-flow guidance and the platform's Continue or Done behavior | Apple HIG (`entering-data.md › Best practices`), implementation supplement for web |
| Request in flight | Disable only the submit action while the request is running, show a busy label or progress, block duplicate activation, and protect the write against duplicates | Implementation suggestion |
| Failed save | Keep every value the person entered, including passing and failing fields. Secret fields such as passwords may return empty. Mark only fields that need attention and offer retry | Apple HIG (`feedback.md › Best practices`), WCAG 2.2 3.3.7, implementation suggestion |
| Long form | Autosave a draft at a sensible cadence, show a quiet saved state and time, restore after interruption, and let people discard the draft deliberately | Implementation suggestion, Apple HIG (`feedback.md › Best practices`) |
| Unsaved changes | Track dirty state. Before closing a sheet, leaving a route, or unloading the page, explain what will be lost and offer specific choices such as Keep editing and Discard changes. Skip the prompt when nothing changed or after save | Apple HIG (`modality.md › Best practices`), implementation suggestion |
| Reversible action | Prefer immediate action plus Undo for routine reversible edits. Reserve confirmation for irreversible or high-impact operations and name the object | Apple HIG (`undo-and-redo.md › Best practices`; `alerts.md › Best practices`) |

## Input resilience

- **Allow paste and password managers.** Never cancel paste or drop events. Support autofill, one-time-code autocomplete, and password-manager behavior; validate the pasted value. Source: WCAG 2.2 3.3.8 and implementation supplement.
- **Do not block manual alternatives.** Authentication must not depend on a cognitive transcription test with no exception. Allow paste and passkeys, OAuth, or another non-cognitive method. Source: WCAG 2.2 3.3.8.
- **Never prepopulate a password.** Ask for it, or use biometric or keychain authentication. Source: Apple HIG (`entering-data.md › Best practices`).
- **Accept tolerant formats.** Normalize spaces, punctuation, country prefixes, and pasted formatting where the meaning is unambiguous; show the format you need. Source: implementation suggestion.
- **Protect IME composition.** During Chinese, Japanese, or Korean composition, Enter confirms the candidate and must not submit a chat, comment, or search field. Handle Enter only for the intended submit rule, ignore key repeats, preserve Shift+Enter and modifier behavior, and guard both composing state and the legacy composition key code. Keep a visible submit button for virtual keyboards. Source: implementation suggestion (`ui-ux-pro-max-skill` IME composition rule).
- **Keep choices easy.** Use pickers, menus, or segmented choices when selecting is easier than typing. Pre-gather data only when permission and context are honest. Source: Apple HIG (`entering-data.md › Best practices`).
- **Respect the keyboard.** Keep the active field and its submit action visible above the virtual keyboard, use the expected return key, and do not obscure controls or move focus unexpectedly. Source: Apple HIG (`virtual-keyboards.md › Best practices`; `text-fields.md › Best practices`).

## Do and avoid

- **Do:** preserve input after every failure, link errors to fields, and make recovery visible.
- **Do:** label saved, saving, queued, retrying, and offline states with text, not color alone.
- **Avoid:** resetting a form after a server error, validating on focus, showing an error while an untouched field is still incomplete, clearing a password manager, or submitting on composing Enter.
- **Avoid:** auto-dismissing a critical error, using a toast as the only record of failure, or hiding the submit action until every rule passes.

