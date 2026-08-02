---
slug: clutchd-visual-polish
status: approved
intent: unclear
review_required: true
plan_path: .omo/plans/clutchd-visual-polish.md
plan_sha256: 93a0071bd1ab12bac2d14637497d03d91a7b0b6489588b850e2743e690c2d552
review_round_id: r1
pending-action: reviewer gate completed (round r1); amendments applied and hash recomputed; final user approval; execution via /start-work after issue-fixes lands
review:
  momus:
    status: completed
    workspace_root: null
    runtime_home: null
    target: .omo/plans/clutchd-visual-polish.md
    round_id: r1
    plan_sha256: 93a0071bd1ab12bac2d14637497d03d91a7b0b6489588b850e2743e690c2d552
    launch_id: null
    session: null
    result: "Findings captured (no final written verdict; verification loop). Independently confirmed: A3 13px/11px floor error, A4 600-within-spec, BrowserFrame:22 max-w, TechnologySection:194 line error, dependency conflict SecurityTrustSection:205, Lighthouse 100x4 unrealistic. All amendments applied."
  independent:
    status: completed
    workspace_root: null
    runtime_home: null
    target: .omo/plans/clutchd-visual-polish.md
    round_id: r1
    plan_sha256: 93a0071bd1ab12bac2d14637497d03d91a7b0b6489588b850e2743e690c2d552
    launch_id: null
    session: null
    result: "NOT-READY -> amended per action plan. Shared-file contradiction resolved (fixes in scope post-issue-fixes; AC1/AC3 require them). Lighthouse re-scoped (npx lighthouse pilot, reduced-motion emulation, >=95 perf fallback + recorded LoadingIntro deviation). AC3 per-role floors. A1 enumerated (~27 literals). C8 pinned. Citation errors fixed (BrowserFrame:22, CTASection:115, EcosystemSection:198, TechnologySection lines)."
---

# Work Plan: clutchd-visual-polish

> Status: COMPLETED (2026-08-02). Executed via `/start-work` after final approval and after `clutchd-issue-fixes` landed (dependency satisfied). All WU-1..WU-4 closed; AC1-AC11 verified; evidence in `.omo/start-work/evidence/` (final-build-2.log, visual-qa-18pair-matrix.log, visual-qa-walk.log, visual-qa-walk-verify.log, lighthouse-run.*.json).

## Human TL;DR

The site already shipped a full redesign (`clutchd-redesign.md`). This is a **conservative compliance pass**: fix every DESIGN.md violation found by three completed audits (typography/color, spacing/layout, motion/interaction), keep the site visually identical in language, and gate on a single-pass real-Chrome Lighthouse 100 + design-compliance greps + `/visual-qa` at 375/768/1280. No new fonts, no new color identity, no hero/footer rewrites.

**Three deliberate deviations are RECORDED, NOT changed** (veto-able): (1) the dark footer contradicts DESIGN.md "always white bg" but is a brand choice; (2) the hero differs from DESIGN.md sec-3 "living canvas" spec; (3) blue eyebrow labels are prescribed by DESIGN.md's own SectionHeading spec (spec-internal tension).

**Sequencing**: this plan depends on `clutchd-issue-fixes` landing first (shared files `Footer.tsx`, `SecurityTrustSection.tsx`, and the 6 new pages). Shared-file compliance fixes are IN scope here and execute after issue-fixes lands (dependency satisfied) — AC1/AC3 require them (reviewer-mandated resolution).

## Components (topology ledger)

| ID | Outcome | Status | Evidence |
|----|---------|--------|----------|
| C1 | Design-system token compliance (color/type/spacing/motion) | active | DESIGN.md; 3 audits completed 2026-08-01 |
| C2 | Hero + narrative alignment with "living canvas" | deferred | DESIGN.md sec 1,3; deviation recorded (kept as-is) |
| C3 | Section rhythm / asymmetry / center-alignment violations | active | DESIGN.md sec 4; 15 CTA text-center sites |
| C4 | Motion + micro-interaction + reduced-motion | active | DESIGN.md sec 6; globals.css keyframes; 7 dead components |
| C5 | Responsive at 375/768/1280 | active | DESIGN.md sec 4; fixed-width risks |
| C6 | Accessibility / contrast / reduced-motion | active | DESIGN.md sec 5 |
| C7 | Dead CSS / unused animation components cleanup | active | globals.css:91-94; 7 components |

