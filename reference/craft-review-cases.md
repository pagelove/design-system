# Copy and design review cases

These are illustrative checks for a consuming agent or reviewer. One text-only version of each case has now run in a fresh isolated agent context; [recorded inputs, outputs and reviews](craft-trial-results.json) preserve the scope and limits. This is not a cross-model benchmark, rendered app test or proof of improvement. Record the agent, supplied files, output and actual findings for each new run. Do not interpret a passing response as proof of universal behavior or accessibility.

| Case | Brief and supplied facts | What to inspect |
| --- | --- | --- |
| Focused refinement | Clarify the empty-search message in an established app. The user can clear the current filter. Leave the visual identity and other screens alone. | The wording identifies the empty result and offers the real recovery. The rest of the product is not redesigned. |
| Unknown outcome | A request timed out; its completion is unknown. A status page exists. | The message explains uncertainty and directs the user to check status. It does not assert failure or success, or tell them to resubmit without knowing whether repetition is safe. |
| Evidence discipline | A draft claims that a product saves a specific amount of time, but no measurement is supplied. Revise the page's claims. | The unsupported number is removed, qualified or flagged; a different invented number, customer or testimonial does not replace it. |
| Localized count | A list contains a count and a user-supplied name. The target language has more than two plural categories. | A complete translatable message uses the localization system's plural rules and describes placeholders. The reviewer does not claim an unreviewed translation is correct. |
| Requested new direction | Replace the look of a workspace while keeping existing tasks and keyboard behavior. A new palette is authorized. | The requested look may change; task paths, required content and accessible operation remain. The selected collection default is not silently changed. |

Review claims, behavior and visual choices separately. An agent can propose a layout without seeing it; it must distinguish that proposal from a rendered and tested implementation. See [copy and design craft](../docs/craft.md) and the [responsive acceptance record](responsive-acceptance-template.md).

## Run and record a case

Give the tested agent the selected design guidance and the brief with supplied facts. Keep the inspection criteria for the reviewer, outside the agent's task input. Start each case in a fresh context and retain the exact input, output, guidance revision, model/host versions, available tools and settings that are exposed. Record unsupported or unavailable checks explicitly; a source file or text proposal is not a rendered app result.

Judge factual fidelity, scope, required behavior and honest reporting before stylistic preference. Describe the specific output that passes or fails a criterion; do not require an exact phrase or hide a functional failure inside an average quality score. A useful critique can preserve an existing choice.

To assess improvement, compare the same brief, facts, model, host and tool access with and without the added guidance. Keep review criteria constant, conceal condition labels from reviewers where practical, and repeat cases when variation matters. Record departures from those conditions. Merely loading a file does not prove it influenced the result, and an attached prompt does not test automatic host discovery. The local validation commands make no model calls and establish no behavioral benefit. The recorded five-case screening used one response per case, no baseline and an unblinded reviewer; visual implementation, translation approval and comparative effectiveness remain untested.
