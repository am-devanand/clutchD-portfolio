---
slug: clutchd-issue-fixes
status: approved
intent: clear
review_required: true
plan_path: .omo/plans/clutchd-issue-fixes.md
plan_sha256: 70d092301e5718a6f91b69544045388dbc406334153545747f70830be257fb31
review_round_id: null
pending-action: write and review .omo/plans/clutchd-issue-fixes.md
review:
  momus:
    status: pending
    workspace_root: null
    runtime_home: null
    target: .omo/plans/clutchd-issue-fixes.md
    round_id: null
    plan_sha256: 70d092301e5718a6f91b69544045388dbc406334153545747f70830be257fb31
    launch_id: null
    session: null
    result: null
  independent:
    status: pending
    workspace_root: null
    runtime_home: null
    target: .omo/plans/clutchd-issue-fixes.md
    round_id: null
    plan_sha256: 70d092301e5718a6f91b69544045388dbc406334153545747f70830be257fb31
    launch_id: null
    session: null
    result: null
approach: Fix the 14 broken internal links (1 nav /login + 13 footer hrefs) and the SecurityTrustSection SVG hydration mismatch; verify the "0+" stat counters are animation pre-state, not a bug. Dead-link strategy RESOLVED by user: relink to closest live page where a closest exists, CREATE a minimal designed page where none exists (user rule: "if not present make the pages") - 8 relinks + 6 new pages incl. /sign-in. Verification = single-pass tests-after automated QA (user rule: no iterative test loop): production build + automated link audit + Playwright console check + lint.
---

# Draft: clutchd-issue-fixes

## Components (topology ledger)
<!-- id | outcome (one line) | status: active|deferred | evidence path -->
- C1 | Navigation "Sign In" /login resolves to a real destination | active | src/components/layout/Navigation.tsx:89, NavigationMobile.tsx:132 → CREATE /sign-in
- C2 | All 13 footer dead links in columns[] resolve to real pages | active | src/components/layout/Footer.tsx:168-207 → 8 relinks + 5 new pages
- C3 | Homepage hydrates with zero console errors (SVG mismatch gone) | active | src/components/sections/SecurityTrustSection.tsx:182-207
- C4 | "0+" counters verified as expected pre-animation state, documented, no code change | active | src/components/sections/CompanySection.tsx:10-41,219-240

## Open assumptions (announced defaults)
<!-- Record any default you adopt instead of asking, so the user can veto it at the gate. -->
- User decision (locked): dead-link strategy = relink-to-closest; where no closest exists, CREATE the page ("if not present make the pages"). /login becomes a deliberately-designed static Sign-in page (no auth backend - the site is a marketing/portfolio build; the dashboard is already a static mockup, so a static sign-in shell is consistent).
- New pages are MINIMAL designed pages: reuse existing SectionHeading + CTASection components, DESIGN.md token classes, 0 product logic. Each is one page.tsx + route dir under app/.
- User decision (locked): test strategy = tests-after automated QA, ONE pass (user: "dont do testing over and over again in loop"). No permanent test framework installed.
- site.ts site.footer config (all-valid links) stays the source for link TARGETS where its entries match the footer column semantics; columns[] hrefs get corrected in place (minimal diff), config not wired in.

## Findings (cited - path:lines)
- F1: 14 broken internal link targets = 15 href instances (nav /login ×2 + 13 footer hrefs). Nav: Navigation.tsx:89 (`href="/login"`), NavigationMobile.tsx:132 (same). Footer: Footer.tsx columns[] - /platform/command-center:168, /platform/live-tracking:169, /platform/service-catalog:170, /solutions/fleet-operators:177, /solutions/ev-ecosystems:178, /solutions/insurance:179, /solutions/towing:180, /technology/smart-dispatch:186, /technology/analytics:187, /technology/live-radar:188, /technology/api:189, /company/contact:196, /company/partners:197. All other internal links (site.ts nav/footer config, page CTAs, breadcrumbs) resolve.
- F2: /login and all 13 footer targets return 404 (verified via curl in prior session). Custom not-found.tsx renders branded 404 page, so failures are branded dead-ends, not raw errors.
- F3: Existing routes that DO exist: /, /platform, /marketplace, /pricing, /roadmap, /safety, /solutions/{customers,fleet,garages,mechanics}, /company/{about,blog,careers,investors,press}, /legal/{privacy,terms}.
- F4: Hydration mismatch: SecurityGraphic computes SVG line/dot coordinates via Math.cos/Math.sin (SecurityTrustSection.tsx:182-207). Server vs client produce different last-ulp float results (98.44555433772328 vs 98.44555433772325), triggering React hydration warning on / (single console error, seen in prior Playwright session). Fix: round computed coords (Math.round(x*100)/100) so both sides emit identical attribute strings - visually identical for 0.3px decorative strokes.
- F5: "0+" counters are NOT a bug: CompanySection.tsx:10-41 AnimatedStatValue starts at 0 and animates to targets 10000/50000/500 (statHighlights:133-135) when scrolled into view (useInView once:true). Prior session snapshot caught pre-animation state. No code change required.
- F6: src/data/site.ts:21-46 defines a site.footer config whose links ALL resolve - but Footer.tsx ignores it (uses its own columns[]). columns[] is what renders; hrefs corrected in place.
- F7: No test infra exists: glob found no playwright.config.* / *.test.* / *.spec.* / vitest/jest configs. playwright@^1.62.0 is an unused dependency - usable for the one-pass QA without installing anything.
- F8: prior plan .omo/plans/clutchd-redesign.md shows site was fully rebuilt (build passing); its "18 static routes" count is WRONG (reviewer-verified: glob src/app/**/page.tsx = 17 files; F3 lists exactly 17). No app/sitemap.ts exists — do not create one.

