# Reviews and provenance

These records explain what was reviewed, revised and verified at a particular point in the collection's history. Use the [documentation index](../docs/README.md) for current integration instructions and the [support contract](../docs/support.md) for current maturity boundaries. A historical passing result does not certify later changes or untested tools.

## Current review entry points

| Report | Scope |
| --- | --- |
| [Accessibility scan policy](A11Y-SCAN-REVIEW.md) | Complete installed WCAG A/AA rule scope, consistent incomplete-result acceptance and negative regressions |
| [Consumer overrides and button states](OVERRIDE-STATE-REVIEW.md) | CSS guard, actual state contrast, consumer cascade regression and inspected all-mode state comparison |
| [Page composition and agent delivery](COMPOSITION-REVIEW.md) | Purpose-led examples, imagery/motion rules, vertical visual acceptance and the portable skill package |
| [Copy/design integration goals](CRAFT-GOALS-REVIEW.md) | Brief-led customization, complete context protection, task handoff and five isolated text trials with explicit limits |
| [Copy/design integration completeness](CRAFT-INTEGRATION-REVIEW.md) | Source coverage, standalone guidance, persistent packaging checks and explicit behavioral limits |
| [Copy and design guidance](CRAFT-REVIEW.md) | Scoped refinement, factual and state accuracy, localization, review evidence and generated handoffs |
| [Responsive component behavior](RESPONSIVE-REVIEW.md) | Whole-group layouts, content wrapping, component diagnostics and actual screenshot acceptance |
| [Crash-fix review](CRASH-FIX-REVIEW.md) | Browser-version safeguards, crash-trigger coverage, recovery steps and verification limits |
| [Repository organization and README](REPOSITORY-REVIEW.md) | Onboarding, source ownership, navigation and contribution routes |
| [Identity customization](IDENTITY-CONSUMER-REVIEW.md) | Replacement SVGs, maskable padding, custom-image fallback and failed-build preservation |
| [Identity and sharing implementation](IDENTITY-SHARING-REVIEW.md) | Favicon families, all-design social images and metadata |
| [Wider collection review](WIDER-REVIEW.md) | Goal coverage, independent format consumers, app tasks and remaining limits |

## Earlier focused reviews

| Report | Scope |
| --- | --- |
| [Core controls](CORE-CONTROLS-REVIEW.md) | Original helpers, typography conversion and selected-mode guide links |
| [Collection consistency](CONSISTENCY-REVIEW.md) | Resolver, component and keyboard fixes |
| [Research remediation](RESEARCH-REMEDIATION.md) | Standards and design-system research findings |
| [Portability](PORTABILITY-REVIEW.md) | Standalone design integration and exports |
| [Polish](POLISH-REVIEW.md) | App composition, states, fonts and responsive behavior |
| [Gallery](GALLERY-REVIEW.md) | Design comparison and gallery presentation |
| [Initial verification](VERIFICATION.md) | Initial edition and early design/default changes; later results supersede its scope |

## Sources and evidence

- [Imagery acceptance record](imagery-acceptance-template.md): asset origin, crop, accessible meaning and loading/failure review; starts unreviewed.
- [Responsive acceptance record](responsive-acceptance-template.md): actual widths, heights, scroll positions, component states and inspected screenshots.
- [Copy and design review cases](craft-review-cases.md): briefs and protocol for scope, evidence, uncertain outcomes and localization.
- [Copy and design trial results](craft-trial-results.json): five isolated text outputs, predeclared criteria, reviewer observations and method limits.
- [Content review record](content-review-template.md): optional state, evidence and translation handoff; starts unreviewed.
- [Provenance](PROVENANCE.md): public sources, adaptations and attribution.
- [Library inventory](library-inventory.json): observed public stories and variants.
- [Agent evaluation](agent-evaluation.json): reproducible prompts and criteria; independent model outputs remain unrun.
- [Audit index](../audit/README.md): check receipts, change history and integrity manifest.
- [Verification workflow runs](https://github.com/pagelove/design-system/actions/workflows/verify.yml): hosted results and browser artifacts for specific commits.
