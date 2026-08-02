# Counter Verification Evidence

**Subject:** "0+" stat counter behavior on the ClutchD portfolio homepage
**File:** `src/components/sections/CompanySection.tsx`
**Date:** 2026-08-01

---

## Facts Verified

### a. AnimatedStatValue initializes its display value at 0

- **Citation:** `CompanySection.tsx:19`
- **Proof:** `const count = useMotionValue(0);` — the motion value starts at `0`, so before any scroll interaction the rendered output is `0+`.

### b. The animation triggers on scroll into view (useInView, once:true)

- **Citation:** `CompanySection.tsx:18`
- **Proof:** `const isInView = useInView(ref, { once: true });` — the `once: true` option means the callback fires only the first time the element enters the viewport.
- **Citation:** `CompanySection.tsx:21-28`
- **Proof:** The `useEffect` guards on `if (!isInView) return;` and then calls `animate(count, target, ...)` only when `isInView` becomes `true`.

### c. The target values are 10000, 50000, 500

- **Citation:** `CompanySection.tsx:132-136`
- **Proof:** `statHighlights` is defined inline (not imported) with values `"10,000+"`, `"50,000+"`, `"500+"`.
- **Citation:** `CompanySection.tsx:233`
- **Proof:** `target={parseInt(stat.value.replace(/[^0-9]/g, ""), 10)}` strips non-numeric characters and parses to `10000`, `50000`, and `500` respectively.

### d. No code change is required — the pre-animation "0+" state is expected

- **Citation:** `CompanySection.tsx:19, 21-28`
- **Proof:** `useMotionValue(0)` sets the initial value to `0`. The `useEffect` at line 21 only fires when `isInView` becomes `true`, at which point `count.set(0)` is called again (redundant but harmless) and `animate(count, target, ...)` begins the count-up. Before scroll, the component renders `0+`. This is the intended pre-animation state.

---

## Note on statHighlights Source

The context claim stated that `statHighlights` is "imported." In fact, it is **defined inline** at `CompanySection.tsx:132-136` within the same file. No external data source is imported for these values.

---

## Verdict

**Counters are expected pre-animation state.** The "0+" display is not a bug — it is the correct initial value of `useMotionValue(0)` before the scroll-triggered `useInView` animation fires. No code change is required.

---

## Pre-existing Uncommitted Changes

`git status --porcelain` shows **no modified or staged src/ files**. The only untracked items are in `.omo/` (boulder.json, drafts/, plans/), which are outside the scope of this verification.
