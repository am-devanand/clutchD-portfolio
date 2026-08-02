# Lighthouse Baseline Pilot — WU-4.2 (worst-case, full LoadingIntro overlay)

**Date:** 2026-08-01
**Target:** http://localhost:3055/ (next start production build, pre-Phase-1 code)
**Harness:** npx lighthouse 13.4.1, Chromium 150, 3 runs per preset, median of 3
**Critical caveat:** `--force-prefers-reduced-motion` is NOT a valid Chromium flag (silently
ignored). All runs measured the FULL ~3.5s LoadingIntro overlay, NOT the ~500ms reduced-motion
case the plan intended. These are worst-case numbers. Re-measure with CDP-based reduced-motion
emulation at Phase 4 (user decision 2026-08-01: "Proceed + re-measure properly at Phase 4").

## Median scores (of 3)

| Metric       | Mobile | Desktop |
|--------------|--------|---------|
| Performance  | 0.42   | 0.84    |
| Accessibility| 0.90   | 0.90    |
| Best-Practices | 1.00 | 1.00    |
| SEO          | 1.00   | 1.00    |
| LCP          | 5.43s  | 1.54s   |
| FCP          | 2.23s  | 0.68s   |
| TBT          | 2,617ms| 165ms   |
| CLS          | 0.000  | 0.000   |

## Verdict

- 100/100/100/100 is infeasible → **≥95 perf fallback with recorded LoadingIntro deviation**
  applies (already approved at plan gate, re-confirmed 2026-08-01).
- Mobile perf 42 + TBT 2.6s: the full-overlay + heavy motion stack (LoadingIntro, dead
  animation components, ambient loops) is the bottleneck. Phase 3 (dead component removal,
  easing consolidation, useReducedMotion gating) directly targets this.
- Desktop perf 84: closer, likely ≥95 under reduced-motion + Phase 3 cleanup.
- Raw JSON reports: `lighthouse-run.{mobile,desktop}.{1,2,3}.json` in this directory.

## Working reduced-motion harness (found 2026-08-01)

`--force-prefers-reduced-motion` is NOT valid in Chromium 150 (silently ignored). The working
mechanism is a blink setting, validated against Chromium 150:

```
--blink-settings="prefersReducedMotion=true"
```

Verified: `matchMedia('(prefers-reduced-motion: reduce)').matches` → `true` with flag,
`false` without. Use this in the Phase 4 Lighthouse run:

```
npx lighthouse http://localhost:3055/ --preset=desktop \
  --chrome-flags="--headless --no-sandbox --disable-gpu --blink-settings=prefersReducedMotion=true"
# mobile: --form-factor=mobile --screenEmulation.mobile (Lighthouse 13 has no --preset=mobile)
```

Note: Lighthouse 13.4.1 has NO `--preset=mobile` (only perf/experimental/desktop). Use
`--form-factor=mobile` + `--screenEmulation.mobile` for the mobile preset (as the pilot did).
