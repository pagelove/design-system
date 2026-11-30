# Accessibility scan policy review

Reviewed on 2026-11-30. This follow-up closes the missing WCAG 2.1 A filter and inconsistent incomplete-result handling identified after the [consumer override review](OVERRIDE-STATE-REVIEW.md). It preserves the five designs, eight modes, canonical tokens and Midnight/dark default. Work remains local and uncommitted.

## WCAG scope

All standard repository scans now use the [shared helper](../tests/helpers/accessibility.mjs) with A/AA tags for WCAG 2.0, 2.1 and 2.2. The installed axe version exposes 70 rules in that scope, and all 70 are selected. This is rule coverage, not a count of satisfied WCAG success criteria. The ARIA crash fixture retains its full default-rule scan through the same acceptance path.

The [policy check](../scripts/check-accessibility-policy.mjs) compares the configured scope with the installed rule metadata and rejects direct scan calls, local filters, exclusions and rule suppression outside the helper. It runs in `check:external`, including in the existing CI workflow. Twelve Node regression cases protect that routing and scope; removing `wcag21a` is demonstrably rejected.

The browser regression supplies a button whose visible label says “Save project” while its accessible name says “Delete project.” Acceptance rejects it under Label in Name. A corrected accessible name passes, with the matching rule and button explicitly present in axe's pass evidence. This proves the rule runs rather than only checking that a tag appears in source.

## Incomplete-result acceptance

Every scan saves the original result and a separate review with scope, page, viewport, selected design/mode, measured resolutions and unresolved findings. Both reported violations and unresolved incomplete findings fail the test.

- Known button paint uses the label, ancestor surfaces and pseudo-background measurements; disabled controls are recorded separately as inactive.
- Ordinary solid text is measured per text run, including styled descendants. It is scrolled into view for character-level occlusion checks, then the original scroll positions are restored.
- Active text measurements conservatively require 4.5:1, including large text. Unsupported paint, unknown rules, missing/ambiguous targets and targetless incomplete rules stay unresolved.
- There is no general waiver list or rule suppression. Negative fixtures deliberately record rejected findings; they are identified separately from positive application scans.

The [browser policy regressions](../tests/accessibility-policy.spec.mjs) exercise a name mismatch, unknown and targetless findings, an unsupported gradient, failing descendant contrast, occluded text, actual button incompletes and the deliberately conflicting consumer stylesheet. These complement the existing native state tests.

## Findings and revisions

The stronger scan exposed an ambiguous text “+” in the catalog's square icon-only button. It now uses the existing decorative SVG plus icon while retaining “Add another item” as its accessible name. No label rule was disabled or exempted.

Existing dialog paragraph and button contrast flags now receive measured resolutions. A decorative arrow below the initial viewport also exposed a measurement-readiness issue; the solid-text evaluator now scrolls its target into view and restores the previous position, rather than ignoring the finding or treating offscreen text as a pass.

The expanded review exposed two further defects. Firefox allowed the workspace's vertical decorative caption to exceed the illustration's content height and clip its first letters. Constraining its logical size and stretching it within the flex row preserves the caption. At the largest reading size, the illustration now expands vertically and places the caption below its title, accommodating extra spacing and RTL layout. Explicit bounds checks protect both pieces of text in regular and enlarged/RTL workspace states. The branding preview also gave accessible names to generic containers without a naming role. Its two icon contexts now use `role="group"`, with role/name assertions alongside the shared scan. Neither finding was waived.

The acceptance contract is documented in [accessibility guidance](../docs/accessibility.md#shared-automated-scan-gate), contributor/agent instructions and the pull-request checklist, and propagated through the generated context bundles. Earlier independent-app and manual-review receipts retain their original scope; this change does not retrospectively certify those apps.

## Executed verification

Reproduction commands (the installation used the locally available npm CLI):

```sh
npm ci --ignore-scripts
node scripts/build.mjs
node scripts/check.mjs
node scripts/check-external.mjs
node --test scripts/check-accessibility-policy.test.mjs
node node_modules/@playwright/test/cli.js test
```

Clean pinned installation, generation, core checks, external validators and all 12 policy unit cases passed. The corrected Chromium smoke run passed nine cases. The final full suite passed **321 cases** (107 per engine), with zero failures, skips or flakes, including 12 policy browser cases. It produced **381 accepted scan reviews** with zero violations and zero unresolved findings; **1227 incomplete nodes** have recorded resolutions. **21 deliberately rejected negative cases** are recorded separately. The raw scan and its review are both retained for every invocation.

The implementing agent inspected **30 screenshots**: all eight catalog design/modes at 375/1280 pixels in Chromium, plus Editorial/light and Midnight/dark workspace illustrations at 320/1280 pixels in both Chromium and Firefox, plus six enlarged-text/spacing/RTL illustration captures of Classic/light and Midnight/dark at 320 pixels across all three engines. Catalog viewport height was 1000 pixels; illustration viewport height was 900. These are element captures, not whole-page or screen-reader acceptance. No remaining icon or caption clipping defect was identified in this inspected set.

The [machine receipt](../audit/accessibility-policy-checks.json) records counts, rule scope, expected failures, image identifiers and hashes. Earlier development failures were investigated before this final full run; they were not suppressed or reclassified as passing.

## Boundaries

These are checks of supported reference pages and finite paint models. Two-stop button text gradients use 17 samples; arbitrary imagery, shadows, filters, blended paint and unfamiliar layouts require further review. Source inspection protects the supported scan APIs; it is not a security proof against deliberately obfuscated JavaScript.

No new NVDA/VoiceOver, physical-device, actual browser zoom, independent user study or hosted Linux pixel evidence is claimed. Existing Linux baselines remain unchanged and do not run on Windows. A current positive scan proves neither full WCAG conformance nor accessibility of an arbitrary consuming application's final content and workflows.
