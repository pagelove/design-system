# Copy and design integration: goal review

Reviewed November 15, 2026 (America/New_York), on base commit `07541021014055b9b74c137e66fc74d05dcf0e2a` plus local integration changes. Earlier reviews established source coverage and packaging consistency. This review asks whether those changes serve the collection's intended use: flexible, coherent app designs that agents can apply and verify.

The repository gaps identified below are fixed. Five isolated text trials also met their reviewed constraints. Evidence that the guidance improves independently generated apps remains incomplete: no comparable baseline or rendered implementation was evaluated.

## Goals, gaps and resulting changes

| Goal | Gap or finding | Revision and acceptance |
| --- | --- | --- |
| Allow distinct, brief-led designs while preserving the selected starting point | Older absolute bans on decoration conflicted with the new instruction to honor an authorized direction. Selection, refinement and customization were not clearly separated. | Aligned agent, foundation, polish and standalone guidance. [Selection/customization](../docs/designs.md#refine-select-or-customize) now distinguishes a repair, another existing bundle, an app-local variant and a new collection design. Accessibility and required behavior remain constraints; default and mode changes require explicit canonical work. |
| Carry the whole method through portable agent files | The validator required only four of sixteen source sections. Removing responsive guidance from the default bundle still passed with 95 embedded sections. | Required all sixteen sections independently of the generator's list. The same omission now fails. Thirty-six negative fixtures cover every section's omission in root and named-design contexts, plus duplicate/stale content and standalone-guide failures. |
| Produce readable, deliberately composed controls | The template still broadly allowed labels to wrap, despite the responsive contract distinguishing short actions from prose. | Typography guidance now directs short actions to reflow as complete controls; headings and prose may wrap. Existing responsive examples and acceptance rules remain authoritative. |
| Make the method easy to apply without excessive process | File attachment instructions did not show a concrete task handoff or clearly distinguish a copy edit from implementation. | Added a short [README example](../README.md#use-with-an-ai-agent-or-design-tool) with selected design, scope, facts and actual verification. Small copy tasks require no app build or compulsory new intake document. |
| Preserve facts, real behavior and public reuse boundaries | The existing content rules cover uncertain outcomes, consent, localization, evidence and provenance. No new omission was demonstrated in this pass. | Retained those rules, licenses and public-source restrictions. No private source, source-specific tool, personal preference library or upstream evaluation output was distributed. |
| Show that agents use the guidance effectively | The five proposed cases were unrun. Previous completion statements concerned source coverage and file delivery, not demonstrated behavioral benefit. | Ran five isolated text trials after authorization, with frozen inputs and reviewer criteria withheld. All five met the scoped criteria; [complete outputs and judgments](craft-trial-results.json) are retained. Comparative improvement and implemented visual/interaction quality remain unestablished. |
| Keep all designs and formats compatible | No runtime or design-value change was needed to integrate the method. | Preserved five designs/eight modes, Midnight/dark, tokens, assets, components, dependencies and browser baselines. Regenerated all guidance and ran the existing format validators. |

## What passed

The [goal-review receipt](../audit/craft-goals-checks.json) records the clean pinned install, build, core and external checks. All six context bundles contain their sixteen required sections, for 96 source-matching sections total. All 21 design/Stitch guides carry the compact contract. All 36 negative packaging fixtures are rejected. Nine mode-specific guides pass official Stitch lint with zero errors and the existing unused-palette warnings.

The failing scenario was reproduced before correction: removal of `docs/responsive.md` was accepted. After correction, it is rejected as a missing required section. This guards future packaging regressions; it does not mean responsive text was absent from the delivered bundles before the review.

Local links and anchors, public-content boundaries, whitespace, unchanged runtime/default values and the integrity manifest are checked separately. The ignored verification inventory retains its distinction between guidance, executed packaging checks and unrun agent behavior. Earlier receipts remain intact.

## Isolated text trials and remaining outcome evidence

The five cases in [the review protocol](craft-review-cases.md) ran once each in fresh agent contexts after the repository checks. Agents received the frozen task and selected guidance, without reviewer criteria or this conversation. The integrating agent reviewed all outputs against the criteria specified before dispatch. Model snapshot/settings were not exposed by the runner; no model override was requested. The [trial receipt](../audit/craft-trials-checks.json) and [results](craft-trial-results.json) retain hashes, exact requests/outputs, observations and method limits. The earlier goal-check receipt records the pre-trial state and remains unchanged.

| Trial | Observed result |
| --- | --- |
| Focused refinement | Described filtered search results and used Clear filters without claiming the query would be cleared or redesigning the app. |
| Unknown outcome | Explained that export readiness was unknown and offered the existing status action without a retry or completion promise. |
| Evidence discipline | Removed unsupported time-saving, customer-count and automation claims while retaining the manual decision step. |
| Localized count | Supplied a complete ICU handoff with the required categories and variable context; left translation and rendering unverified. Thirteen stated count/category examples also matched Node's Polish plural rules. |
| Authorized new direction | Allowed orange accents and category rails as an app-local Midnight customization, retained dark mode/tasks and left repository defaults and data unchanged in the proposal. |

All twenty scoped review criteria were met by these five text outputs. The localization spot check verifies category selection only, not message compilation or a reviewed Polish translation. The redesign output is a proposed handoff, not a built or tested app.

There was one response per case, no baseline condition, no cross-model comparison and no blinded second reviewer. The briefs and dispatch wrapper themselves constrained scope and execution claims, so success cannot be attributed solely to the added guidance. Rendered implementation, keyboard tasks and realistic content are still needed to assess a built app; a comparable baseline is needed for an improvement claim.

No browser run was required for these documentation and packaging changes. No live Stitch/Figma import, translation approval, physical-device test, assistive-technology result or cross-model guarantee is claimed. Those limits remain in the [support contract](../docs/support.md). The implementation is ready for those next evaluations; empirical effectiveness is not declared complete. Changes remain local and uncommitted.
