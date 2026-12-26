# Framework implementation notes

## Purpose

Provide small, current implementation reminders for the frameworks this skill already names, without turning one framework's idioms into Apple rules. Use it after the platform review has decided what should happen; this file helps choose the APIs that make it happen cleanly.

## Authority and source class

- **Apple authority:** Apple HIG and `tokens.md` decide principles, platform conventions, appearance, type sizes, hit regions, motion settings, and accessibility expectations. A framework idiom never overrides them.
- **Supplemental source:** selected stack rules adapted from ui-ux-pro-max-skill (MIT; see `third-party-notices.md`). These are implementation suggestions, not Apple documentation.
- **Source class:** label every item **Implementation suggestion** unless it restates an Apple rule, which keeps the **Apple HIG** class. Framework API names are not proof that a version or platform supports them.
- **Checked:** 2026-12-23. The adapted stack catalog was checked against ui-ux-pro-max-skill commit 2f9be02; its API rows were marked verified 2026-08-13. Recheck the target framework version before shipping.

## When to load

Load only the section for the framework in front of you. Use it when reviewing implementation quality, choosing state or list primitives, wiring accessibility, handling motion, or translating Apple conventions into code.

## SwiftUI

| Area | Implementation suggestion |
| --- | --- |
| State ownership | Keep view-local value state private with `@State`; pass a `@Binding` to a child. For new deployment targets on iOS 17 and later, consider `@Observable` for model objects; keep `@StateObject` or `@ObservedObject` where the compatibility target requires it |
| Navigation | Prefer `NavigationStack` for a single column and `NavigationSplitView` for multiple columns where available. Use typed destinations instead of rebuilding an application-specific navigation model |
| Async lifetime | Start view-owned async work with `.task` so cancellation follows the view lifecycle. Hop UI mutations to the main actor, including observable model updates |
| Forms | Use `@FocusState` for field focus and the submit-label API that matches the keyboard's role. Keep labels visible, preserve input on error, and move focus deliberately after validation |
| Layout | Use stacks and semantic spacing first. Reach for `GeometryReader` only when size itself is needed, not as a default wrapper |
| Lists | Use lazy containers for long lists and stable identity for rows so state and focus survive updates |
| Text and motion | Prefer semantic font styles for Dynamic Type. Check the reduce-motion environment value before custom movement; do not hard-code a smaller accessibility experience |
| Accessibility | Add labels, values, hints, traits, and grouping based on meaning. Decorative images are hidden from assistive technology; controls expose their current state |
| Version check | Verify availability for every newer API, macro, or navigation type against the minimum OS in the project |

## Flutter

| Area | Implementation suggestion |
| --- | --- |
| Widgets and rebuilds | Prefer `const` constructors where possible, keep widgets focused, and localize state changes so a parent rebuild does not redraw a large tree |
| Controllers and streams | Dispose animation, text, scroll, and focus controllers; cancel stream subscriptions and timers in the owning state's disposal path |
| Lists | Use `ListView.builder`, `SliverList`, or another lazy builder for long lists, with stable keys for stateful rows and measured extent when known |
| Responsive layout | Use `LayoutBuilder` and constraints rather than fixed device widths. Translate adaptive size classes and safe areas deliberately |
| Navigation and back | Use `PopScope` on current Flutter versions for predictive and back handling; preserve state and route arguments predictably |
| Text scaling | Read the nonlinear text scaler through `MediaQuery.textScalerOf` and test the largest setting; do not globally clamp scaling to protect a brittle layout |
| Semantics | Wrap custom controls with `Semantics` or use native semantic controls so role, label, value, action, and state are announced |
| Motion | Check the platform's disable-animations or reduced-motion signal before custom motion. Use implicit animation for simple state and dispose explicit controllers |
| iOS-like surfaces | Cupertino widgets translate Apple's vocabulary only where the product intentionally targets that look. Do not import Material's 48 dp hit target as an Apple rule; `tokens.md` remains authoritative for Apple sizes |

