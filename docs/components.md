# Component contracts

The [catalog](../examples/catalog.html) is an offline-capable HTML/CSS reference with optional local preview interactions. [components/index.mjs](../components/index.mjs) exports escaped HTML helpers. It does not connect persistence or services. All user-supplied strings are escaped; helpers validate variants and require visible field/choice labels. Load [styles/app.css](../styles/app.css) once.

## Buttons and icon buttons

Use a native button for an action, with an explicit type. Use an anchor with a meaningful destination for navigation. `pl-button` supports strong, regular, light, outlined, outlined-gradient, borderless and borderless-gradient appearances, with lg/md/sm/xs sizes. Icon buttons add `pl-button--icon`; squared buttons add `pl-button--square`.

Represent default, hover, pressed, focus, disabled, loading and skeleton states. Focus must remain visible. Disable a pending action when duplicate activation is invalid and keep an accessible label while its appearance changes. Skeletons are placeholders, not actionable unlabeled controls. Every icon-only action needs an accessible name describing its purpose. The recommended app layer expands small library sizes to at least 44px targets. It does not change the foundation scale.

## Consumer overrides and state acceptance

The button's visible background is painted by `::after`; the button element's background can be transparent. Changing `color` or `background` on the button, label or pseudo-element can separate text from the surface that appears on hover or press. A white element background does not establish a white background behind its text.

Load `styles/app.css`, optional pattern/responsive styles, then application CSS. Keep component paint in its existing semantic-token mapping. Customize layout with ordinary CSS and change a coherent set of public semantic roles in a scoped theme when a different palette is authorized. Do not override private `--_bg`/`--_fg` variables or force paint with `!important`. Generic application button rules must use `button:not(.pl-button)` so they do not repaint collection buttons. Typography, spacing and layout overrides still need responsive review.

For example, a local variant can map the regular button's default/hover/pressed surfaces and text together:

```css
.app-variant {
  --button-regular-default: var(--background-surface-light);
  --button-regular-hovered: var(--background-surface-regular);
  --button-regular-pressed: var(--background-surface-strong);
  --button-regular-text: var(--text-strong);
}
```

Validate every selected design/mode after customization. These roles are a starting example, not permission to assume that arbitrary replacement colors have adequate contrast.

Run `npm run check:overrides` for repository consumers, or `npm run check:overrides -- path/to/app.css` for application styles. The PostCSS guard follows local CSS imports and inspects CSS plus embedded HTML/Vue/Svelte style blocks. It rejects direct paint on known `.pl-*` selectors, generic button collisions, private variable overrides, forced paint/token declarations and nonsemantic UI colors. Core collection files are an explicit trusted boundary. Component paint remains prohibited even if its value is a token: an unrelated text token can still conflict with a state background.

System-color adaptations inside an exact `@media (forced-colors: active)` block are permitted. A non-component illustration/background may use a declaration-local `/* pagelove-paint-exception: specific reason of at least twenty characters */` comment. Such comments cannot exempt component paint, generic button collisions or `!important`. Review exceptions; they do not certify contrast. Unknown aliases, literal fallbacks and remote imports require resolved local CSS or a deliberate revision. The static guard does not infer every DOM/class combination, inspect JavaScript style objects or execute framework preprocessing: supply compiled CSS and test the actual rendered application, including inline/dynamic styles.

Lint consumer-owned CSS separately from the library. If your build combines vendor and application CSS, lint the compiled application portion before concatenation, then test the final combined output in the browser. Trusted imports are the original collection files in this checkout; a copied or modified library bundle is not automatically trusted just because it has the same filename.

The [consumer browser fixture](../tests/fixtures/consumer-buttons.html) loads real application overrides after the library and optional composition layers. Its [state tests](../tests/button-states.spec.mjs) exercise actual hover, held pointer press and keyboard focus in normal colors for all seven button appearances and eight design/mode combinations. They measure the composed background under the label, including `::after`, and require at least 4.5:1 active text contrast and a visible 3:1 focus indicator. Forced-colors checks remain separate. Gradient text uses a recorded finite sample of its computed two-stop gradient; unsupported image/filter/blend stacks fail as unresolved and need further review.

