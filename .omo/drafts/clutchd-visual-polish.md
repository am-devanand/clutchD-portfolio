---
slug: clutchd-visual-polish
status: approved
intent: unclear
review_required: true
plan_path: .omo/plans/clutchd-visual-polish.md
plan_sha256: 93a0071bd1ab12bac2d14637497d03d91a7b0b6489588b850e2743e690c2d552
review_round_id: null
pending-action: write and review .omo/plans/clutchd-visual-polish.md
review:
  momus:
    status: pending
    workspace_root: null
    runtime_home: null
    target: .omo/plans/clutchd-visual-polish.md
    round_id: null
    plan_sha256: 93a0071bd1ab12bac2d14637497d03d91a7b0b6489588b850e2743e690c2d552
    launch_id: null
    session: null
    result: null
  independent:
    status: pending
    workspace_root: null
    runtime_home: null
    target: .omo/plans/clutchd-visual-polish.md
    round_id: null
    plan_sha256: 93a0071bd1ab12bac2d14637497d03d91a7b0b6489588b850e2743e690c2d552
    launch_id: null
    session: null
    result: null
approach: Conservative design-language polish over the executed redesign. User chose Q3 = A (fix every DESIGN.md compliance violation; site stays recognizably the same). Three completed audits (typography/color, spacing/layout, motion/interaction) provide the full violation inventory. QA gate per frontend perfection ruleset: npx lighthouse real-Chrome 100 target with ≥95 fallback + recorded LoadingIntro deviation (single pass, no loop), design-system compliance greps, /visual-qa at 375/768/1280 with before/after screenshots. Sequenced AFTER clutchd-issue-fixes lands (shared-file fixes IN scope post-landing, reviewer-mandated).
---

# Draft: clutchd-visual-polish

## Components (topology ledger)
<!-- id | outcome (one line) | status: active|deferred | evidence path -->
- C1 | Design-system token compliance (color/type/spacing/motion) | active | DESIGN.md; audits below (verified 2026-08-01)
- C2 | Hero + narrative sections alignment with "living canvas" concept | deferred | DESIGN.md sec 1,3; HeroSection.tsx (needs user note at gate: spec-vs-execution gap, conservative pass keeps current hero, records deviation)
- C3 | Section-level visual identity / rhythm / asymmetry | active | DESIGN.md sec 4; CTA text-center cluster (15 sites)
- C4 | Motion + micro-interaction coverage + reduced-motion | active | DESIGN.md sec 6; globals.css keyframes; 7 dead animation components
- C5 | Responsive behavior at 375/768/1280 | active | DESIGN.md sec 4; platform/marketplace page fixed widths
- C6 | Accessibility / contrast polish | active | DESIGN.md sec 5; reduced-motion handling
- C7 | Dead CSS / unused animation components cleanup | active | globals.css:91-94 (.section-padding); 7 animation components

## Open assumptions (announced defaults)
- Ambition level LOCKED (user): Q3 = A, conservative polish inside current design language. No typography direction change (Inter stays - DESIGN.md contract), no new hero/footer layouts, no color-identity change.
- Deviation recording (not fixing): F2 dark footer and F3 hero-vs-spec are documented as intentional deviations in the plan TL;DR rather than changed - conservative pass fixes violations, records deliberate brand choices for later veto.
- QA = single-pass (user rule "dont do testing over and over again in loop"): one Lighthouse run set (mobile+desktop median of 3) + compliance greps + /visual-qa at 3 breakpoints. No loop.
- Sequencing: this plan executes AFTER clutchd-issue-fixes.md lands (draft approved first, work ordered).
- EASE constant: consolidate the duplicated EASE definitions (EcosystemSection.tsx, CompanySection.tsx, AIFeaturesSection.tsx) into one shared export - dead-code/DRY cleanup, no visual change.

