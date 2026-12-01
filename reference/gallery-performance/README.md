# Gallery loading verification

The gallery keeps its existing appearance while loading a generated subset of canonical design roles and deferring offscreen preview images. The featured preview stays eager and high priority.

Three interleaved cold-cache samples per version on one Chromium host measured median LCP of 4,352 ms before and 2,148 ms after. Conditions: 390 × 844 CSS px, DPR 2, 150 ms latency, 200,000 bytes/s download and 4× CPU throttling. Initial resource transfer fell from 1,297,325 to 776,124 bytes; CLS stayed at 0.01753. These are bounded lab measurements, not field/mobile percentile or INP guarantees.

The [375 px capture](gallery-375.png) and [1280 px capture](gallery-1280.png) use a 900 px viewport height and full-page capture after scrolling to load/decode all previews and waiting for fonts. Both after images were inspected; each is byte-identical to its corresponding before image. Other sizes, physical devices and screen readers are not inferred from this comparison. No Linux pixel baselines were changed.

The gallery regression tests verify every supported mode against canonical tokens, image priority/deferred loading, narrow reflow, reduced motion, focus and keyboard activation, and reading without JavaScript. Hosted execution results are linked from the pull request.
