## Problem and resulting behavior

Describe the consumer problem and what changes. Link the issue if there is one.

## Verification

List checks actually run and their results. For UI changes, include inspected screenshots and task evidence. State untested environments explicitly.

## Contribution checklist

- [ ] Edited canonical sources and regenerated dependent files where needed.
- [ ] Recorded the plan and change batch in audit/CHANGELOG.md.
- [ ] Ran the checks required by CONTRIBUTING.md.
- [ ] For component/consumer CSS changes, ran the override guard, normal-mode native state contrast and production-order integration tests; resolved incomplete scan results and inspected the affected state matrix.
- [ ] Accessibility scans use the shared WCAG A/AA gate, including WCAG 2.1 A; every incomplete finding has a measured resolution or fails acceptance, with original evidence retained.
- [ ] For layout/control changes, reported viewport widths/heights, container sizes, sections/scroll positions, component states, inspected screenshots and remaining limits using the responsive acceptance template; marked not applicable with a reason otherwise.
- [ ] Preserved supported modes and the configured default, or documented an intentional change.
- [ ] Updated relevant guidance, compatibility notes and public-safe evidence.
- [ ] For copy/design changes, preserved authorized scope, checked factual and state implications, and regenerated the guidance bundles; otherwise marked not applicable.
- [ ] Retained licenses and attribution; removed private data from the contribution.

## Compatibility and limits

Describe any migration, conversion loss or remaining verification limit. Explain any deliberate visual-baseline update.
