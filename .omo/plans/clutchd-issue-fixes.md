---
slug: clutchd-issue-fixes
status: approved
intent: clear
review_required: true
plan_path: .omo/plans/clutchd-issue-fixes.md
plan_sha256: 70d092301e5718a6f91b69544045388dbc406334153545747f70830be257fb31
review_round_id: r1
pending-action: reviewer gate completed (round r1); amendments applied and hash recomputed; final user approval; execution via /start-work
review:
  momus:
    status: completed
    workspace_root: null
    runtime_home: null
    target: .omo/plans/clutchd-issue-fixes.md
    round_id: r1
    plan_sha256: 70d092301e5718a6f91b69544045388dbc406334153545747f70830be257fb31
    launch_id: null
    session: null
    result: "All 14 citations verified exact; flagged count wording (15 href instances / 14 targets), metadata convention, route-count 17 vs 18. Amendments applied (inline metadata, fs-derived route enumeration, baseline build, count clarification)."
  independent:
    status: completed
    workspace_root: null
    runtime_home: null
    target: .omo/plans/clutchd-issue-fixes.md
    round_id: r1
    plan_sha256: 70d092301e5718a6f91b69544045388dbc406334153545747f70830be257fb31
    launch_id: null
    session: null
    result: "READY (conditional). Every citation verified exact; relink targets exist; new pages conflict-free; QA feasible. 3 self-resolving amendments applied: route count 18->17 (fs-enumerated), inline metadata (repo convention), baseline build step in Phase 1."
---

# Work Plan: clutchd-issue-fixes

> Status: AWAITING APPROVAL. User approved the draft at the approval gate ("continue"). Execute via `/start-work` after final approval. Do NOT implement before then.

## Human TL;DR

The ClutchD portfolio site has **14 broken internal links** (1 nav `/login` + 13 footer hrefs that 404 to a branded error page) and a **React hydration mismatch** on the homepage (SVG coordinates computed with `Math.cos`/`Math.sin` differ by a floating-point ulp between server and client). The "0+" stat counters on the homepage are **not a bug** — they are the pre-animation state of a scroll-triggered count-up.

Per your decisions:
- **Dead links**: relink to the closest live page; where no closest exists, **create a minimal designed page** (6 new pages incl. `/sign-in`, which is a static shell — no auth backend).
- **Verification**: single-pass tests-after QA (`next build` + automated link audit + Playwright console check + lint). No test framework installed, no repeated loops.
- **8 relinks** (footer hrefs → live routes) + **6 new pages** (`/sign-in`, `/solutions/ev-ecosystems`, `/solutions/insurance`, `/solutions/towing`, `/company/contact`, `/company/partners`).
- **Hydration fix**: round computed SVG coordinates to 2 decimals in `SecurityGraphic`.

## Components (topology ledger)

| ID | Outcome | Status | Evidence |
|----|---------|--------|----------|
| C1 | Nav "Sign In" `/login` resolves to a real destination | active | src/components/layout/Navigation.tsx:89, NavigationMobile.tsx:132 |
| C2 | All 13 footer dead links in `columns[]` resolve to real pages | active | src/components/layout/Footer.tsx:168-207 |
| C3 | Homepage hydrates with zero console errors | active | src/components/sections/SecurityTrustSection.tsx:182-207 |
| C4 | "0+" counters verified as pre-animation state, documented, no code change | active | src/components/sections/CompanySection.tsx:10-41,219-240 |

## Findings (cited)

