# Responsive acceptance record

Status: not run. Replace every placeholder with actual evidence; an empty row is not a pass.

- App/build or commit:
- Reviewer and date:
- Browser/version, OS, device or emulation:
- Design/mode and locale/font loading:
- Comparison conditions, fixture data, masks and motion suppression (if any):
- Accessibility scanner/version, rule scope and unresolved incomplete results (if used):
- Required widths: 320, 375, 768, 1024, 1280, 1768 CSS px; add each component transition ±1px.

| Viewport width × height / container width | Section / scroll position / header state | Screen / component state and realistic content | Text size / actual zoom / spacing / direction | Automated result and flags | Screenshot | Opened and visually inspected by | Result, revision or explicit exception |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Not run | Opening / top | Populated / long content | Not run | Not run | None | Nobody | Pending |
| Not run | Middle / before and after sticky change | Populated / long content | Not run | Not run | None | Nobody | Pending |
| Not run | Ending / footer | Populated / long content | Not run | Not run | None | Nobody | Pending |
| Not run | Not run | Edit / validation / pending | Not run | Not run | None | Nobody | Pending |
| Not run | Not run | Detail / secondary view | Not run | Not run | None | Nobody | Pending |
| Not run | Not run | Menu / dialog / bulk actions | Not run | Not run | None | Nobody | Pending |
| Not run | Not run | Empty / recovery / unavailable media | Not run | Not run | None | Nobody | Pending |

Record keyboard/focus, anchor clearance and dialog recovery results. List every actual breakpoint and inspected neighboring width. Record short-height/landscape checks when sticky or fixed content is present. Inspect viewport captures as well as full-page composition: the latter alone does not prove scrolled behavior. State which screenshot subsets were inspected if captures exceed review coverage. For exceptions, name the element and width/height/position/state, explain the intentional behavior and link evidence. Do not use editorial/game exceptions to excuse clipping or lost interaction.

Remaining untested widths/heights/scroll positions/states, actual zoom, devices, assistive technology or languages:

Final decision: pending. Responsive acceptance requires the [visual gate](../docs/responsive.md#visual-acceptance-gate), not only a page-overflow pass.
