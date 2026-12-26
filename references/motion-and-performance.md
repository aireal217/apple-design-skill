# Motion and performance

## Purpose

Keep motion purposeful, brief, interruptible, physical, and optional while making interaction feel immediate. This supplement combines Apple's motion and loading guidance with concrete web checks for response, direct manipulation, gestures, springs, shared elements, animation review, asynchronous work, media, lists, and Core Web Vitals.

## Authority and source class

- **Apple authority:** `motion.md`, `accessibility.md › Vision`, `feedback.md`, `gestures.md`, `drag-and-drop.md`, `loading.md`, `materials.md`, and `charts.md` govern purpose, direct manipulation, feedback, cancellation, accessible motion, progress, and perceived continuity. Apple's values in `tokens.md` remain authoritative.
- **Supplemental sources:** WCAG 2.2, Core Web Vitals, selected rules from ui-ux-pro-max-skill, and fluid-interface, gesture, spring, vocabulary, and motion-review ideas adapted from emilkowalski/skills and naplesblue/apple-design-skill (all MIT; see `third-party-notices.md`).
- **Source class:** label timing, spring, curve, frame, and review heuristics as **Implementation suggestion** or **Core Web Vitals**; label pause and motion controls as **WCAG 2.2**; label purpose, realistic feedback, direct-manipulation expectations, reduced motion, and loading principles as **Apple HIG**.
- **Apple boundary:** third-party notes sometimes describe Apple WWDC examples. This skill does not treat any numeric spring, curve, duration, or frequency threshold as Apple HIG unless `tokens.md` or a cited HIG page states it. Use `tokens.md` first; third-party values are starting points only.
- **Checked:** 2026-12-26. Core Web Vitals thresholds are the "good" field targets at the 75th percentile.

## When to load

Load this file when adding or reviewing transitions, press feedback, pointer-down response, drag, swipe, sheets, menus, popovers, shared elements, springs, motion vocabulary, animation code, reduced motion, loading states, skeleton screens, long lists, images, fonts, route bundles, charts, maps, or any report of jank, delay, or motion discomfort.

## Decide whether and how much to animate

Apple says to add motion purposefully, keep feedback realistic to the gesture, favor brevity and precision, generally avoid motion on frequent UI interactions, and let people cancel motion (`motion.md › Best practices`; `motion.md › Providing feedback`). A frequency heuristic can make that review concrete, but it is an implementation suggestion, not an Apple threshold:

| Frequency | Third-party review heuristic |
| --- | --- |
| Very high frequency: keyboard shortcuts, command palette, rapid navigation | Prefer no decorative animation; keep only an instant state change or minimal necessary feedback |
| Frequent: repeated hovers, row navigation, list actions | Reduce duration and distance, or remove the effect |
| Occasional: sheets, dialogs, toasts, drawers | Standard brief transition if it clarifies state or location |
| Rare or first-time: onboarding, completion, celebration | May carry a more expressive moment when it fits the product's emotion |

Valid reasons to animate are feedback, state indication, spatial continuity, explanation, and preventing a jarring change. Correctness must never depend on an animation finishing.

## Response and direct manipulation