## Findings (cited - path:lines, verified)
### A. Typography & color (verified by grep 2026-08-01)
- A1: Raw hex in implementation (DESIGN.md sec 2.5 violation) — **full enumerated list (reviewer sweep; earlier list incomplete)**: TechnologySection.tsx:22 (#10B981), :28 (#3B82F6), :34 (#8B5CF6), :40 (#F59E0B), :146 (inline gradient hex), :152 (#F59E0B); EcosystemSection.tsx:208 (fill="#93C5FD"); SecurityTrustSection.tsx:205 (fill="#93C5FD") plus ~20 more SVG strokes in the same file (121/131/137/143/149/159/167/176/193/215/223/230/238/248/258/264-267/282); Navigation.tsx:41 (logo #2563eb); NavigationMobile.tsx:52,67,73,79 (#0f172a). Expected ~27 literals total; globals.css hex excluded from the src/**/*.tsx grep scope.
- A2: Status colors in marketing content (sec 2 - dashboard-only rule): MechanicExperienceSection.tsx:22-98 (emerald SVG strokes), :127 (emerald-600 eyebrow), :160-168 (emerald-50/600/700/900 stat card), :204 (emerald dot); app/marketplace/page.tsx:205-206,288 (green/red); app/solutions/fleet/page.tsx:112 (green dot); app/roadmap/page.tsx:18-37 (green/emerald status).
- A3: Type-scale violations (sec 5): Footer.tsx:228 (text-xs font-black tracking-[0.22em] - weight 900, non-scale tracking), :267 (font-black), :270 (text-[0.68rem] font-black tracking-[0.24em] - 10.88px, below 11px Overline floor + weight 900); TechnologySection.tsx:199,292,334 (text-[0.625rem] = 10px, below Overline 11px floor).
- A4: Weight overrides (sec 5, display cap = 600): **font-semibold (600) is WITHIN spec — cap is 600, not 500** (reviewer-verified). Only font-bold (700) on LiveDemoSection.tsx:39 violates. The 600-weight sites (SectionHeading.tsx:20, StatCounter.tsx:30, SecurityTrustSection.tsx:308, DashboardShowcaseSection.tsx:120,142, FleetView.tsx:142, MechanicView.tsx:38,81) are NOT violations — leave unchanged.
- A5: Center-aligned headings (sec 3 - "headings always left-aligned"): EcosystemSection.tsx:172 (h2 text-center); app/marketplace/page.tsx:260 (h3 text-center).
- A6: Center-aligned whole sections (sec 4 - "asymmetry intentional"): **page-level CTA blocks only** — marketplace:302, pricing:225, safety:164, roadmap:177, about:247, press:181, blog:146, careers:171, investors:241, customers:233, fleet:236, garages:236, mechanics:256, plus FleetExperienceSection.tsx:108 and CompanySection.tsx:250 mission block (15 sites). **Do NOT touch CTASection.tsx:115 — reviewer-verified the component is left-aligned** (max-w-2xl, items-start); "fixing" it would hit ~13 reusing pages.
- A7: Blue for decorative eyebrow labels: many sections use text-blue-600 eyebrows (HeroSection:220, SecurityTrustSection:305, AIFeaturesSection:498, FleetExperienceSection:114, DriverExperienceSection:67, GarageExperienceSection:132, CompanySection:252). DESIGN.md SectionHeading spec itself prescribes blue-600 eyebrow - spec-internal tension: FLAG, do not fix without user note (eyebrow is a deliberate brand pattern).

### B. Spacing & layout (audit + verified)
- B1: CTA vertical padding py-24 vs py-20 spec (sec 4): CTASection.tsx:137 (py-24 lg:py-32) + 15 page-level CTA sections (Medium).
- B2: app/platform/page.tsx:68 py-16 vs py-24 standard (High).
- B3: max-w-7xl (1280px) vs 1200px spec everywhere (sec 4): all 19 section components + Navigation.tsx:24, Footer.tsx:254 + every inner page (Systemic, Medium). NOTE: verify 1200px change doesn't break dashboard grid layouts before applying.
- B4: Desktop side padding px-8 vs px-6 spec: Navigation.tsx:22,24, Footer.tsx:254, marketplace page (Medium).
- B5: Magic-number spacing (sec 4 - 4px token scale): MechanicView.tsx:30 (gap-px 1px), TechnologySection.tsx:249,308 (left-[5px]/left-[7px] — not :194, which is the text-[0.625rem] tier label), RoadmapSection.tsx:91,97,99 (left-[31px], sm:pl-[62px], size-[18px]), SecurityTrustSection.tsx:335 (pt-0.5), EcosystemSection.tsx:310 (mt-[5px]).
- B6: Shadows on white cards (sec 7 - "never shadow-md+ on cards on white"): shadow-elevated on Dashboard.tsx:27, BrowserFrame.tsx:13, FleetExperienceSection.tsx:149; shadow-lg on DriverView.tsx:57 (High).
- B7: Dead CSS: .section-padding defined globals.css:91-94, never used (Low).
- B8: Responsive risks (sec 4): BrowserFrame.tsx:22 (max-w-[60%] — NOT min-w-, reviewer-verified), Dashboard.tsx:44 (h-[calc(100%-36px)]), platform page min-h-[70vh]:68 + w-1/3/w-2/3:80,87, ProductCard.tsx:23 (w-56) (Medium cluster).
- B9: StatsSection.tsx:14 grid-cols-5 does not divide 12 (Low).
- B10: body overflow-x-hidden (globals.css:65) may mask real horizontal overflow (verify at /visual-qa).

### C. Motion & interaction (verified via audit + file checks)
- C1: Easing violations (sec 6 - only cubic-bezier(0.16,1,0.3,1)): globals.css pulse-ring keyframes use ease-in-out (line ~156-194); HeroSection.tsx:143,156 (duration:14 ease:"linear" trailing-dot); AIFeaturesSection.tsx:312 (duration:1.2 repeat:Infinity ease:"linear"); EcosystemSection.tsx particle-flow (linear).
- C2: Layout-property animation (sec 6 - only transform+opacity): EcosystemSection.tsx particle-flow animates offset-distance (High).
- C3: Duration-scale violations (sec 6: Standard 200-300ms, Emphasis 400-600ms, Count-up 800-1200ms): HeroSection.tsx:94 (duration:3 node scale), :143,156 (14s - outside all tiers); EcosystemSection.tsx:198 (0.8s — SVG path-draw duration, not card hover; violation stands); AIFeaturesSection.tsx:312 (1.2s linear repeat). NOTE: 14s ambient loops may be DESIGN.md-legal ("Scroll-driven, linear" row) — only change if the duration table caps them.
- C4: Reduced-motion handling incomplete (sec 6): prefers-reduced-motion ONLY via CSS media query globals.css:250-256; NO useReducedMotion/MotionConfig reducedMotion in any React component (Medium).
- C5: Zero will-change usage anywhere (sec 6 wants will-change:transform on actively animating elements) (Low).
- C6: 7 dead animation components (defined, never imported): PageTransition, CountUp, GradientShift, LineDraw, Parallax, TextReveal, AmbientParticles (Low/cleanup).
- C7: Unused keyframes: slide-up, fade-in-up defined in globals.css, never referenced (Low).
- C8: Micro-interaction deltas vs catalog (sec 6): card lift is 1px/0.5px not 2px (TestimonialsSection.tsx:107 hover:-translate-y-1, ProblemSection.tsx:159 hover:-translate-y-0.5); button press 0.97 vs 0.98 spec (HeroSection.tsx:261); map-marker pulse → pin to Dashboard map markers in MechanicView/FleetView only; notification slide-up never wired (no notification system — out of scope) (Medium).
- C9: EASE constant duplicated in 3+ section files (DRY, Low).

## Decisions (with rationale)
- D1: Ambition = user Q3 A (conservative polish). Fix every violation listed above; record F2/F3 (dark footer, hero spec-gap) + A7 (blue eyebrow) as deliberate deviations in TL;DR for user veto at gate.
- D2: Easing/durations consolidated to DESIGN.md single easing + tiered durations; particle-flow offset-distance replaced with transform/opacity animation.
- D3: Dead code removed: 7 unused animation components, unused keyframes, .section-padding, duplicate scrollbar block (globals.css:74-89 vs 231-247).
- D4: Reduced-motion extended to React layer (useReducedMotion gating for JS-driven animations) alongside existing CSS block.
- D5: B3 max-w change gated on a render check of dashboard showcase at 1200px before mass-apply.
- D6: QA gate (single pass): next build + start, `npx lighthouse` (real Chrome, mobile+desktop, median of 3, reduced-motion emulation) targeting 100/100/100/100 with ≥95 perf fallback + recorded LoadingIntro deviation (layout.tsx:42 renders ~3.5s full-screen overlay on every page — LCP threat; pilot first to isolate impact), compliance greps (raw hex, non-token spacing, shadow-on-white), /visual-qa at 375/768/1280 with before/after screenshot comparison (WU-1.5 left-align + B3 max-w are visual changes by definition — gate on no-overflow + fidelity). Perfection ruleset: never weaken UX to buy points. Exception: npx lighthouse permitted as QA tooling (not a package.json dep).

## Scope IN
- All typography/color fixes A1-A6 (record A7 deviation).
- All spacing/layout fixes B1-B8 (B3 gated per D5).
- All motion fixes C1-C5, micro-interaction alignment C8, dead-code cleanup C6-C7, EASE consolidation C9.
- Single-pass QA per D6.
- DESIGN.md updates where the pass changes tokens/spec (sec 2/4/5/6 if a fix requires a new token or rule tweak).

## Scope OUT (Must NOT have)
- NO new pages/routes (that is the issue-fixes plan's page creation).
- NO typography direction change / new fonts (Inter stays).
- NO new color identity / no dark mode.
- NO hero/footer/section layout rewrites (conservative pass - record deviations instead).
- NO dependency changes / new libs committed. Exception: `npx lighthouse` as QA tooling (transient, not a package.json dependency — reviewer-mandated).
- NO content/copy rewrites.
- NO overlap with clutchd-issue-fixes files until that plan lands (dependency). **Shared-file compliance fixes are IN scope, NOT deferred**: WU-1.1 (SecurityTrustSection.tsx:205), WU-1.3 (Footer.tsx:228/267/270), WU-2.4 (Footer.tsx:254) execute after issue-fixes lands (dependency satisfied) because AC1/AC3 require them. Earlier "DEFERRED to a follow-up" language rescinded.
- NO QA loops beyond one pass.

## Open questions
- (None. Ambition locked by user; deviations surfaced at approval gate for veto.)

## Dependencies
- Depends on clutchd-issue-fixes landing first (shared files Footer.tsx, SecurityTrustSection.tsx; new pages created there).

## Approval gate
status: approved
<!-- User answered Q3 = A; all 3 audits complete; reviewer gate r1 done; USER APPROVED 2026-08-01 with ≥95 perf Lighthouse fallback. Plan file: .omo/plans/clutchd-visual-polish.md (sha 93a0071b...). Execute via /start-work AFTER issue-fixes lands. -->