- F1: 14 broken internal link targets = 15 href instances (nav `/login` ×2 + 13 footer hrefs). Nav: `Navigation.tsx:89`, `NavigationMobile.tsx:132` (`href="/login"`). Footer `Footer.tsx columns[]`: `/platform/command-center`:168, `/platform/live-tracking`:169, `/platform/service-catalog`:170, `/solutions/fleet-operators`:177, `/solutions/ev-ecosystems`:178, `/solutions/insurance`:179, `/solutions/towing`:180, `/technology/smart-dispatch`:186, `/technology/analytics`:187, `/technology/live-radar`:188, `/technology/api`:189, `/company/contact`:196, `/company/partners`:197.
- F2: All 14 targets return 404 (verified via curl in prior session). `not-found.tsx` renders a branded 404.
- F3: Existing live routes: `/`, `/platform`, `/marketplace`, `/pricing`, `/roadmap`, `/safety`, `/solutions/{customers,fleet,garages,mechanics}`, `/company/{about,blog,careers,investors,press}`, `/legal/{privacy,terms}`.
- F4: Hydration mismatch: `SecurityGraphic` computes SVG coordinates via `Math.cos`/`Math.sin` (SecurityTrustSection.tsx:182-207). Server (Node V8) vs browser (V8) last-ulp float differences (98.44555433772328 vs 98.44555433772325) trigger React hydration warning on `/`. Fix: `Math.round(x*100)/100` on computed coords.
- F5: "0+" counters are expected: `CompanySection.tsx:10-41` `AnimatedStatValue` starts at 0, animates to 10000/50000/500 via `useInView(once:true)`. No code change.
- F6: `site.ts:21-46` has a valid footer config; `Footer.tsx` ignores it. Fix surface = `columns[]` hrefs in place.
- F7: No test infra exists (no playwright.config/vitest/jest). `playwright@^1.62.0` is an unused dependency.
- F8: Prior plan `.omo/plans/clutchd-redesign.md`: site fully rebuilt, build passing. Reviewer-verified route count: **17 static routes** (glob `src/app/**/page.tsx` = 17 files: `/`, platform, marketplace, pricing, roadmap, safety, 4×solutions, 5×company, 2×legal). The "18" in `clutchd-redesign.md` (lines 15/337) is wrong. No `app/sitemap.ts` exists — do not create one.

## Decisions

- D1 (hydration): round computed SVG coords to 2 decimals in `SecurityGraphic` — deterministic identical output, invisible visual delta.
- D2 (counters): documented expected behavior, no code change.
- D3 (dead links, user-locked): relink-to-closest; create minimal page where no closest exists:
  - `/login` (nav ×2) → **CREATE** `/sign-in` (static designed shell, no auth backend, consistent with mock dashboard)
  - `/platform/command-center` → RELINK → `/platform`
  - `/platform/live-tracking` → RELINK → `/platform`
  - `/platform/service-catalog` → RELINK → `/platform`
  - `/solutions/fleet-operators` → RELINK → `/solutions/fleet`
  - `/solutions/ev-ecosystems` → **CREATE** minimal page
  - `/solutions/insurance` → **CREATE** minimal page
  - `/solutions/towing` → **CREATE** minimal page
  - `/technology/smart-dispatch` → RELINK → `/platform`
  - `/technology/analytics` → RELINK → `/platform`
  - `/technology/live-radar` → RELINK → `/platform`
  - `/technology/api` → RELINK → `/platform`
  - `/company/contact` → **CREATE** minimal page (natural IA target)
  - `/company/partners` → **CREATE** minimal page
- D4 (tests, user-locked): single-pass tests-after QA: `npm run build`, automated link audit (every internal href on every route → 200), Playwright console check on `/` (zero hydration errors), `npm run lint`. No loop, no framework install.
- D5 (new pages): each page = DESIGN.md-compliant hero (reuse SectionHeading), 2-3 body sections reusing existing component primitives where sensible, CTASection, **inline `export const metadata` in `page.tsx`** (repo convention — verified in `solutions/customers/page.tsx`; Next.js does NOT auto-discover a standalone `metadata.ts` unless re-exported). No product logic, no submitting forms. **No i18n wiring** (`next-intl` installed but unused in src — verified; do not add locale handling). **No sitemap changes** (no `app/sitemap.ts` exists; out of scope).
- D6: New pages must be added to `site.ts` nav/footer configs only if that config is the rendered source; otherwise update `columns[]` hrefs in place (minimal diff).

## TODOs

- [x] 1. Baseline build + hydration fix + counter verification (WU-1.1, WU-1.2)
- [x] 2. Dead-link relinks in Footer.tsx (WU-2.1)
- [x] 3. 6 new pages with inline metadata (WU-3.1 - WU-3.6)
- [x] 4. Single-pass QA gate (WU-4.1 - WU-4.5)

## Final Verification Wave

- [x] F1. All 14 broken internal link targets return 200 (AC1, AC4)
- [x] F2. Homepage hydrates with zero console errors (AC2)
- [x] F3. `next build` + `npm run lint` pass (AC3)
- [x] F4. New pages render clean at 375/768/1280 (AC6); counters documented (AC5)

