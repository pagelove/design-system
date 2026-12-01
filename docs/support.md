# Support and verification contract

The collection release is recorded in [package.json](../package.json), with changes in [release notes](releases.md). [designs/catalog.json](../designs/catalog.json) selects Midnight/dark as the default. This is a source collection, not an installed framework component library. For questions and bug reports, use [SUPPORT.md](../SUPPORT.md).

| Surface | Maturity | Evidence and boundary |
| --- | --- | --- |
| Five designs / eight modes, CSS and resolved JSON | Supported source contract | Deterministic generation, alias/value checks, selected contrast pairs |
| YAML/XML/Sass/Less/TypeScript/text/Markdown/SVG | Checked interchange | Independent parsers/compilers and complete value parity across six bundles |
| DTCG tokens and per-design resolver | Preview adapter | Typed values, typography composites, reference-driven composition and mode checks; dark-only bundles use sets; not full-spec certification |
| Tokens Studio | Preview adapter | Typed values and composite typography generated; live Figma application remains pending |
| Stitch guides | Preview adapter | Pinned official linter; exact role parity per mode; live Stitch import remains pending |
| Tailwind v4 | Preview adapter | Generated theme mapping; compile smoke check; load design theme before adapter |
| HTML helpers and patterns | Preview components | Escaping, semantics and task fixtures; no persistence or service integration |
| React/Vue/Svelte snippets | Illustrative only | Pinned compiler and default/disabled/busy server-render checks; no client hydration or consuming-app build claim |
| Swift/Kotlin dictionaries | Interchange only | CSS strings, not native UI values |

## Browser and accessibility acceptance