- **Acknowledge input immediately.** Press feedback should begin on pointer down rather than waiting for release or click. For web build mode, the press suggestion in `web-build.md` is 0.97 scale and 0.85 opacity over the 0.15 s fast token; native controls should keep their platform feedback. Source: Apple HIG (`gestures.md › Best practices`; `feedback.md › Best practices`), skill suggestion.
- **Track a drag 1:1.** Keep the object attached to the pointer from where it was grabbed, not snapped to its center. Update continuously during the gesture. Source: Apple HIG (`gestures.md › Best practices`; `drag-and-drop.md › Providing feedback`).
- **Use pointer capture carefully.** Pointer Events capture keeps a drag alive outside the element's bounds. Preserve cancel-by-drag-away or Escape semantics, and ignore additional touch points after the gesture starts so another finger cannot make the object jump. Source: implementation suggestion.
- **Separate tap from drag with minimal hysteresis.** When taps and drags compete, a small directional threshold can prevent accidental drags. About 10 CSS px is a third-party starting point, not an Apple value; tune it for pointer type and test that it does not add a disambiguation delay.
- **Record velocity, not only position.** Keep a short recent position-and-time history so release speed and direction are available. On release, velocity direction decides whether to reverse or commit, and release velocity should hand off into the settle animation when the gesture is physically throwable. Source: implementation suggestion.
- **Project momentum only for flick-like interactions.** A common third-party projection is `projected = current + (v / 1000) * d / (1 - d)` with release velocity `v` in px/s and `d` around 0.998; snap to the target nearest that projection, then animate with the release velocity. Do not invent custom swipe navigation when an Apple system gesture or control already fits. Source: implementation suggestion; platform choice is Apple HIG (`gestures.md › Best practices`).
- **Resist progressively at boundaries.** Instead of a hard stop, a rubber-band curve can slow over-drag. One third-party starting point is `resisted = overshoot * dimension * 0.55 / (dimension + 0.55 * abs(overshoot))`. Use it only for genuinely draggable elements and provide a non-drag alternative. Source: implementation suggestion; Apple HIG (`drag-and-drop.md › Best practices`).

## Choose transitions, springs, or keyframes

| Situation | Implementation | Source class |
| --- | --- | --- |
| Predefined enter or exit | Prefer a CSS transition on specific transform and opacity properties. Start from the live current value, keep enter and exit on the same path, and usually make exit faster than entrance. Use `@starting-style` only when browser support and a fallback are available | Apple HIG (`motion.md › Providing feedback`), implementation suggestion |
| Rapidly retriggered or reversible UI | Use a CSS transition, a retargetable spring, or WAAPI so a new input redirects from the current frame. Reserve keyframes for ambient or one-shot motion where restarting from zero cannot disrupt the interaction | Implementation suggestion |
| Gesture-driven drag, flick, or sheet | Use a spring or velocity-aware WAAPI/JavaScript animation that starts from the current value and accepts release velocity. A critically damped default avoids overshoot; add bounce only after a gesture carried momentum or when the product's emotion supports it | Implementation suggestion |
| Glass or translucent surface | Prefer opacity plus a small transform from the current position. Blur and saturation animation can be expensive; animate them only when measured, necessary, and disabled for reduced transparency. Do not make blur animation mandatory for Liquid Glass | Apple HIG (`materials.md › Liquid Glass`), implementation suggestion |
| Hold-to-confirm control | A deliberate press phase can progress slowly and linearly; cancel or release should respond quickly. Keep a normal button or other non-hold path for important actions and expose progress in more than one sensory channel | Apple HIG (`gestures.md › Best practices`; `accessibility.md › Mobility`), implementation suggestion |
| Group entrance | Stagger only decorative or non-blocking groups, often with about 30 to 80 ms between items as a third-party starting point. Never delay access to content or interaction for the stagger | Implementation suggestion |

Third-party spring notes use two designer-friendly ideas: a damping ratio where 1.0 is critically damped with no overshoot, and a response value that feels like time-to-target rather than fixed duration. Values such as damping 1.0 with response 0.3 to 0.4 s, or damping around 0.8 only for a momentum gesture, are implementation suggestions from those notes, not verified Apple tokens. Different spring libraries expose different parameters; verify the library and the target platform.

For easing and timing:

- Use the motion values in `tokens.md` first: the 0.3 to 0.4 s sheet suggestion, 0.15 s fast token, and sheet curve. When no skill value covers the case, third-party starting points include 0.10 to 0.16 s for press feedback, 0.125 to 0.20 s for tooltips and small popovers, 0.15 to 0.25 s for dropdowns, and 0.20 to 0.50 s for larger sheets or drawers. Do not import an absolute "under 300 ms" rule or these ranges as Apple HIG.
- Entering or exiting elements usually respond best to a fast-start, slow-end curve; movement already on screen may use ease-in-out. Be cautious with ease-in on direct input because it delays the first visible response. A strong ease-out starting point is `cubic-bezier(0.23, 1, 0.32, 1)`, but it is a third-party suggestion and does not replace the skill's sheet curve.
- Specify exact transition properties. Avoid `transition: all`, which can animate unintended layout, paint, or inherited properties.
- Do not animate from `scale(0)`. Start from a small visible scale, commonly around 0.9 to 0.97 with opacity, so the element has a physical origin.
- Anchor a popover, menu, or tooltip to its trigger with `transform-origin`; a centered modal may remain centered. Enter and exit along the same path so the return direction is predictable.