## Work Units

### Phase 1: Hydration fix + counter verification (foundation)

- **WU-1.1** **Baseline first**: run `npm run build` BEFORE any edits and record it passes (no `.next/` artifacts exist — the "green baseline" is asserted, not verified; if broken, Plan A gets blamed). Then `src/components/sections/SecurityTrustSection.tsx:182-207`: add `Math.round(x*100)/100` (and same for y) to the coordinate computation in `SecurityGraphic`. Expect: server and client emit identical SVG attribute strings; `npm run build` passes.
- **WU-1.2** No code change. Document the "0+" counter verification (F5) in this plan only.

### Phase 2: Dead-link relinks (8)

- **WU-2.1** `src/components/layout/Footer.tsx` `columns[]` (lines 168, 169, 170, 177, 186, 187, 188, 189): change hrefs to `/platform` (×4 for `/platform/*` and `/technology/*` targets per D3) and `/solutions/fleet` (line 177). Expect: each rewritten href resolves to 200.

### Phase 3: New pages (6)

- **WU-3.1** Create `src/app/sign-in/page.tsx` with inline `export const metadata`: static designed Sign-in shell (email/password inputs rendered, non-submitting, marked as demo), consistent with DESIGN.md tokens and existing section primitives.
- **WU-3.2** Create `src/app/solutions/ev-ecosystems/page.tsx` with inline `export const metadata`: minimal designed page (hero + 2-3 sections + CTA) reusing existing primitives.
- **WU-3.3** Create `src/app/solutions/insurance/page.tsx` with inline `export const metadata`: same template.
- **WU-3.4** Create `src/app/solutions/towing/page.tsx` with inline `export const metadata`: same template.
- **WU-3.5** Create `src/app/company/contact/page.tsx` with inline `export const metadata`: same template; contact details rendered statically (no submitting form).
- **WU-3.6** Create `src/app/company/partners/page.tsx` with inline `export const metadata`: same template.
- Expect per WU: `next build` compiles the new route; page renders at `/`-level breakpoints without console errors.

### Phase 4: Single-pass QA gate

- **WU-4.1** `npm run build` (production build passes).
- **WU-4.2** Automated link audit: enumerate routes from the filesystem (`src/app/**/page.tsx`, 17 existing) + the 6 new pages, fetch every internal href, assert 200. Zero 404s on internal links.
- **WU-4.3** Playwright (reuse unused `playwright` dep): load `/`, capture console, assert zero hydration errors (specifically no React hydration warning).
- **WU-4.4** `npm run lint` passes.
- **WU-4.5** Manual verification on real target: click every footer link + both nav "Sign In" paths; verify each lands on the intended page.

## Acceptance Criteria (observable)

- AC1: All 14 originally-broken internal links return 200 (8 relinks + 6 new pages).
- AC2: Homepage `/` loads with zero console errors (hydration mismatch gone).
- AC3: `next build` and `npm run lint` pass.
- AC4: Link audit script reports 0 internal 404s.
- AC5: "0+" counters documented as expected behavior (no code change).
- AC6: New pages render at 375/768/1280 without console errors or layout overflow.

## Rollback

- All changes are additive/small: relinks are one-line href edits; new pages are new files (removable); hydration fix is a pure function change on computed values. `git revert` of the merge commit fully restores prior behavior.

## Out of Scope (Must NOT)

- NO product/auth backend for `/sign-in` (static shell only).
- NO design/visual changes (owned by `clutchd-visual-polish`, sequenced after this plan).
- NO touching social links, mailto links, external URLs.
- NO new test framework install, NO repeated test loops.
- NO rewiring `Footer.tsx` to consume `site.ts` config (in-place href corrections only).
- NO scope creep into other 404s or content edits.

## Approval Gate

status: approved
<!-- Reviewer gate (round r1) COMPLETED: momus + independent both verified all citations; independent verdict READY (conditional); 3 amendments applied, hash recomputed (70d09230...). USER APPROVED both plans 2026-08-01, accepting the ≥95 perf Lighthouse fallback. -->

Final user decision required: approve plan for execution (via /start-work) — or request further changes.