The intentionally bad [conflict fixture](../tests/fixtures/consumer-conflict.css) must be rejected by lint and produce failing hover/pressed contrast while passing at rest. It is test data, never an application override to copy. Every browser-suite scan uses the [shared accessibility gate](accessibility.md#shared-automated-scan-gate), records axe incomplete results and fails unresolved findings. Supported button, native navigation-link and solid-text contrast measurements, or explicit inactive-control records, explain each accepted incomplete result. Native anchors with `href` and `pl-button` use the same measured component paint stack as buttons. `aria-disabled` does not deactivate a link or exempt its contrast. Unknown rules, targets and unsupported paint are not silently counted as passes.

Open the [button state matrix](../examples/button-states.html) to review normal, hover, pressed and focus side by side across all designs/modes. These preview classes illustrate appearances; native interaction tests establish actual behavior. Consuming apps must repeat the checks with their final stylesheet order and content, and report the screenshots and states actually inspected.

## Responsive Component Behavior and Visual Acceptance

Read the [responsive contract](responsive.md) before placing controls in toolbars, metric grids or dialog footers. Short actions and meaningful figures need space to remain intact; related controls reflow as complete groups. Prose wraps naturally. Emergency wrapping in the base styles is a last-resort readability safeguard, not a composition strategy. Use the opt-in [responsive layouts](../styles/responsive.css) and [interactive examples](../examples/responsive.html), then report the actual width/state matrix and inspected screenshots.

## Links

Use `pl-link--default` for standalone links and `pl-link--inline` for links in prose. Native underline, visited state, focus and useful link text matter more than decorative icons. Do not make a disabled-looking anchor navigate unexpectedly; if there is no destination, describe availability as text.

## Fields: basic, password and phone

Use `pl-field` with a visible label, `pl-field__control`, `pl-field__input` and an optional `pl-field__hint`. Labels reference a stable unique input ID. Associate hints and errors with `aria-describedby`; set `aria-invalid="true"` for an invalid value. Do not substitute placeholder text for a label. Keep a value when validation fails and explain the correction.

Use native input types and appropriate autocomplete/inputmode. Password fields use the browser's `type="password"` rather than a second string masked with asterisks; changing visibility keeps the same underlying value. The catalog provides a named visibility button with pressed state. Do not log or store passwords in a component demo. Phone input accepts an international number; a country selector is optional and must not silently reinterpret stored data. Actual phone verification requires a separate service contract.

## Verification codes and segmented PIN

The source library includes segmented PIN cells, 4–8 digits, with empty/incorrect error feedback. This repository recommends one native input with numeric input mode, one-time-code autocomplete and a visible digit-count hint. It preserves paste, autofill and a single accessible name without custom key movement. This is an intentional adaptation, not a claim to reproduce the original segmented interaction.

If implementing segmented cells, define paste distribution, backspace, selection, focus order, error clearing and current-value serialization. Keep an equivalent accessible single-field route. A component only collects a code; it does not establish its validity or security.

## Checkbox, radio and switch

Use native checkboxes for independent selections; a group can use a fieldset and legend. Use same-name native radio buttons for exclusive selections, with one group legend. A switch uses a native checkbox with `role="switch"` for a labeled setting; state must remain available to assistive technology. Labels form part of the target.

The library supports left/right labels and top-aligned switch labels, plus disabled/loading/skeleton appearances. A loading appearance alone must not leave an action repeatable when the operation needs duplicate protection. Native states and application acceptance remain distinct. Keep skeleton labels present or provide a named loading region rather than interactive placeholders.

## Progress indicators

Indeterminate progress has a name and no invented percentage. Determinate progress has bounds and an actual value. The source library includes radial sizes xxs/xs/sm/md/lg/xl (16/24/32/40/48/56px) and progress/done/error presentations. Adjacent visible text must explain completion or failure and the available next action.

The helper provides a radial determinate indicator; the catalog also demonstrates native `progress`. Clamp numeric values to the supported range and reject non-finite values. Progress reaching 100% is evidence only for the measured operation, not proof of external delivery. Reduced-motion mode stops decorative spin while preserving the loading label.

The size option applies to both determinate and indeterminate helpers: xxs/xs/sm/md/lg/xl correspond to 16/24/32/40/48/56 CSS pixels. Icon-only pending buttons include the original action and an in-progress indication in their accessible name.

## Integration limits

Checkbox helper markup includes both check and mixed-state glyphs; set the native input's indeterminate property for a partial selection. Keep the glyph container hidden from assistive technology because the native input owns the state. The app layer lets long choice labels wrap, keeps control graphics from shrinking, and uses native checkbox/radio/switch rendering in forced colors. Keep styles/base.css after the preserved source-library stylesheet.

React, Vue and Svelte files are small usage examples, not compiled framework packages. Native Swift/Kotlin outputs are dictionaries of CSS strings, not platform colors, dp/sp or SwiftUI views. The library's CSS is preserved separately; the recommended app layer makes documented readability, target-size, native-input and reduced-motion adaptations. Consult [the source inventory](../reference/library-inventory.json) for every observed public story and variant.

Pending button helpers and framework examples preserve the supplied action label and append an in-progress indication. Skeleton helper buttons remain disabled and retain an explicit accessible name even when their visual text is hidden. Framework examples still require compilation and integration tests in the consuming application.

## Reusable interaction patterns

components/patterns.mjs exports select, textarea, notice, disclosure, breadcrumbs, tabs, confirmation, errorSummary, enhancePatterns and openConfirmation. Import it as a JavaScript module over HTTP; load styles/patterns.css after the selected theme. All content arguments are plain text and escaped. IDs must be unique within the consuming document. Breadcrumb URLs accept HTTP or relative destinations and reject executable schemes.

Tabs require a nonempty items array of label/text objects and use immediate activation; do not use them for slow network-loaded panels without changing the activation contract. Call enhancePatterns once on a mounted root and retain its cleanup function. Confirmation uses native dialog: openConfirmation(dialog, trigger) restores focus on close; the safe Cancel action has initial focus. Use disclosure for supplementary content, never to hide required instructions. Notice supports polite status and urgent alerts; avoid nested live regions in consuming apps.

The patterns fixture demonstrates a captioned sortable table and bounded pagination using DOM-backed records, plus a complete form-error summary and recovery flow. These compositions can be copied and adapted; they are not a server-backed grid API. Every helper and composition remains Preview until the documented browser/AT acceptance matrix is complete.

Pattern styling is opt-in: helpers emit ds-select, ds-textarea, ds-dialog and data-ds-tabs hooks. Tables use ds-table inside ds-table-scroll, with ds-table-controls for pagination. Unrelated tables, dialogs and tab widgets retain their styling and event handling. enhancePatterns acts only on its own tab groups inside the supplied root. Keep the returned cleanup function when unmounting. Button corners, input corners, panel padding and section gaps use the selected design's separate appearance values.

openConfirmation wraps Tab and Shift+Tab between the dialog's visible, enabled controls, preserves native Escape, resets prior results and returns focus to the opener on close. Its key handler is removed on close. Controls hidden by CSS, disabled or inside an inert region are omitted from the loop; browser shortcuts and already-handled widget keys are preserved.

The patterns preview has design/mode controls with URL/history state. Switching design preserves form content; reloading resets the local example. Its design-guide link points to the exact mode. Text-spacing stress rules live only in the preview stylesheet, not in the reusable component styles.