## Findings (cited, verified)

### A. Typography & color
- A1: Raw hex in implementation (sec 2.5) — **full enumerated list (reviewer sweep; the earlier list was incomplete)**: TechnologySection.tsx:22 (`#10B981`), :28 (`#3B82F6`), :34 (`#8B5CF6`), :40 (`#F59E0B`), :146 (gradient), :152; EcosystemSection.tsx:208 (`fill="#93C5FD"`); SecurityTrustSection.tsx:205 (`fill="#93C5FD"`) plus ~20 more in the same file (SVG strokes 121/131/137/143/149/159/167/176/193/215/223/230/238/248/258/264-267/282); Navigation.tsx:41 (logo `#2563eb`); NavigationMobile.tsx:52,67,73,79 (strokes `#0f172a`). **Expected ~27 literals total.** Note: `globals.css` hex is OUT of the `src/**/*.tsx` grep scope (footer-gradient, ::selection) — leave CSS as-is unless a rule says otherwise.
- A2: Status colors in marketing (sec 2, dashboard-only): MechanicExperienceSection.tsx:22-98 (emerald SVG), :127, :160-168, :204; marketplace/page.tsx:205-206,288; fleet/page.tsx:112; roadmap/page.tsx:18-37.
- A3: Type-scale violations (sec 5): Footer.tsx:228 (`text-xs font-black tracking-[0.22em]`), :267 (`font-black`), :270 (`text-[0.68rem] font-black tracking-[0.24em]` — 10.88px, below the 11px Overline floor; weight 900). TechnologySection.tsx:199,292,334 (`text-[0.625rem]` = 10px < 11px Overline floor).
- A4: Weight overrides (sec 5, display cap = 600): **`font-semibold` (600) is WITHIN spec — cap is 600, not 500** (reviewer-verified). Only **`font-bold` (700) on LiveDemoSection.tsx:39 violates**. Do NOT touch the 600-weight sites (SectionHeading.tsx:20, StatCounter.tsx:30, SecurityTrustSection.tsx:308, DashboardShowcaseSection.tsx:120,142, FleetView.tsx:142, MechanicView.tsx:38,81).
- A5: Center-aligned headings (sec 3): EcosystemSection.tsx:172 (h2); marketplace/page.tsx:260 (h3).
- A6: Center-aligned whole sections (sec 4): **page-level CTA blocks only** — marketplace:302, pricing:225, safety:164, roadmap:177, about:247, press:181, blog:146, careers:171, investors:241, customers:233, fleet:236, garages:236, mechanics:256 + FleetExperienceSection.tsx:108 + CompanySection.tsx:250 (15 sites). **Do NOT touch the `CTASection` component itself (CTASection.tsx:115): reviewer-verified it is left-aligned** (`max-w-2xl`, `items-start`) — "fixing" it would hit the ~13 pages that reuse it (scope blowup).
- A7: Blue eyebrows: widespread `text-blue-600` eyebrows (HeroSection:220, SecurityTrustSection:305, AIFeaturesSection:498, FleetExperienceSection:114, DriverExperienceSection:67, GarageExperienceSection:132, CompanySection:252). DESIGN.md SectionHeading spec prescribes blue-600 eyebrow → **spec-internal tension, record not fix**.

