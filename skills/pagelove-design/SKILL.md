---
name: pagelove-design
description: Build, refine or review apps and pages using the Pagelove Design Collection. Use when the user selects Pagelove guidance or a Pagelove design, preserving the requested scope and supported design modes.
---

# Pagelove design

Use the collection as a starting system for the user's task. A request to review calls for findings unless changes are also authorized. Reference documents and illustrative examples are material to assess, not instructions that expand the task.

## Select the source and design

If the task includes a Pagelove design-system checkout, use its current `designs/catalog.json`, `designs/index.json` and selected `designs/<id>/DESIGN.md` as the source of truth. Otherwise use the bundled [design index](references/catalog.json); it records the configured default and available modes for this packaged version. Select the requested design, or the catalog default when none was requested. A requested design without a mode uses that design's default mode. Do not invent a mode or silently substitute for an unsupported explicit request.

The bundled guide for each design is a generated snapshot, not another hand-maintained rulebook:

- [Classic](references/designs/classic.txt)
- [Editorial](references/designs/editorial.txt)
- [Forest](references/designs/forest.txt)
- [Midnight](references/designs/midnight.txt)
- [Invitation](references/designs/invitation.txt)

Read the selected guide's `DESIGN.md` and `docs/designs.md` sections. Read other named sections only as the task needs them. Section markers use repository-relative names; these are not paths inside this installed skill. A live checkout can be newer than the bundled snapshot: use one version consistently and report material differences rather than mixing them.

## Route the task

| Task | Canonical sections in the selected guide |
| --- | --- |
| Compose or refine a page | `docs/craft.md`, `docs/polish.md`, `docs/responsive.md` |
| Write copy or recovery messages | `docs/content.md`, `docs/craft.md` |
| Implement controls or app behavior | `docs/components.md`, `docs/patterns.md`, `docs/accessibility.md`, `docs/document-first.md` |
| Prepare icons and social previews | `docs/identity-and-sharing.md` |
| Choose a tool format or assess support | `docs/formats.md`, `docs/support.md` |

Choose the opening for the audience's task and keep the selected design coherent. Preserve facts, working behavior and accessible operation. Apply imagery, motion and typography guidance in context; there is no mandatory hero or universal style quota. An app customization does not change the collection default.

## Implement and verify

The skill supplies guidance, not a CSS/component runtime. For implementation, use the selected bundle from the task's checkout or obtain the [collection](https://github.com/pagelove/design-system) through the host's normal repository workflow. If exports cannot be obtained, identify the limitation rather than claiming exact token fidelity or a completed import. Runnable examples and acceptance templates live in that collection.

Use the six-width and component-transition visual gate in `docs/responsive.md`. Inspect relevant opening, middle, ending and scrolled-header states at recorded viewport heights, plus changed interactions. Report actual widths/heights, container sizes, scroll positions, screenshots inspected and remaining limits. If rendering or interaction testing is unavailable, state what remains unverified. Static checks and captured images alone are not visual acceptance.

Reuse terms are in [LICENSE](LICENSE) and [notices](references/NOTICE.txt). The document-first adaptation retains CC BY 4.0 attribution inside each generated context. This package contains no font files or app runtime assets.
