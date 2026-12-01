# Local visual acceptance

Run `npm run test:visual:local` on Windows after installing the pinned dependencies and Playwright browsers. The suite fails on missing or changed baselines. It runs separately from the default browser suite and Linux CI, using Chromium, Firefox and WebKit at device scale factor 1.

| Surface | Captures per mode and engine |
| --- | --- |
| Responsive components | Populated detail/bulk controls at 320×1000 and 1280×1000, full page; open toolbar menu at 768×1000, element capture; focused invalid edit dialog at 320×900, viewport capture. |
| Product, editorial and invitation compositions | Each page at 375×900 and 1280×900, full page after loading and decoding imagery. |
| Default composition reading journey | Additional opening, middle and ending viewport captures at both composition widths. This supplements full-page images, which alone do not establish sticky-header behavior while scrolling. |
| Button-state panels | Each mode's seven appearances × normal/hover/pressed/focus at 375×1000 and 1280×1000, element captures. These are preview-state panels; native pointer/held-press contrast remains tested separately in button-states.spec.mjs. |

The current five designs/eight modes produce **120 cases and 342 image comparisons**. Snapshot names identify design, mode, surface, width and state. Each capture attaches viewport, scroll position and selection metadata to the JSON result. Initial baseline creation is not a successful regression comparison: review the images, then run again without update flags.

Images live under `baselines/win32/<engine>/`. Normal runs use `updateSnapshots: 'none'`: a missing image fails without creating a baseline. The existing 0.2% differing-pixel allowance is retained. Fonts and lazy images must finish loading; animations are disabled during capture. Text, controls and error messages are not masked. Browser/OS rendering changes require review, not automatic acceptance. For an intentional update, run `npm run test:visual:local -- --update-snapshots=changed` (or `missing` when introducing new images), inspect the diff and record the reason and exact reviewed subset in the audit log. Never use an update flag to conceal a functional, accessibility or layout failure.

Results are in `test-results/local-visual-results.json`; mismatch artifacts are in `test-results/local-visual/`. Record the source revision/diff, OS, runner/browser versions, actual images opened and any remaining limitations. A screenshot comparison does not replace the shared accessibility gate, real device/assistive-technology tasks, fluent-language review or independent user acceptance. Windows images cannot certify Linux, macOS or physical mobile rendering.