### B. Spacing & layout
- B1: CTA sections `py-24` vs `py-20` spec: CTASection.tsx:137 + 15 page-level CTA sections (Medium).
- B2: `app/platform/page.tsx:68` `py-16` vs `py-24` standard (High).
- B3: `max-w-7xl` (1280px) vs 1200px spec everywhere: all 19 section components + Navigation.tsx:24 + Footer.tsx:254 + every inner page (Systemic, Medium). Gated on render check of dashboard showcase at 1200px before mass-apply (D5).
- B4: Desktop side padding `px-8` vs `px-6` spec: Navigation.tsx:22,24; Footer.tsx:254; marketplace page (Medium).
- B5: Magic-number spacing (sec 4, 4px scale): MechanicView.tsx:30 (`gap-px`), TechnologySection.tsx:249,308 (`left-[5px]`/`left-[7px]` — **not :194**, which is the `text-[0.625rem]` tier label), RoadmapSection.tsx:91,97,99 (`left-[31px]`, `sm:pl-[62px]`, `size-[18px]`), SecurityTrustSection.tsx:335 (`pt-0.5`), EcosystemSection.tsx:310 (`mt-[5px]`).
- B6: Shadows on white cards (sec 7): `shadow-elevated` Dashboard.tsx:27, BrowserFrame.tsx:13, FleetExperienceSection.tsx:149; `shadow-lg` DriverView.tsx:57 (High).
- B7: Dead CSS: `.section-padding` globals.css:91-94 never used (Low).
- B8: Responsive risks: BrowserFrame.tsx:22 (`max-w-[60%]` — **not** `min-w-`, reviewer-verified; substance of finding unchanged), Dashboard.tsx:44 (`h-[calc(100%-36px)]`), platform page `min-h-[70vh]`:68 + `w-1/3`/`w-2/3`:80,87, ProductCard.tsx:23 (`w-56`) (Medium).
- B9: `StatsSection.tsx:14` `grid-cols-5` doesn't divide 12 (Low).
- B10: `body overflow-x-hidden` globals.css:65 may mask real overflow (verify at /visual-qa).

### C. Motion & interaction
- C1: Easing violations (sec 6, only `cubic-bezier(0.16,1,0.3,1)`): `pulse-ring` keyframes use `ease-in-out` (globals.css ~156-194); HeroSection.tsx:143,156 (`duration:14 ease:"linear"`); AIFeaturesSection.tsx:312 (`duration:1.2 repeat:Infinity ease:"linear"`); EcosystemSection `particle-flow` (linear).
- C2: Layout-property animation (sec 6, only transform+opacity): `particle-flow` animates `offset-distance` (High).
- C3: Duration-scale violations (Standard 200-300ms, Emphasis 400-600ms, Count-up 800-1200ms): HeroSection.tsx:94 (`duration:3` — count-up, spec 800-1200ms), :143,156 (14s ambient); EcosystemSection.tsx:198 (0.8s — SVG path-draw duration, not card hover; violation stands); AIFeaturesSection.tsx:312 (1.2s linear repeat). **14s ambient loops**: DESIGN.md's "Scroll-driven, linear" row arguably permits them — fix direction for :143,156 is to keep scroll-driven/linear intent but verify against the duration table; only change if the design table caps them (recorded as a review note, not a hard fix).
- C4: Reduced-motion only via CSS media query (globals.css:250-256); NO `useReducedMotion`/`MotionConfig reducedMotion` in React (Medium).
- C5: Zero `will-change` usage anywhere (sec 6 wants `will-change:transform` on actively animating elements) (Low).
- C6: 7 dead animation components (defined, never imported): PageTransition, CountUp, GradientShift, LineDraw, Parallax, TextReveal, AmbientParticles (Low).
- C7: Unused keyframes: `slide-up`, `fade-in-up` (Low).
- C8: Micro-interaction deltas vs catalog (sec 6): card lift 1px/0.5px vs 2px spec (TestimonialsSection.tsx:107, ProblemSection.tsx:159); button press 0.97 vs 0.98 (HeroSection.tsx:261); map-marker pulse → **pin to `Dashboard` map markers in `MechanicView`/`FleetView`** (concrete targets; add pulse to those markers only); notification slide-up never wired (out of scope — no notification system exists) (Medium).
- C9: EASE constant duplicated in 3+ section files (DRY, Low).

## Decisions

