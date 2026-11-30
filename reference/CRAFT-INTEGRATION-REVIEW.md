# Copy and design integration completeness review

Reviewed November 15, 2026 (America/New_York), on base commit `07541021014055b9b74c137e66fc74d05dcf0e2a` plus the local guidance changes. This follows the [initial integration review](CRAFT-REVIEW.md); its receipt remains a record of that earlier state.

The app-design guidance integration is complete within the scope below. This is a source-coverage and distribution conclusion, not proof of improved model output or universal compliance. Five designs, eight modes and Midnight/dark remain unchanged.

## Gaps found and addressed

| Finding | Revision | Evidence |
| --- | --- | --- |
| Current bundles included the guidance, but normal checks could allow a future omission | Added [guidance validation](../scripts/check-guidance.mjs) to `npm run check`, independently of the builder's context list | All six bundles match their included sources; 21 guides carry the standalone contract. Six injected missing, duplicate or stale-content cases are rejected. |
| One-file Stitch delivery relied on a brief summary and inaccessible follow-up paths | Expanded the shared [guide template](../templates/design-guide.md) with compact scope, evidence, state, localization, preference and verification rules | Regenerated every guide; README and format documentation explain repository-root paths and when to attach the full context. |
| Some content safeguards were implicit | Added error-cause evidence, consent and optionality, retry boundaries, requested locale, placeholder syntax and preserved numeric meaning | [Content guidance](../docs/content.md) and the standalone handoff contain these decisions. |
| Scope and creative advice needed clearer boundaries and calibration | Added critique-only behavior, source-data instruction boundaries, claim qualifications, asset provenance, system extraction and two original worked examples | [Craft guide](../docs/craft.md); examples are explicitly illustrative and untested. |
| Proposed agent cases lacked a reproducible review procedure | Added separate task/reviewer inputs, fresh contexts, exact run records, paired conditions and explicit evidence limits | [Case protocol](craft-review-cases.md#run-and-record-a-case); the five cases remain unrun. |

## Coverage and deliberate boundaries

The review compared 21 source files at a fixed revision, including all eleven subject references, the entrypoint, license, coverage/conflict notes and evaluation protocol. The source revision, file hashes and research snapshot remain in private local records. Relevant general practices are expressed in new collection-specific prose; private files and third-party material were not vendored.

| Source practice area | Collection coverage |
| --- | --- |
| Audience/task scope, diagnosis, brief precedence and preservation | Craft scope and diagnosis; agent instructions; standalone contract |
| Claims, voice, qualifications, structure and copy/visual coherence | Craft evidence rules, worked examples and optional content review record |
| Subject-based composition, typography, imagery, motion and contextual visual choices | Craft, polish, foundations and the selected design's visual roles |
| Operational states, forms, accessible behavior and responsive constraints | Content, components, patterns, accessibility and responsive acceptance |
| Localization, terminology, variables and uncertain outcomes | Content and optional handoff; realistic reflow and language-review limits |
| Critique, simplification, stronger/quieter emphasis, adaptation, performance and system extraction | Craft operations; measure actual gains and preserve required behavior |
| Approved references and preference boundaries | Craft: contextual application, provisional inferences and authorized maintenance only |
| Browser compatibility, existing-stack reuse and optional tools | Craft compatibility gate and the existing support/contribution contracts |
| Controlled screenshots, scanner incompletes and capability-aware delivery | Responsive evidence record, craft verification and support contract |
| Portable delivery and reproducible review | Six context bundles, 21 compact guides, core packaging checks and the unrun case protocol |

The collection integrates methods for app design and its supporting content. It does not become a general copywriting skill installer or reproduce source-specific CLI tools, personal preference databases, native host routing, provider integrations, benchmarks or archived outputs. Specialized email, social-post, slide and document workflows are outside this app-design scope. Shared evidence and hierarchy principles still apply; [identity and sharing](../docs/identity-and-sharing.md) covers the collection's supported social assets.

Token formats continue to represent visual values; they cannot carry the full editorial method. The selected design/Stitch guide carries the compact rules, while `llms-full.txt` carries the complete craft/content guidance. Consumers must supply those files deliberately; automatic discovery is not assumed. Existing collection conventions remain defaults unless the brief authorizes a change. No new global palette or style blacklist is introduced.

## Verification and remaining limits

The [new receipt](../audit/craft-integration-checks.json) records a clean pinned installation, build, core checks, external validators, distribution and negative-case counts, links, privacy boundaries and ignored-inventory status. Official Stitch lint reports zero errors in all nine emitted mode guides; the existing unused-palette warnings are retained. Checks use the current generated outputs and preserve the earlier receipt.

No executable UI, styles, tokens, assets, dependencies or browser baselines changed. No new browser run was required or claimed. The five illustrative agent cases and new evaluation criteria remain unrun, and neither source research nor formatting checks count as independent agent evidence. Live Stitch/Figma imports, translations, physical devices and assistive-technology limits remain as documented in [support](../docs/support.md). No model-quality improvement is claimed. Changes remain local and uncommitted.
