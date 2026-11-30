# Content and recovery

Use a direct, respectful and specific voice across this collection's examples. Visual character changes; the meaning of an action does not. Preserve an existing product's established voice when refining it and adjust tone to the situation. Use sentence case as this collection's default. Name actions for their actual result; familiar short labels such as Search or Save can be clear in context. Keep essential instructions visible; a tooltip is supplementary.

## Write for the actual state

Treat the table as conditional examples, not promises about a consuming app. Before using a message, verify its trigger, what the system has confirmed, whether input was retained, and which recovery action really exists. Distinguish an empty collection, a search with no matches, missing permissions and a failed load. Distinguish submission, acceptance, saving, publication and delivery when they have different consequences. A timeout can leave an outcome unknown; do not claim success, claim nothing happened, or encourage an unsafe repeat without evidence.

| Situation | Pattern | Example |
| --- | --- | --- |
| Empty collection | Explain what belongs here and offer the first action | No projects yet. Create a project. |
| No search results | Repeat the scope and offer recovery | No projects match this search. Clear search. |
| Invalid input | Identify the field and correction; preserve the input | Enter an email address in the format name@example.com. |
| Confirmed save failure with a retained draft | State the known failure, retained work and an available recovery | Your changes could not be saved. Your draft is still here. Try again. |
| Unconfirmed result | Explain the uncertainty and the available way to check | We couldn't confirm the request. Check its status before submitting again. |
| Pending action | Keep the action recognizable; avoid invented duration | Saving description… |
| Destructive action | Name the affected item and consequence; prefer the safe initial focus | Delete this draft? This cannot be undone. |
| Permission failure | Distinguish lack of access from absent data | You do not have access to this project. Contact its owner. |
| Local demonstration | State the persistence boundary | Saved in this preview. Reloading resets it. |

The examples assume the stated facts and recovery paths are true. Do not promise an undo, estimated duration, support route or data retention that the implementation does not provide. Do not announce routine changes repeatedly. Use a polite status region for asynchronous outcomes; reserve alerts for urgent errors. Include units and time zones where ambiguity affects a decision. Avoid truncating the only available name for a resource.

Report an error's cause only when it is known; a failed request alone does not establish that a connection, service or person caused it. Explain prerequisites for unavailable actions. Keep cancellation, opt-out, consent and destructive consequences clear, including what is optional. Do not make an action sound harmless by hiding its effect. Pending-button feedback can prevent repeated clicks, but does not prove that a service deduplicates requests; verify retry behavior before recommending it.

## Localizable content

Translate complete messages with the project's localization system instead of joining fragments in English word order. Describe each placeholder and provide a representative value for translators. Handle the locale's plural categories, longer names, mixed-direction identifiers and the actual number, date, currency and time-zone conventions without changing their underlying meaning. Keep product names, code and identifiers intact where required. Give translators the control's location, trigger and purpose; obtain language review when possible. A simulated expansion or right-to-left layout is not proof of a correct translation.

Use the requested locale rather than guessing language from a person's location. Preserve the existing placeholder syntax and approved glossary. Test relevant plural categories with realistic counts; keep currency, units and time-zone meaning explicit when presentation changes. Preserve URLs and identifiers, and do not shorten away an action's consequence to fit a control. Reflow the control instead. Review directional controls deliberately; do not mirror every icon or image automatically.

For a substantial flow, a lightweight content record can connect each message to its trigger, variable values, confirmed outcome and available next step. A single label does not need a formal matrix. Preserve the meaning and qualifications of existing copy during refinement. Use [copy and design craft](craft.md) for claim evidence, voice and scope.

The optional [content review record](../reference/content-review-template.md) provides a starting format. Keep draft wording, confirmed product facts and executed checks distinct.

## Charts and new compositions

UI success/error colors are not a categorical chart palette. For a chart-specific extension, define categorical and sequential roles per supported mode, labels/patterns as alternatives to color, a text/table equivalent and explicit unknown/missing-data states. Validate the chart in its actual context before adding those roles to the canonical source.

The shared Studio fixture intentionally isolates theme differences. Add an editorial reader, dense table or mobile workflow only with a concrete task and acceptance evidence. Do not invent native adapters or additional color schemes merely to increase format counts.
