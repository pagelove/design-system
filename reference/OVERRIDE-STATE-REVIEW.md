# Consumer overrides and button state review

Reviewed on 2026-11-30. The five reported protections are now implemented. Midnight/dark, all five designs/eight supported modes and the canonical palette values are preserved. This report describes local, uncommitted changes and bounded fixture evidence.

Follow-up: the [accessibility scan policy review](A11Y-SCAN-REVIEW.md) adds WCAG 2.1 A coverage and applies explicit incomplete-result acceptance to every current repository scan. The original run results below remain historical evidence for this earlier batch.

## Protection against each reported gap

| Reported gap | Implemented protection |
| --- | --- |
| Override enforcement | [PostCSS guard](../scripts/check-overrides.mjs) rejects component paint overrides, private component variables, conflicting important declarations and nonsemantic consumer colors. It follows local CSS imports and permits explicitly scoped system-color adaptations. [26 guard cases](../scripts/check-overrides.test.mjs) cover accepted customization and rejected collisions. |
| Normal-mode state contrast | [Native state tests](../tests/button-states.spec.mjs) exercise rest, pointer hover, held pointer press and keyboard focus in all eight modes across three engines. [Paint measurements](../tests/helpers/button-paint.mjs) include the label, ancestor surfaces and button pseudo-background; unknown paint remains unresolved. |
| Consumer integration | The [consumer fixture](../tests/fixtures/consumer-buttons.html) loads app.css, patterns.css, responsive.css and application overrides in that order. It checks all seven appearances plus a public-token customization, selected state backgrounds and a permitted layout override. |
| Dark text over dark pseudo-background | The deliberate [conflict fixture](../tests/fixtures/consumer-conflict.css) forces dark text and a white element background. Lint rejects it. Browser tests prove that contrast passes at rest but fails on the dark hover and pressed pseudo-backgrounds. |
| Visual state comparison | The [button state matrix](../examples/button-states.html) presents all seven appearances in four states for every mode: 224 labelled cells. Desktop columns deliberately stack on narrow screens. Preview classes and native interaction evidence are identified separately. |

The guard also found a real collision in the repository: generic pattern/dialog button rules painted library buttons. Those rules now exclude `.pl-button`; the compensating private-variable rule in responsive.css was removed. Components retain their own selected-theme states when composition styles load later.

The [consumer contract](../docs/components.md#consumer-overrides-and-state-acceptance) explains coherent public-token customization, final stylesheet order, exceptions and acceptance. It reaches all 21 generated design/Stitch guides, six complete contexts and five packaged skill contexts. README, contributor instructions and the pull-request checklist expose the workflow. CI's existing external-validator step executes the new guard and its regressions.

## Executed checks

- Clean pinned installation, generation, core and external validators passed. Dependency audit reported zero known vulnerabilities at this run.
- All 26 guard cases passed; 22 repository consumer files had zero findings.
- Guidance validation checked 96 source-matching sections, 84 standalone contracts and rejected 46 missing/stale/duplicate fixtures.
- The targeted browser run passed 54 cases across Chromium, Firefox and WebKit on Windows using Playwright 1.64.1.
- The full 309-case repository run recorded **308 passes and one WebKit font-diagnostic failure**, with zero skips or automatic retries. All new protection cases passed. Five unchanged reruns of the failed case passed. After making font-diagnostic completion explicit before accessibility scanning, the affected group passed **24 cases across all three engines**. This is an overlapping follow-up, not a claim that the initial full run was clean. Windows does not execute Linux-only pixel comparisons.

The native cases measure 768 state instances: eight modes × eight controls × four states × three engines. The preview-class cases measure a separate 672 instances. Active text requires 4.5:1; focus requires a visible solid outline at least two CSS pixels wide with 3:1 contrast against the supported surrounding paint. These finite assertions are not a complete accessibility certification.

The deliberate Midnight conflict measures approximately **18.88:1 at rest, 1.04:1 on hover and 1.15:1 pressed** in each engine. An unsupported filter is also required to produce an unresolved result. The existing component-matrix scan now records and resolves supported button contrast incompletes explicitly; unknown rules or targets fail acceptance instead of disappearing behind a zero-violations result.

The full-run font failure was intermittent: its trace shows HTTP 200 responses for every requested font, and five unchanged reruns passed. The test had started the accessibility scan before waiting for the diagnostic's nine sequential weight checks. It now waits for that completion and retains success assertions before and after scanning. This removes an observed timing weakness; the original failure was not reproduced, so its precise cause is not conclusively established.

## Actual visual inspection

The implementing agent opened all **16 Chromium theme-panel captures**: eight modes at widths 375 and 1280 CSS pixels, with a 1000-pixel viewport height. Labels remained intact, focus rings visible, states clearly labelled and groups separated. No unresolved clipping or paint defect was found in this inspected set. These are element captures of preview-class states, not full-page or native interaction captures.

Four additional Chromium dialog captures were inspected: Midnight/dark and Classic/light at widths 375 and 1024, height 1000, with the invoice validation error visible. Actions stack at the narrow width and align at the wider width; labels, error text and focused input remain readable. These show the actual consumer layout affected by the generic-rule correction.

Automated matrix geometry additionally covered widths **320, 375, 479, 480, 481, 768, 879, 880, 881, 1024, 1280 and 1768**, including both component breakpoints and their adjacent widths. Automated checks at those widths do not imply screenshots at every width were inspected. The [receipt](../audit/override-state-checks.json) records final execution and inspected-image hashes.

## Boundaries

The static guard recognizes known component selectors, generic buttons, CSS imports and embedded style blocks. It cannot infer arbitrary DOM/class matches, inspect HTML style attributes or JavaScript style objects, or execute framework preprocessing. Supply final compiled CSS and repeat rendered checks in the consuming application. Core collection CSS is an explicit trusted boundary; exceptions remain reviewable.

Paint measurements support the collection's known solid surfaces and finite 17-point samples of its computed two-stop text gradients. Arbitrary imagery, filters, blends and unsupported stacks need further review. The matrix covers active button appearances; the existing component matrix retains size, disabled, loading, skeleton and field coverage. This does not claim a new complete state matrix for every component type.

The original external application's files were not supplied; the regression reproduces the reported mechanism. No actual browser zoom, native device/assistive-technology session, live design-tool import or new hosted Linux pixel run is claimed. Existing Linux baselines are unchanged. Earlier inventory limits remain in force.
