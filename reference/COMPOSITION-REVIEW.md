# Page composition and agent delivery review

Reviewed on 2026-11-30. The approved adoption list is implemented as shared guidance, optional working examples and a portable agent skill. Midnight/dark remains the default; the five designs, eight supported modes and existing token values are unchanged. This record covers local, uncommitted work on top of the earlier copy/design integration.

## Implementation against the goals

| Goal | Implementation |
| --- | --- |
| Choose the opening by purpose | [Craft guidance](../docs/craft.md#choose-the-opening-by-purpose) distinguishes task workspaces, articles and promotional pages. Audience, evidence and intended action determine the hierarchy. |
| Supply optional composition examples | [Product](../examples/composition.html), [editorial](../examples/composition-editorial.html) and [event](../examples/composition-invitation.html) pages use every existing design/mode. They complement the workspace and responsive-component examples. |
| Review the whole page | [Responsive guidance](../docs/responsive.md) and its [acceptance record](responsive-acceptance-template.md) require viewport height, opening/middle/ending, scrolled headers, anchor/focus clearance and short-height checks. Captures and inspected images are reported separately. |
| Make imagery requirements concrete | [Imagery guidance](../docs/craft.md#plan-imagery-as-part-of-the-interface) and an [asset acceptance record](imagery-acceptance-template.md) cover source/rights, authenticity, crops, accessible meaning, overlays, loading and failure. The product example includes an original schematic and equivalent caption. |
| Specify motion implementation | [Polish guidance](../docs/polish.md#motion-implementation) uses the selected motion token, explicit properties, native scrolling and a complete resting/reduced-motion state. The examples need only an action-color transition. |
| Offer an optional agent skill | [Pagelove skill](../skills/pagelove-design/SKILL.md) provides task routing, a generated catalog and five complete context snapshots, with licenses and notices. Copy the whole folder; runtime CSS/fonts still come from the collection. |

Typography, navigation and decoration remain contextual. These additions impose no mandatory hero, palette ban, font count, photography requirement or animation quota. Sample articles, venue details and event schedules are explicitly illustrative; the examples do not claim a booking service or persisted reading settings.

The shared contract reaches all 21 design/Stitch guides and all six complete contexts. README, documentation/example indexes, contributor instructions and the pull-request template route consumers to the new material. The skill's generated references use the same source material rather than a second maintained rulebook.

## Executed checks

| Check | Observed result |
| --- | --- |
| Pinned installation | `npm ci --ignore-scripts` passed; zero reported dependency vulnerabilities at installation time. |
| Generation and core checks | Passed: six contexts, 96 source-matching sections, 21 guides, 63 standalone contracts, five skill contexts and 44 rejected missing/stale/duplicate fixtures. |
| External validators | Passed. Nine official mode-guide lint results have zero errors and the existing 103 unused-palette warnings per guide. These are local validators, not live imports. |
| Full browser suite | **279 passed**, zero failures, skips or flakes, across Chromium, Firefox and WebKit on Windows with Playwright 1.64.1. |
| Final capture safeguard | **25 Chromium composition cases passed** after adding lazy-image decode before screenshots. This rerun overlaps the full suite; it is not 25 additional distinct scenarios. |
| New composition coverage | 75 of the full-suite cases cover the three pages in eight design/mode combinations and selection/no-script behavior across three engines. All 72 composition accessibility scans reported zero violations and zero incomplete results for the selected WCAG tags. |
| Skill packaging | Skill frontmatter validation passed. A relocated whole-folder copy resolves eight local references, preserves all five source contexts and notices, and selects Midnight/dark from its catalog. |

Composition geometry runs at **320, 375, 767, 768, 769, 1024, 1280 and 1768 × 900 CSS pixels**. Tests also cover 1024-pixel-wide layouts at heights **511, 512 and 513**, native disclosure keyboard operation, anchor clearance/focus, query-preserving navigation, 200% sample text and reset, missing diagram fallback, reduced motion, 200% root text at 320 pixels and no-script content at **375 × 844**. Root text enlargement is not actual browser zoom. Code is in [the composition suite](../tests/composition.spec.mjs).

## Actual visual inspection

The implementing agent opened and inspected **78 settled Chromium screenshots**, after fonts and the lazy diagram had loaded:

- **48 full pages:** all three pages in all eight design/mode combinations at 375 and 1280 pixels.
- **12 additional full pages:** all three Midnight/dark pages at 320, 768, 1024 and 1768 pixels.
- **18 viewport captures:** each Midnight/dark page at opening, middle and ending scroll positions, at 375 and 1280 pixels. Viewport height was 900 pixels.

The inspected set retains distinct design typography, readable prose measures, intact action labels, deliberate stacked layouts, visible image/caption relationships and useful endings. Desktop navigation remains legible when scrolled; narrow navigation returns to normal document flow. The article's index moves above the text and event times remain associated with their entries. No unresolved clipping or grouping defect was identified in these images. This is one agent's review of these fixtures, not independent user acceptance.

The [machine receipt](../audit/composition-checks.json) records screenshot identifiers, hashes and scroll positions. Raw run results and images are retained locally; repeat the browser suite to produce fresh artifacts. Automated states such as short-height, image failure and enlarged text were exercised separately and are not claimed as part of the 78-image inspection set.

## Findings corrected during implementation

1. Enlarged text at 320 pixels exposed a sample heading overflow, compressed quotation padding and a narrow schedule column. Bounded padding, a smaller relative sample heading and stacked schedule entries fix those cases without splitting words arbitrarily.
2. Firefox restored a native select value after deferred script initialization while the sample returned to its default size. An explicit `pageshow` reset keeps the select, sample and status consistent with the documented reset-on-reload behavior.
3. A full-page screenshot could capture an offscreen lazy image before loading. Captures now scroll images into view and await decoding before returning to the recorded position. Visual acceptance uses the settled set.

A supplemental style inspector initially objected to the selected purple palette, restrained title scale, absence of photography and lack of decorative motion. Those taste rules conflict with the approved flexible collection and were explicitly exempted. The scoped run passes with warnings for a useful header separator and no video. A supplemental source lint has zero failures and two retained contextual warnings. Neither tool substitutes for the checks and image review above.

## Remaining boundaries

No new independent model trial, host-level skill discovery test, live Stitch/Figma import, approved translation, physical-device or assistive-technology session, actual browser zoom or hosted Linux run was performed. Windows does not execute the suite's Linux-only pixel comparisons. Automatic accessibility scans are finite checks, not complete WCAG certification. Skill package integrity does not establish model adherence or an improvement in generated apps. Earlier trial evidence and unresolved manual checks retain their original scope.

The imagery template is intentionally unfilled for consumers. The included schematic proves the example's loaded/failure layout; it does not test arbitrary photography, video, licensing permissions or network performance. Existing design/default/dependency inputs and visual baselines were preserved.
