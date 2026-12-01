# Contributing

Start with a concrete consumer need and a small example showing where the existing collection falls short. Propose the scope through this repository's [issues](https://github.com/pagelove/design-system/issues). Use [SUPPORT.md](SUPPORT.md) for usage questions. Do not add a widget solely to match another library's inventory.

## Prepare a change

1. Clone the repository, or fork it first if you do not have write access. Use Node.js 22+ with npm.
2. Create a focused branch, for example `git switch -c codex/describe-the-change`.
3. Read the [repository map](docs/repository-map.md) and the guide for the area you intend to edit.
4. Before implementation, record the plan in [audit/CHANGELOG.md](audit/CHANGELOG.md). Edit canonical sources and authored components; rebuild derived files. Keep Midnight/dark unless changing the default is explicitly part of the request.

## Validate the result

```sh
npm ci --ignore-scripts
npm run build
npm run check
npm run check:external
```

For UI, interaction, browser-facing asset or browser-tooling changes, also install the pinned browsers and run:

```sh
npx playwright install
npm run test:browser
```

On Linux, browser installation may require `npx playwright install --with-deps`; CI uses the pinned container described in the [support contract](docs/support.md). Local Windows/macOS runs exercise browser tasks but do not execute the Linux-only pixel comparisons. Windows also has a separate `npm run test:visual:local` command for the [responsive/composition/button-state baselines](tests/local-visual/README.md). Run it after changing those surfaces; inspect differences before deliberately updating their platform-specific images.

After changing Playwright versions or pulling a change to its lockfile, repeat `npm ci --ignore-scripts` and `npx playwright install`. Previously downloaded browser builds do not satisfy a different runner version. Run the commands above sequentially: core and external checks can regenerate shared files.

For the Firefox label-reference crash, first run `npx playwright test tests/aria-audit-regression.spec.mjs --project=firefox`, then the full browser suite. The scan results are attached to the browser artifacts. Do not disable accessibility rules or replace named interactions to conceal a crash. See the [temporary pin and upgrade requirements](docs/support.md#browser-and-accessibility-acceptance).

CI runs the full suite and attaches browser artifacts. Review rendered screenshots for UI changes; automated output is not a visual approval. Resolve failures before merging. Documentation-only changes still need generation and core/external checks; validate new commands, file links and section anchors. A browser task run is also useful when adding runnable integration instructions.

For component or consumer CSS changes, run `npm run check:overrides` and `npx playwright test tests/button-states.spec.mjs tests/component-matrix.spec.mjs`. The override guard and its negative cases also run under `check:external`. Check native normal/hover/held-press/keyboard-focus states with app CSS loaded after the collection and optional pattern layers. Review the [state matrix](examples/button-states.html) and any changed consumer layouts. Keep the deliberately conflicting fixture failing its contrast assertions; do not make it pass by modifying the test data or suppressing rules. Unknown paint or unresolved axe results require investigation rather than an empty-violations claim. See [the contract and limitations](docs/components.md#consumer-overrides-and-state-acceptance).

Use `scanAccessibility` from `tests/helpers/accessibility.mjs` for every browser accessibility scan. It includes WCAG 2.1 A, records raw findings and measured resolutions, and fails unresolved incompletes as well as violations. Run `npx playwright test tests/accessibility-policy.spec.mjs` when changing that policy. `check:external` verifies installed A/AA rule coverage and rejects scanner bypasses, exclusions and rule suppression. Preserve the default-rule scope of the ARIA crash regression. Do not treat intentionally rejected negative fixtures as passing application scans or carry historical incomplete results forward as resolved without new evidence.

For app layouts and controls, apply the [Responsive Component Behavior and Visual Acceptance gate](docs/responsive.md#visual-acceptance-gate). Inspect 320/375/768/1024/1280/1768 CSS px and component transitions ±1px, with populated, edit/error, secondary, menu/dialog and bulk states. Report viewport and container widths, text/actual zoom settings, screenshots actually opened and any exceptions with the [acceptance template](reference/responsive-acceptance-template.md). A passing overflow check or an uninspected screenshot is not approval. Run `npx playwright test tests/responsive.spec.mjs` for the shared reference; consuming applications must test their own content and layouts too.

For dependency updates, preserve the pinned lockfile and run `npm audit`. Optional funding metadata is omitted from the distributed lockfile to keep repository references within the publication policy; package integrity and dependency data remain unchanged.

## Contribution requirements

Every component needs: purpose, when not to use it, state/API contract, keyboard and assistive-technology behavior, example, tests, and supported environments. Every design needs: complete roles, licensed fonts, supported-mode previews, token checks and actual readable application screens. Every adapter needs: source/version, generation path, consumer checks and known loss mappings.

For content or visual refinements, use [copy and design craft](docs/craft.md) and [content guidance](docs/content.md). Explain the observed problem and resulting improvement, keep claims within their evidence, and preserve required behavior. A larger content handoff can use the [content review record](reference/content-review-template.md); small edits need no additional ceremony.

Core validation checks the shared guidance in all context bundles and the standalone contract in all design/Stitch guides, including fixtures with missing or stale content. Maintain these checks when changing the packaging. They validate delivery of the guidance, not its effect on generated apps.

The optional skill's catalog, five selected-design contexts, license and notices are generated from the same sources. Edit only its `SKILL.md` entry point; rebuild and check the complete folder before packaging it. Missing routes, stale references and lost attribution must fail validation.

For page compositions, record viewport height, section/scroll position and sticky-header behavior alongside the width/state matrix. Inspect opening, middle and ending at legible detail; test short-height, anchor/focus, no-script and unavailable-media behavior where applicable. Run `npx playwright test tests/composition.spec.mjs` for the shared references. The [imagery record](reference/imagery-acceptance-template.md) supports asset-specific evidence.

The context contract requires all sixteen selected-design/shared source sections, including responsive, accessibility, selection and support guidance. An intentional change to that contract must update both the generator and validator with a consumer-facing reason; deleting a source from the generator alone must fail validation.

Publish only public-safe evidence. Preserve licenses and source attribution. Separate untested environments from passing results. Follow [the support contract](docs/support.md) for maturity, accessibility acceptance, deprecation and migration rules.

To update a Linux visual baseline deliberately, run `npx playwright test --update-snapshots` in the pinned CI-compatible environment, inspect the changed images, and commit them with the reason. Never update snapshots merely to silence a regression.

## Submit a pull request

Describe the consumer problem and resulting behavior, summarize actual checks, and state compatibility or verification limits. Include public-safe rendered evidence for UI changes, generated outputs and the matching change-history entry. Use the pull-request checklist and keep the change focused. Discuss the work respectfully and explain decisions with concrete examples.