## Spatial continuity and motion vocabulary

| Term | Meaning for review |
| --- | --- |
| Origin-aware animation | An element grows from the trigger that caused it rather than from an unrelated center |
| Interruptible animation | New input can redirect the motion from its current on-screen value without waiting or jumping |
| Velocity handoff | The settle animation inherits the gesture's release speed and direction instead of starting from rest |
| Momentum projection | Release velocity predicts a resting point before snapping to a target |
| Rubber-banding | Movement beyond a boundary meets increasing resistance and settles back naturally |
| Shared element transition | One clear element travels or transforms between two views while its identity stays legible |
| Layout animation | Reordering or resizing is measured and animated with transforms, often using a FLIP technique |
| Stagger | Related items enter in a short sequence rather than all at once |
| Asymmetric timing | A deliberate press phase may be slower while release, cancel, or system response is fast |
| Clip-path reveal | A shape uncovers content from an edge; provide a non-motion equivalent when it carries meaning |
| Materialize | A surface gains depth through coordinated opacity and subtle scale or position rather than a plain fade |

For a shared layout change, measure the before and after rectangles and animate the difference with transforms, then remove temporary layer hints. Do not chain several competing transforms around one transition. Source: Apple HIG (`motion.md › Providing feedback`), implementation suggestion.

## Loading and perceived speed

- **Respond within about 100 ms.** A press, toggle, or selection should acknowledge immediately. If work continues, acknowledge that it is running without moving focus. Source: implementation suggestion, informed by the repository's historical feedback note.
- **Show something early.** Display stable content, a placeholder, or progress as soon as possible when someone would otherwise wait. Keep layout dimensions stable and avoid replacing the whole page with a spinner (`loading.md › Best practices`).
- **Match feedback to duration.** Do not flash an indicator for near-instant work. For a wait longer than "a moment or two", use a determinate indicator when duration is known and an indeterminate one when it is not (`loading.md › Best practices`). Do not import a universal 300 ms cutoff as Apple guidance.
- **Preserve place.** Reserve image dimensions or aspect ratio before media loads. Reserve common text or skeleton space, use font fallback that keeps layout similar, and never cause content to jump under an active pointer or keyboard focus. Source: Core Web Vitals, implementation suggestion.
- **Keep failures recoverable.** A loading region ends in content, an actionable empty state, or an error with retry. Preserve surrounding content and user input. Source: Apple HIG (`loading.md › Best practices`; `feedback.md › Best practices`).

## Performance checks

| Area | Check | Source class |
| --- | --- | --- |
| Main thread | Keep each animation frame within the roughly 16.7 ms budget at 60 Hz, measure real devices, and move unavoidable heavy work off interaction. This is a performance target, not an Apple duration token | Implementation suggestion |
| Compositor | Prefer transform and opacity. Avoid continuously animating width, height, top, left, margin, or filter-heavy effects. Use a measured FLIP technique for layout changes and remove `will-change` or temporary layers after motion | Implementation suggestion |
| Direct style updates | For per-frame drag, set transform on the moving element rather than updating a CSS variable on a parent that many children inherit, which can cause broad style recalculation | Implementation suggestion |
| CSS, WAAPI, and libraries | CSS transitions/animations and WAAPI can handle many predefined or programmatic animations efficiently; JavaScript-driven springs are useful when velocity and interruption demand them. Do not assume a library shorthand is compositor-driven; measure it in the browser | Implementation suggestion |
| Interaction | Target Interaction to Next Paint at or below 200 ms at the 75th percentile, Largest Contentful Paint at or below 2.5 s, and Cumulative Layout Shift at or below 0.1 in field data | Core Web Vitals |
| Images | Provide intrinsic width and height or an aspect ratio, use responsive sizes, lazy-load offscreen images, and decode without blocking the first interaction | Core Web Vitals, implementation suggestion |
| Lists | Virtualize or window long lists and keep row identity stable. Do not mount thousands of interactive elements at once | Implementation suggestion |
| Computation | Debounce or throttle high-frequency input where appropriate, avoid layout reads and writes interleaved in one frame, and cache expensive derived values | Implementation suggestion |
| Routes and media | Split non-critical routes or heavy features, preload only what the next interaction needs, and avoid loading large media until requested | Core Web Vitals, implementation suggestion |
| Cleanup | Cancel timers, animation frames, observers, subscriptions, fetches, and gesture recognizers when a view disappears. Pause work that is offscreen or in a background tab | Implementation suggestion |