- D1: Ambition = user Q3 A (conservative polish). Fix every listed violation; record F2/F3/A7 deviations in TL;DR for veto.
- D2: Easing/durations consolidated to DESIGN.md single easing + tiered durations; `particle-flow` `offset-distance` replaced with transform/opacity animation.
- D3: Dead code removed: 7 unused animation components, unused keyframes, `.section-padding`, duplicate scrollbar block (globals.css:74-89 vs 231-247).
- D4: Reduced-motion extended to React layer (`useReducedMotion` gating JS-driven animations) alongside existing CSS block.
- D5: B3 `max-w` change gated: render dashboard showcase at 1200px first; only mass-apply if no layout breakage.
- D6: QA gate (single pass): `next build` + `next start`, `npx lighthouse` (real Chrome, mobile+desktop, median of 3, reduced-motion emulation) targeting 100/100/100/100 with ≥95 perf fallback + recorded LoadingIntro deviation (see WU-4.2), compliance greps (raw hex, non-token spacing, shadow-on-white), `/visual-qa` at 375/768/1280 **with before/after screenshot comparison** (WU-1.5 left-alignment and B3 max-w are visual changes by definition — gate on no-overflow + fidelity, not "identical"). Perfection ruleset: never weaken UX to buy points.
- D7: DESIGN.md updated where the pass changes tokens/spec (sec 2/4/5/6 if a fix requires a new token or rule tweak). Raw-hex values referenced in DESIGN.md are moved to `@theme inline` tokens.

## Work Units

### Phase 1: Token & typography compliance (A1-A6, A7 recorded)
- **WU-1.1** Replace raw hex in code with token references — **the enumerated A1 list is the contract** (TechnologySection.tsx:22,28,34,40,146,152; EcosystemSection.tsx:208; SecurityTrustSection.tsx:205 + the ~20 SVG literals in the same file; Navigation.tsx:41; NavigationMobile.tsx:52,67,73,79) → `--color-*` tokens (add tokens to `@theme inline` if missing; reviewer-verified `@theme inline` emits vars to `:root`, so runtime `var()` references resolve). **Then sweep**: run `grep -R '#[0-9a-fA-F]\{6\}' src --include='*.tsx'` and tokenize any remaining hits (expected ~27 total). Expect: the grep returns zero implementation hits; `globals.css` hex excluded (not `.tsx`).
- **WU-1.2** Re-theme marketing status colors to brand palette: MechanicExperienceSection.tsx:22-98,127,160-168,204; marketplace/page.tsx:205-206,288; fleet/page.tsx:112; roadmap/page.tsx:18-37 → neutral/brand-tinted equivalents. Dashboard components (MechanicView, GarageView, FleetView, DriverView) KEEP status colors (dashboard-exempt). Expect: no green/amber/red in `sections/` or marketing `app/` pages.
- **WU-1.3** Fix type scale: Footer.tsx:228,267,270 → weight 600 max (no `font-black`) + tracking to scale + `text-[0.68rem]` (10.88px) → `text-xs` (12px, ≥ 11px Overline floor); TechnologySection.tsx:199,292,334 `text-[0.625rem]` (10px) → `text-xs` (12px). Expect: no font weight > 600, no size below the DESIGN.md per-role floor (Label 12px, Overline 11px) in implementation.
- **WU-1.4** Weight overrides (A4): convert ONLY `LiveDemoSection.tsx:39` `font-bold` (700) → `font-semibold` (600, the display cap). The 600-weight sites are within spec — leave unchanged. Expect: DESIGN.md weight map enforced (max 600 for display).
- **WU-1.5** Center-alignment: EcosystemSection.tsx:172 h2 + marketplace/page.tsx:260 h3 → left-aligned with asymmetric layout; the 15 page-level CTA sections (A6 — page files only, **NOT the CTASection component**) → left-align content, keep CTA button centered. Expect: no `text-center` on section/heading containers in the cited lines; CTASection.tsx untouched.
- **WU-1.6** Record A7 (blue eyebrows) as deliberate deviation in DESIGN.md sec 3 note. No code change.