## Decisions (with rationale)
- D1: Hydration fix = round computed SVG coordinates to 2 decimals in SecurityGraphic (SecurityTrustSection.tsx:182-207). Deterministic identical output both sides; invisible visual delta. (Technical, reversible.)
- D2: "0+" counters = verified expected behavior; plan documents it, changes nothing. (Evidence-backed.)
- D3: Dead-link strategy (user): relink-to-closest, else CREATE page. Per-target resolution table:
  - /login (nav x2) → CREATE app/sign-in/page.tsx (static designed sign-in shell)
  - /platform/command-center → RELINK → /platform
  - /platform/live-tracking → RELINK → /platform
  - /platform/service-catalog → RELINK → /platform
  - /solutions/fleet-operators → RELINK → /solutions/fleet
  - /solutions/ev-ecosystems → CREATE minimal page (no closest live equivalent)
  - /solutions/insurance → CREATE minimal page (no closest)
  - /solutions/towing → CREATE minimal page (no closest)
  - /technology/smart-dispatch → RELINK → /platform
  - /technology/analytics → RELINK → /platform
  - /technology/live-radar → RELINK → /platform
  - /technology/api → RELINK → /platform
  - /company/contact → CREATE minimal page (natural IA target, no closest)
  - /company/partners → CREATE minimal page (no closest)
- D4: Test strategy (user) = tests-after automated QA, single pass: `npm run build` (must pass), automated link audit (every internal href on every route returns 200), Playwright console check on / (zero hydration errors), `npm run lint`. No loop, no new test framework.
- D5: Each new page ships with: DESIGN.md-compliant hero (SectionHeading reuse), 2-3 body sections reusing existing component primitives where sensible, CTASection, **inline `export const metadata` in page.tsx** (repo convention, verified in solutions/customers/page.tsx — Next.js does not auto-discover a standalone metadata.ts). No product logic, no forms that submit. No i18n wiring (next-intl installed but unused in src — verified). No sitemap changes.

## Scope IN
- Fix/replace all 14 broken internal hrefs: 8 relinks in Footer.tsx columns[] + 2 nav hrefs → /sign-in; 5 new minimal designed pages (sign-in, ev-ecosystems, insurance, towing, contact, partners = 6 total incl. sign-in) - each under app/<route>/page.tsx.
- Fix SecurityGraphic hydration mismatch; verify homepage console has 0 errors.
- Automated single-pass verification: build + link audit + Playwright console check + lint.
- Document the "0+" counter verification in the plan.

## Scope OUT (Must NOT have)
- NO product/auth backend for /sign-in (static shell only).
- NO design/visual changes (that is the separate clutchd-visual-polish plan).
- NO touching social links, mailto links, external URLs.
- NO new test framework install, NO repeated test loops.
- NO rewiring Footer.tsx to consume site.ts config (in-place href corrections only).
- NO scope creep into other 404s or content edits.

## Open questions
- (None - all forks resolved. Approval gate is the veto point for the D3 page-creation defaults and D5 page scope.)

## Approval gate
status: approved
<!-- Reviewer gate r1 done; USER APPROVED 2026-08-01. Plan file: .omo/plans/clutchd-issue-fixes.md (sha 70d09230...). Execute via /start-work. -->