## Accessible motion

- **Reduced motion.** When reduced motion is requested, remove automatic, repetitive, zooming, scaling, parallax, and peripheral movement. Use an instant state or a short fade that preserves comprehension. Source: Apple HIG (`accessibility.md › Vision`), WCAG 2.2 2.3.3, `tokens.md`.
- **Do not erase every cue.** Keep brief opacity, color, focus, and state transitions that aid comprehension. Avoid a blanket near-zero-duration override that turns the whole interface into a strobing sequence or removes helpful feedback; scope the change to spatial motion and loops. Source: implementation suggestion.
- **Gate hover-only effects.** Wrap decorative hover motion in a media query for devices that support hover and fine pointing. Touch devices can mimic hover on tap, causing a false state. Source: implementation suggestion.
- **Handle transparency and contrast preferences.** A translucent web surface should become solid when reduced transparency is requested, and increased-contrast mode should strengthen separators and edges. See `pre-delivery-checklist.md`. Source: Apple HIG (`accessibility.md › Vision`; `materials.md › Liquid Glass`), implementation suggestion.
- **Never make motion the only signal.** Pair it with text, shape, state, sound, or haptics where available. Source: Apple HIG (`motion.md › Best practices`; `feedback.md › Best practices`).

## Reviewing motion code

Review in this order so a decorative polish suggestion never hides a broken interaction:

1. **Remove or shorten.** Is this motion necessary for feedback, state, origin, or continuity? High-frequency and keyboard-driven actions usually benefit from less.
2. **Check state safety.** Does the interface wait for an animation end before becoming correct or operable? Can rapid input interrupt and redirect it?
3. **Check origin and path.** Does a popover start from its trigger, does enter match exit, and does anything scale from zero?
4. **Check gesture physics.** Does direct manipulation track 1:1, preserve the grab point, capture the pointer, reject extra touches, inherit release velocity, and resist boundaries smoothly?
5. **Check performance.** Are properties compositor-friendly, is the main thread measured under load, and are expensive blur/filter effects justified and cleaned up?
6. **Check timing and cohesion.** Do easing, duration, bounce, and distance fit the product's emotion and the component's frequency? Prefer deleting an uncertain effect over polishing it.
7. **Check accessibility.** Reduced motion, reduced transparency, increased contrast, keyboard alternatives, non-drag alternatives, and hover gating all work.
8. **Observe carefully when feel is uncertain.** Slow an animation 2 to 5 times, inspect it frame by frame, and test gestures on a real device. Use the main skill's review format; in each Fix, give the concrete before-and-after CSS or behavior when available.

## Do and avoid

- **Do:** test reduced motion, slow CPU, slow network, hidden tab, rapid repeated input, interrupted gestures, and a long list.
- **Do:** let animation decorate a state that is already correct and available to assistive technology.
- **Avoid:** depending on transition completion for state, animating layout boxes continuously, running decorative loops forever, or showing an endless spinner with no explanation.
- **Avoid:** making `transition: all`, `scale(0)` entrances, ungated hover motion, keyframes on rapidly retriggered UI, or non-accessible gestures a default.
- **Avoid:** quoting third-party durations, spring values, frame budgets, or Core Web Vitals numbers as Apple values; identify their source class.