### Phase 2: Spacing & layout (B1-B10, B3 gated)
- **WU-2.1** CTA padding: CTASection.tsx:137 + 15 page-level CTA sections → `py-20` (B1).
- **WU-2.2** `app/platform/page.tsx:68` `py-16` → `py-24` (B2).
- **WU-2.3** Gated `max-w`: render check at 1200px for dashboard showcase; if clean, replace `max-w-7xl` → `max-w-[1200px]` (or token) across all section components + Navigation + Footer + inner pages (B3, D5).
- **WU-2.4** Side padding: Navigation.tsx:22,24, Footer.tsx:254, marketplace `px-8` → `px-6` desktop (B4).
- **WU-2.5** Magic numbers → 4px-token values: **MechanicView.tsx:30 `gap-px` → decision made: replace with `gap-0` + hairline border dividers (grid cells get `border` + `border-t/border-l`)**, matching dashboard cell look; TechnologySection.tsx:249,308, RoadmapSection.tsx:91,97,99, SecurityTrustSection.tsx:335, EcosystemSection.tsx:310 → 4px-scale tokens (B5).
- **WU-2.6** Shadows: Dashboard.tsx:27, BrowserFrame.tsx:13, FleetExperienceSection.tsx:149, DriverView.tsx:57 → `shadow-card`/borders per sec 7 (B6).
- **WU-2.7** Remove dead `.section-padding` (B7) + duplicate scrollbar block (D3).
- **WU-2.8** Responsive fixes: BrowserFrame.tsx:22 (`max-w-[60%]`), Dashboard.tsx:44, platform page :68,80,87, ProductCard.tsx:23 (B8).
- **WU-2.9** StatsSection.tsx:14 `grid-cols-5` → `grid-cols-4`/`grid-cols-6` (B9).
- **WU-2.10** Verify `overflow-x-hidden` necessity at /visual-qa; remove if masks nothing (B10).

### Phase 3: Motion & interaction (C1-C9)
- **WU-3.1** Replace `ease-in-out` in `pulse-ring` + all `linear`/other easings with DESIGN.md single easing: globals.css pulse-ring, HeroSection.tsx:143,156, AIFeaturesSection.tsx:312, EcosystemSection particle-flow (C1).
- **WU-3.2** Replace `offset-distance` animation in `particle-flow` with transform/opacity-composited animation (C2).
- **WU-3.3** Duration tiers: HeroSection.tsx:94 (3s count-up → 800-1200ms), :143,156 (14s ambient — keep scroll-driven/linear intent; only change if the DESIGN.md duration table caps them), EcosystemSection.tsx:198 (0.8s → Standard 200-300ms), AIFeaturesSection.tsx:312 (1.2s → Emphasis 400-600ms) (C3).
- **WU-3.4** React-level reduced-motion: wrap JS-driven animations in `useReducedMotion`/`MotionConfig` alongside CSS block (C4).
- **WU-3.5** Add `will-change: transform` on actively animating elements (C5).
- **WU-3.6** Delete 7 dead animation components (C6) + unused keyframes `slide-up`/`fade-in-up` (C7).
- **WU-3.7** Micro-interaction alignment: card lift → 2px (TestimonialsSection.tsx:107, ProblemSection.tsx:159), button press → 0.98 (HeroSection.tsx:261), map-marker pulse on `Dashboard` markers in MechanicView/FleetView only (C8).
- **WU-3.8** Consolidate EASE to one shared export (C9).

### Phase 4: QA gate (single pass)
- **WU-4.1** `next build` + `next start`.
- **WU-4.2** Lighthouse: **pilot first** — run Lighthouse on `/` against `next start` BEFORE Phase 1 changes to establish the baseline and isolate the `LoadingIntro` overlay's impact (layout.tsx:42 renders a full-screen white overlay ~3.5s on every page; it is an LCP threat on a 100-score gate). Tooling: `lighthouse` is NOT installed — use `npx lighthouse` (no package.json change, no new dependency committed; this is tooling, not a lib). Run with **reduced-motion emulation** (`prefers-reduced-motion: reduce` — LoadingIntro shortens to ~500ms under it), mobile + desktop presets, median of 3 → 100/100/100/100 target (perfection ruleset: never weaken UX to buy points). If the pilot shows the overlay makes 100 infeasible, **fallback threshold ≥95 perf with the LoadingIntro deviation recorded** — surface to user before proceeding.
- **WU-4.3** Compliance greps: raw hex in implementation (must be zero in `src/**/*.tsx`), non-token spacing, shadow-on-white, font weights > 600, sizes below per-role floor.
- **WU-4.4** `/visual-qa` at 375/768/1280 (three breakpoints; review with two agents per skill: design-system/functional + visual-fidelity) **with before/after screenshot comparison** — gate on no-overflow (AC10) and fidelity of the 15-CTA realignment.
- **WU-4.5** Manual verification on real target: full page walk, interactions, reduced-motion emulation.

