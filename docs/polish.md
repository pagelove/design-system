# Product polish contract

The same three working app compositions are available in every design at [the workspace preview](../examples/workspace.html): overview, collection/detail and settings. Midnight/dark remains the default. Use the design and mode controls to compare supported combinations. The component catalog remains the reference for individual controls.

## A distinct character, consistent craft

Use the selected design as a coherent starting point, then compose for the actual product and task. See [copy and design craft](craft.md) for scoped refinements, subject-specific direction, evidence and asset choices. Do not infer that a screenshot, component style or popular visual treatment is appropriate without considering the content and audience.

The visual prescriptions here describe the shipped app direction. Preserve them for ordinary refinements; follow [selection and customization](designs.md#refine-select-or-customize) when the brief explicitly requests a different direction. Required task behavior and accessibility do not become optional with a style change.

| Design | Direction | Composition |
| --- | --- | --- |
| Classic | Precise and professional | Source Serif 4 headings, Inter controls, balanced density and quiet separators |
| Editorial | Warm and literary | Paper surfaces, generous serif titles, longer reading measures and square panels |
| Forest | Grounded and calm | Soft sage surfaces, sans-serif hierarchy, rounded containers and comfortable spacing |
| Midnight | Focused and sophisticated | Plum surfaces, tightly tracked sans-serif titles, compact rows and restrained lavender actions |
| Invitation | Expressive and intimate | Fraunces titles, Inter Tight controls, warm text and generous blue-black compositions |

## Typography and rhythm

Load styles/app.css to include bundled fonts. Standalone theme consumers must also load styles/fonts.css, preserving its relative asset paths. Native consumers must register the supplied fonts with their own platform. Regular, medium and semibold weights are included; italic and other weights use platform synthesis/fallback unless separately supplied. System fallbacks remain intentional during font loading and for missing glyphs. Preserve each OFL license when distributing fonts.

Canonical appearance values export page padding, panel padding, row padding, input radius, title size, heading tracking and interaction duration in every format. Use 16px base body copy, 1.5–1.7 reading line-height, no more than 65 characters in prose measures, and tabular numerals for comparable metrics. Small metadata is supplementary; never use it for essential actions or instructions. Main titles shrink to 36px on narrow screens; controls remain at least 44px high.

## Surfaces and composition

Use the light surface role for the page, regular for panels and strong for inset artwork or progress tracks. Keep borders neutral. Reserve functional color for actions, focus and named states. Avoid wrapping every line in a card: combine open metrics, lists with separators, a single focal project and smaller secondary information. An editorial title treatment replaces stock decoration in the sample project artwork.

styles/product.css provides reusable app shell, navigation, metrics, project panels, activity lists, collections, forms, dialog and status compositions. At narrow sizes the sidebar becomes horizontal navigation, columns stack and all content remains in natural document flow. Avoid fixed content heights and truncated task labels. The product CSS requires app.css and is shared across all selected designs.

## Page composition examples

Choose an opening using [page purpose](craft.md#choose-the-opening-by-purpose). The [page composition reference](../examples/composition.html) offers three complete, selectable examples with the same design tokens:

| Composition | Opening and continuation | Use when |
| --- | --- | --- |
| Product demonstration | A specific promise beside a real, local reading-size control; a broad sample page, practical details and a clear close. | The visitor needs to understand and try a concrete capability. The sample changes reading size locally; it is not a service signup. |
| Editorial reading | Title and useful metadata lead straight into an article, with a section index, readable prose and a related next step. | Reading or finding information is the main task. No promotional hero is needed. |
| Event invitation | Event name and practical details, a native disclosure for what to bring, a schedule and location/booking boundary. | Date, place and expectations determine the visitor's decision. All event details are explicitly illustrative. |

The existing [workspace](../examples/workspace.html) supplies the task-first counterpart. These patterns can use any supported design/mode. They are examples, not a requirement to reuse a section count, image treatment or layout. Preserve a chosen design's identity while adapting composition to real content.

Keep one visually clear next action for the current decision; related secondary actions can remain available when the workflow needs them. Use native radios, selects or checkboxes for choices, and appropriate tabs for switching panels, rather than styling every choice as a competing primary action. On wide layouts keep navigation easy to scan; deliberately reflow or collapse it when space, text size or localization demands it.

Use a small, intentional set of type roles, including code and language-specific fallbacks where needed. Avoid adding a new font or size for each section, but do not enforce a universal family/size quota. Essential facts remain reading text rather than tiny captions. Cards, status badges, dividers and typography should express relationships or state; their shape alone is not a defect.

## Interaction quality

Apply [Responsive Component Behavior and Visual Acceptance](responsive.md) to each composition. Preserving page width alone does not establish polish: protect short labels and figures, reflow groups, align adjacent actions and inspect real populated/menu/dialog/detail states. The opt-in [responsive reference](../examples/responsive.html) demonstrates these behaviors without changing a design's visual tokens.

Actions need default, hover, pressed, focus, disabled and pending states. The shipped app uses 160ms color/border feedback without ambient motion. Reduced motion removes transitions and pressed movement. Navigation is URL-addressable, preserves design selection and supports browser history. Search has a useful empty state and clear-search recovery. The create-story dialog supports Escape, native focus containment and return focus. New text uses textContent, never HTML interpolation.

Settings demonstrate required-field and email validation, field-associated errors, first-error focus, saving, completion and reset. The settings demo does not simulate a server: edits and created stories last only until reload. A real application must add persistence, permission failures, conflict recovery and network failure/retry behavior appropriate to its service. Do not imply the preview provides those capabilities.

### Motion implementation

Use the selected design's `--design-transition-duration` for ordinary interaction feedback. The historical foundation durations are reference values, not a command to replace the app layer. Choose an easing appropriate to the state change; do not impose one duration or easing on every interaction.

Name the properties that change, such as `transition: color var(--design-transition-duration) ease-out, background-color var(--design-transition-duration) ease-out`. Avoid `transition: all`, which can animate later layout or sizing changes unintentionally. Prefer transform/opacity for visual movement when appropriate and check the actual cost of other effects. Keep scrolling native for reading and task flows; any deliberate scroll treatment must preserve keyboard navigation, anchors and the ability to reach content.

Build a complete resting state. Content must remain visible when JavaScript or animation fails; feedback must not depend on motion alone. Remove nonessential travel and animation for reduced motion while retaining readable progress and state changes. Do not add idle movement or scroll effects merely to satisfy a motion quota.

## Acceptance standard

Apply the six-width and component-transition matrix in [responsive acceptance](responsive.md#visual-acceptance-gate) to each affected design/mode. Include loaded fonts, long content, keyboard paths, focus, empty results, invalid submissions, pending/completed actions and reduced-motion behavior. Inspect the opening, middle, ending and meaningful scrolled-header states at recorded viewport heights; a full-page image alone cannot establish sticky behavior. Compare scrollWidth to clientWidth for overflow and verify contrast for the actual composition. Export checks ensure portable values stay synchronized; they do not certify all accessibility or proprietary tool imports.

## Review refinements

The title size in each generated DESIGN.md and Stitch guide now describes the same maximum title size and tracking used by the app. Mobile titles use design-title-size-mobile. Product content width follows design-content-width; action/label text uses design-text-small and supplementary metadata uses design-text-caption. Decorative artwork labels retain fixed sizes to avoid cropping when reading text is enlarged.

Control boundaries use border-strong and focus uses border-focused. Automated checks cover these roles and error outlines against both page and panel surfaces at a minimum contrast ratio of 3:1; ordinary text checks remain at 4.5:1. This is a targeted check, not blanket accessibility certification.

Collection links carry a collection ID in the URL. Each collection's HTML article owns its items; counts, progress and overview summaries are derived from those articles. Creating an item updates the current collection only. Changing designs or screens preserves local edits until reload. Settings capture submitted values, keep later edits marked unsaved and disable Save only when pending or unchanged. Reset cancels pending work and restores the original preview.

The settings screen offers 100%, 125% and 200% reading sizes and a reduced-motion preference. These apply immediately for preview and reset on reload. Device reduced-motion preferences always take precedence. See [quality checks](../examples/quality.html) for actual font loading at all three supplied weights and effective transition durations. Native browser zoom, screen readers and physical devices require separate testing.