## React Native

| Area | Implementation suggestion |
| --- | --- |
| Lists | Use `FlatList`, `SectionList`, or another virtualized list for long data; provide stable `keyExtractor` values and memoized row components |
| Touch | Prefer `Pressable` and native press feedback. Extend a small visual control with `hitSlop` so the effective target reaches the Apple size from `tokens.md` without inflating the artwork |
| Accessibility | Give controls `accessibilityRole`, `accessibilityLabel`, and the matching state; group related labels and hide decorative icons. Test with VoiceOver and platform accessibility settings |
| Text scaling | Keep font scaling enabled and test large text. Do not solve clipping with a global maximum font-size multiplier |
| Keyboard | Use `KeyboardAvoidingView` and safe-area insets so the active field and primary action remain reachable above the keyboard |
| Images | Provide dimensions or aspect ratio for remote images and a deliberate resize mode so media does not shift layout |
| Motion | Respect the platform reduce-motion setting. Run gesture and transform animation on the UI thread when the chosen animation library supports it |
| Async cleanup | Cancel fetches, subscriptions, animations, and timers on unmount. Avoid setting state after the screen is gone |
| Platform split | Use the runtime platform for genuinely different hit targets, back behavior, or permission flows; do not collapse every platform value into one number |

## Tauri and Electron

- **Use the web rules for the renderer.** Semantic controls, focus order, focus visibility, modal focus, text reflow, long-token wrapping, reduced motion, image dimensions, and lazy lists apply to the embedded web surface too.
- **Keep macOS conventions in the shell.** A macOS desktop app still needs a real menu bar, standard shortcuts, resizable windows, and native settings conventions (`the-menu-bar.md › Best practices`; `windows.md › Best practices`; `settings.md › Best practices`).
- **Do not hide the application frame.** Avoid removing browser behavior that assists navigation, zoom, selection, context menus, or accessibility without an explicit replacement. Custom drag regions must leave controls clickable and keyboard reachable.
- **Bridge permissions honestly.** Explain why the app needs files, screen, microphone, or network access, and request it in context (`privacy.md › Best practices`). The web renderer must not present a capability as available when the host refused it.
- **Handle focus across the boundary.** Moving between webview, native dialog, and native menu must not strand keyboard or screen-reader focus. Restore focus to the invoking control.

## HTML and Tailwind

| Area | Implementation suggestion |
| --- | --- |
| Media | Give images and SVGs intrinsic width and height or an aspect ratio; keep responsive sizing and intentional object fit |
| Focus | Keep a visible `focus-visible` state. Never use an outline removal without a replacement that meets `web-accessibility.md` |
| Touch | On narrow iOS-like layouts, reach the 44 by 44 px target through minimum size or an expanded pseudo-element or wrapper, without changing the visual rhythm |
| Motion | Keep transform and opacity motion interruptible. Use reduced-motion variants or a media query to remove non-essential movement |
| Theme | Define semantic custom properties once and map components to them. Avoid scattering raw palette classes through components or hard-coding a light-theme color into dark mode |
| Responsive components | Prefer intrinsic layout and container queries over device-width assumptions. Use complete static class names so the build can detect them |
| Long content | Combine `min-width: 0`, flexible wrappers, and long-token wrapping; wrap chip collections rather than clipping a fixed-height row |
| Assets | Keep the system font stack and avoid remote font links in self-contained output. Size icons consistently and align them to the adjacent text baseline |
| Tailwind version | Check the target major version before using directives or utilities that changed between releases. Treat version-specific syntax as an implementation detail, not an Apple rule |

## Limits

- Do not reproduce large catalogs of framework rules from another skill. These are the checks most likely to change whether the Apple design survives implementation.
- Verify API names against the target version and platform. A rule in this file never proves that an API exists, is available at the minimum deployment target, or behaves identically on another platform.

