# Accessibility and responsive behavior

Target WCAG 2.2 AA for the consuming application and evaluate complete tasks. This repository supplies patterns; it does not certify applications built from them. The standard is available at https://www.w3.org/TR/WCAG22/.

- Text generally needs 4.5:1 contrast; qualifying large text needs 3:1. Check actual backgrounds, alpha blending, gradients and every theme. Meaningful control boundaries and visual states need applicable non-text contrast. Decorative separators are a different case.
- Preserve semantic landmarks and heading order. Label fields and groups, name icon buttons, describe meaningful images, and hide decorative graphics from assistive technology.
- All actions need a keyboard path with visible focus. Dialogs require an appropriate focus lifecycle and escape/recovery behavior. Do not hide essential actions behind hover or a gesture alone.
- Associate errors with fields and describe a correction. Announce meaningful asynchronous status without making every progress tick a disruptive alert. Do not use color alone for status or selection.
- Use 44px targets as this design system's default for frequent controls. WCAG 2.2 AA's target-size criterion uses 24px with exceptions; the 44px criterion is AAA with its own exceptions. Design defaults and conformance rules are distinct.
- Reflow at 320 CSS pixels, preserve zoom and inspect 200% text enlargement. Tables or inherently two-dimensional content can have a deliberate scroll region with context; ordinary form controls and essential actions must remain reachable.
- Allow prose and long translated/RTL text to wrap naturally, while preserving short actions and meaningful figures through deliberate group reflow. Follow the [responsive component contract](responsive.md), not a blanket wrapping or nowrap rule. Use logical properties when practical. Do not rely on a font family declaration to guarantee that a particular font loaded.
- Honor reduced motion; keep visible feedback when animations stop. Avoid flashing and unnecessary autoplay. Audio needs a useful independent control and a non-audio path to essential meaning.
- Check browser contrast modes, pointer/keyboard switching, virtual keyboard occlusion and safe-area clearance. Desktop emulation is useful but does not prove physical-device behavior.

Run automated checks where available, then inspect the actual task separately. Record build, environment, input path, result and limits. Missing screen-reader or device evidence stays pending rather than becoming a pass.

## Shared automated scan gate

All browser-suite axe scans use `tests/helpers/accessibility.mjs`. The shared WCAG scope includes A and AA tags for 2.0, 2.1 and 2.2, including `wcag21a` and its Label in Name check. The ARIA crash regression retains axe's default rule set while using the same acceptance gate. External validation compares the configured scope against every installed WCAG A/AA rule and rejects direct scanner calls, local tag filters, exclusions and rule suppression elsewhere in the test sources.

Every scan saves its original result and a separate review containing the scope, page/state context, resolved findings and unresolved findings before asserting acceptance. Zero reported violations is required but is insufficient: unresolved incomplete findings also fail. A missing target, unsupported rule, unmeasurable paint or targetless incomplete result cannot pass silently.

Supported button contrast incompletes are resolved through the rendered label/pseudo-background measurements. Ordinary solid text is checked per text run, including descendants; the measurement checks character occlusion and restores scroll positions after inspecting offscreen text. Both require 4.5:1 for active text, conservatively including large text. Disabled controls are recorded explicitly as inactive, not active contrast passes. Unknown image, filter, blend, opacity or generated-text paint remains unresolved. Two-stop button text gradients retain their documented finite 17-sample limitation. This is bounded paint analysis, not a general pixel-based proof for arbitrary artwork, shadows or layouts.

The policy regressions deliberately test a visible/accessible-name mismatch, unknown and targetless incomplete results, unsupported gradients, poor descendant contrast, occlusion and the consumer button regression. Negative fixtures must fail acceptance; their recorded expected findings are not unresolved defects in the positive examples. Real findings must be corrected or investigated, never globally waived. These checks supplement the required manual acceptance below and do not certify an entire consuming application.

The app layer imports styles/forced-colors.css, generated from the shared semantic role names. In forced colors, it maps text, surfaces, links, controls and focus to system colors instead of retaining a dark theme's pale text on a forced light canvas. Native choice controls retain their state; explicit contrast assertions complement screenshot review. Preserve this relative stylesheet import when copying base.css.

## Executable acceptance fixtures

[Responsive compositions](../examples/responsive.html) adds toolbar, grouped field, paired navigation, bulk, metric and dialog examples. The [visual acceptance gate](responsive.md#visual-acceptance-gate) requires component-level checks and actual screenshot inspection across six representative widths and layout transitions. Record enlarged-text fixtures separately from actual browser zoom.

Serve examples/patterns.html and select design/mode through URL parameters. dir=rtl, spacing=expanded and size=200 combine layout stress cases; they are fixtures, not proof of browser zoom support. The expanded spacing fixture uses 1.5 line height, 2em paragraph spacing, .12em tracking and .16em word spacing. Tests exercise keyboard tabs, confirmation cancellation/focus return, error-summary recovery, pagination boundaries and axe checks. See docs/support.md for mandatory manual checks and untested environments.