CI targets pinned Playwright Chromium, Firefox and WebKit in a digest-pinned Ubuntu Noble container matching the Playwright package version. Update both pins together. This follows the [official CI container guidance](https://playwright.dev/docs/ci#via-containers) and avoids downloading system dependencies on each run. These are test engines, not a promise that every historical browser release works. Real Safari/iOS, Android, NVDA and VoiceOver results must be recorded separately. Latest test artifacts and the [review index](../reference/README.md) give actual results; configured tests are not evidence that a run passed.

Playwright is temporarily pinned to 1.64.1. Version 1.65.0 exposes a [Firefox ARIA-reference bug](https://bugzilla.mozilla.org/show_bug.cgi?id=2090055) when accessibility scans and named locators read the same label references in different JavaScript contexts. The earlier runner avoids that interaction; this is a test-environment mitigation, not a Firefox engine fix. Do not suppress accessibility rules to avoid the crash. Property-only element-reference labeling is not covered by this mitigation; the regressions exercise the attribute-based labels used here. Native Firefox and screen-reader acceptance remain separate.

External validation rejects drift between the installed runner, lockfile (including nested driver copies), version-linked core override and CI container tag. It checks the digest's syntax; maintainers must still verify a replacement digest against the official registry. For a candidate upgrade, change the package, lockfile and matching container together, then reinstall dependencies and matching browsers as described in [Contributing](../CONTRIBUTING.md#validate-the-result). Run `npx playwright test tests/aria-audit-regression.spec.mjs` and the full browser suite using that candidate in the pinned Linux environment. Review the existing pixel comparisons before accepting the upgrade. Windows/macOS passes cannot approve Linux baselines.

The crash regression uses axe's default rules with no tag filter, requires `aria-allowed-attr` to run on matching elements, and retains both scan results as test attachments. All current repository browser scans share the [automated acceptance gate](accessibility.md#shared-automated-scan-gate): the standard scope includes WCAG 2.0/2.1/2.2 A/AA, original and reviewed findings are attached, and both violations and unresolved incomplete results fail. The default-rule regression uses that same acceptance gate. External checks protect rule coverage and scan routing. Earlier independent-trial receipts retain their stated historical scope; current suite changes do not retrospectively resolve their manual findings. Passing these checks is not a full accessibility certification.

Every new component must cover visible labels, keyboard path, focus, disabled/pending/error/empty states where relevant, and safe insertion of text. For dialogs: initial focus, containment, Escape, and return focus. For tabs: arrow/Home/End keys, selected state and linked panels. For forms: error summary focus, associated inline errors, retained values and recovery. For tables: captions, column semantics, sort state, pagination boundaries and named scrolling regions.

Required environment checks: 320/375/768/1024/1280/1768 CSS px, component transitions ±1px and the existing 1440px visual baseline; 200% text; WCAG text-spacing overrides; RTL/mixed-direction text; reduced motion; forced colors; actual zoom; virtual keyboard occlusion; NVDA/Firefox and VoiceOver/Safari tasks. Apply the [responsive component visual gate](responsive.md#visual-acceptance-gate) to populated, edit/error, secondary, menu/dialog and bulk states, and report actual viewport/container widths and screenshots opened. Automation covers a subset, and never substitutes for the latter manual checks. Results are pass/fail/untested, with build, browser/AT version, operating system, action and evidence.

The original helper fixture at tests/fixtures/core-controls.html exercises checkbox checked/mixed states, native radio/switch keyboard paths, disabled choices, icon-only pending names, all six determinate progress sizes, RTL/enlarged-text reflow and native forced-color fallbacks. Tests also verify selected-mode guide links across catalog, workspace, gallery and standalone previews. These extend automated coverage without replacing manual acceptance.

The wider suite adds all button appearances/sizes/states and full workspace tasks in every mode, including draft isolation, settings recovery, pending-edit preservation and preference reset. It also checks gallery, catalog, quality and standalone previews. See reference/WIDER-REVIEW.md for the coverage map and release receipts.

## Live import acceptance procedure

1. Record the target tool/version and the design/mode. Use an empty disposable document.
2. For Tokens Studio, import exports/tokens-studio.json, enable global plus one mode, and apply dimensions, radius, fonts and colors to a panel, button and text. Check resolved values, not just token presence. The font family adapter uses the first family; CSS preserves fallbacks. CSS-only properties remain explicitly typed other.
3. For Stitch, import .stitch/MODE.DESIGN.md, request the same panel/button/form, and compare surfaces, text, typography, shape and component states. Repeat all eight combinations. Do not infer support from lint success.
4. Save a public-safe screenshot, observed differences and a result. Failed or missing evidence keeps the adapter in Preview status.

No account connections for these live imports are configured in this checkout's automated workflow. Contributors can supply results using this procedure.

## Performance budgets

The identity/social kit has deterministic asset, format, fitting and metadata checks plus browser image-decoding/reflow tests. Each social PNG must stay below 1 MB. Next/Nuxt metadata adapters are structurally checked examples, not full consuming-app builds. Social-crawler previews, actual-device icon installation, adaptive favicon generation and complex-script image layouts remain unverified or outside the generator's supported scope; see docs/identity-and-sharing.md.

The WOFF2 archive must stay under 2 MB, the collection theme CSS under 250 KB and gallery HTML under 30 KB. These are build-size guards, not network timing guarantees. The current 18 WOFF2 fonts total approximately 1.24 MB; only used faces are normally fetched. Preserve TTF originals and all OFL notices. Do not preload every face.

Before hosting, measure cold-cache gallery and workspace loads on a representative mobile connection: font bytes fetched, LCP, CLS, image transfer and responsiveness. Investigate regressions against the previous release. Real network/physical-device measurements remain a separate acceptance task.

## Release and migration

Package releaseVersion identifies the shipped collection. Catalog/schemaVersion identifies an interchange contract; XML explicitly separates schema-version and release-version. Until 1.0, breaking public token, selector or helper changes require a minor release, migration notes and before/after examples. Compatible fixes use a patch release.

Avoid silent removals: introduce replacement aliases, mark deprecation in documentation, retain them for at least one subsequent minor release and document removal. Changing the default is an intentional consumer-visible change, never an incidental build consequence. Promote an adapter from Preview only after its consumer checks and live import evidence exist.

See docs/releases.md for changes and CONTRIBUTING.md for contribution requirements.

The default browser suite compares the eight desktop pattern states in each of three pinned Linux engines against tests/visual. It allows at most 0.2% differing pixels for rendering noise. Baselines are not refreshed automatically; inspect changes before replacing them. Non-Linux runs of that suite retain task checks and annotate the Linux pixel comparison as not run.

On Windows, `npm run test:visual:local` runs a separate, explicitly platform-scoped baseline suite for responsive populated/menu/error views, three page compositions and every button-state panel. It covers all eight modes in the three pinned engines, with narrow and wide captures plus opening/middle/ending viewport captures for the configured default. See [local visual acceptance](../tests/local-visual/README.md) for exact dimensions and baseline-review rules. These images do not replace or approve Linux baselines. RTL/forced-color captures and physical-device/assistive-technology acceptance remain separately scoped.