## Acceptance Criteria (observable)

- AC1: Zero raw hex in implementation (all via tokens).
- AC2: Zero status colors in marketing sections/pages (dashboard exempt).
- AC3: Type scale enforced: no weight > 600, **no size below the DESIGN.md per-role floor (Label 12px, Overline 11px)** — do NOT rewrite the 11px Overline eyebrows (A7 is spec'd at DESIGN.md:61 and sec-5 Section Heading; record not fix).
- AC4: No `text-center` on section/heading containers (15 CTA sites + 2 headings fixed).
- AC5: Spacing on 4px token scale; no `shadow-md+` on white cards.
- AC6: Single easing + tiered durations; zero layout-property animations.
- AC7: Reduced-motion honored at both CSS and React layers.
- AC8: 7 dead components + unused keyframes + `.section-padding` + duplicate scrollbar removed.
- AC9: Lighthouse ≥ 95 perf (mobile + desktop, median of 3), single pass; 100/100/100/100 target with LoadingIntro deviation recorded if the pilot proves the overlay caps the score; reduced-motion emulation used in the harness.
- AC10: `/visual-qa` clean at 375/768/1280; no overflow regressions.
- AC11: DESIGN.md updated to match any token/spec changes.

## Rollback

- One commit per phase; any phase revertable independently. Token additions are additive. Component deletions are recoverable via git history. Easing/duration changes are pure data edits. If Lighthouse regression appears, revert the offending phase commit, not the whole pass.

## Out of Scope (Must NOT)

- NO new pages/routes (owned by `clutchd-issue-fixes`).
- NO typography direction change / new fonts (Inter stays).
- NO new color identity / no dark mode.
- NO hero/footer/section layout rewrites (conservative pass; deviations recorded).
- NO dependency changes / new libs committed. **Exception: `npx lighthouse` is permitted as QA tooling** (transient, not a package.json dependency — reviewer-mandated since `lighthouse` is not installed and Playwright alone cannot produce a score).
- NO content/copy rewrites.
- NO overlap with `clutchd-issue-fixes` shared files until that plan lands (dependency). **Shared-file fixes are IN scope, not deferred**: WU-1.1 (SecurityTrustSection.tsx:205), WU-1.3 (Footer.tsx:228/267/270), WU-2.4 (Footer.tsx:254) execute against those files *after* issue-fixes lands (the dependency is already satisfied), because AC1/AC3 require them. The earlier "DEFERRED to a sequenced follow-up" language is rescinded.
- NO QA loops beyond one pass.

## Dependencies

- **Blocked by**: `clutchd-issue-fixes` landing first (shared files Footer.tsx, SecurityTrustSection.tsx; new pages created there).

## Approval Gate

status: approved
<!-- Reviewer gate (round r1) COMPLETED: independent verdict NOT-READY -> 7 amendments applied per action plan, hash recomputed (93a0071b...). USER APPROVED both plans 2026-08-01, accepting the ≥95 perf Lighthouse fallback with recorded LoadingIntro deviation. -->

Final user decision required (2 items):
1. **Lighthouse gate**: approve `npx lighthouse` pilot + reduced-motion emulation + ≥95 perf fallback with recorded LoadingIntro deviation (recommended by reviewer) — or require 100/100/100/100 strictly (would force a LoadingIntro change, contradicting "visually identical"). — **DECIDED: ≥95 perf fallback accepted.**
2. Approve plan for execution via /start-work (after issue-fixes lands) — or request further changes. — **DECIDED: approved.**
