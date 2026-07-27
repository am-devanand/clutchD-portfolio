# ClutchD Homepage Redesign — Implementation Plan

## TL;DR (For Humans)

Complete rebuild of clutchd-website homepage into a premium, scroll-driven product showcase. 15 sections with unique visual identities. Dashboard morphs between views as user scrolls. Design system defined in DESIGN.md. All existing section/components/UI files will be replaced. The plan decomposes into 13 parallel work units.

---

## Prerequisites

- [x] DESIGN.md exists at project root — YES (created)
- [x] `motion` v12 available — YES (package.json has `motion: ^12.42.2`)
- [x] Tailwind v4 with @theme — YES (globals.css configured)
- [x] Inter font via next/font — YES (layout.tsx has it)
- [x] Working build: `next build` passes — 18 static routes, 0 errors

---

## Phase 1: Foundation & Design System (Executed sequentially first)

### P1.1 — Design tokens & globals.css update
**File:** `src/app/globals.css`
- Ensure all DESIGN.md tokens exist in @theme block
- Add custom easing curve as CSS variable: `--ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1)`
- Add utility classes for section padding, text-balance, etc.
- No new CSS files — use Tailwind @theme exclusively
- **Verification:** `next build` passes, no unused CSS warnings

### P1.2 — Layout shell: Navigation + Footer rewrite
**Files:** `src/components/layout/Navigation.tsx`, `src/components/layout/NavigationMobile.tsx`, `src/components/layout/Footer.tsx`
- **Navigation:** Fluid Island pill nav — floating, `rounded-full`, detached from top with `mt-4 mx-auto w-max`, backdrop-blur on scroll, hamburger morphs to X on mobile
- **Navigation links:** Product, Solutions, Marketplace, Pricing, Company — sliding underline on hover
- **Footer:** Editorial multi-column layout, logo + tagline, nav groups as text lists, social icons, thin borders, `py-20`
- **Verification:** Renders correctly at 375/768/1280px, hamburger works, no LSP errors

---

## Phase 2: Dashboard Engine (Critical path — many sections depend on this)

### P2.1 — Scroll-driven dashboard container
**File:** `src/components/dashboard/Dashboard.tsx`
- Full-height panel with white bg + slate-50 canvas
- Title bar: view name + status dot (green pulsing) + action icons
- View switching via IntersectionObserver (30% threshold)
- Crossfade transition between views at 400ms
- Ambient auto-demo mode in hero (cycles through views on timer)
- Props: `view: DashboardView`, `className?: string`
- **Verification:** Mounts with a view, switches on prop change, no layout shift during transition

### P2.2 — Sidebar (shared icon navigation)
**File:** `src/components/dashboard/Sidebar.tsx`
- Vertical icon nav: Driver (map-pin), Mechanic (wrench), Garage (building), Fleet (truck), Marketplace (shopping-bag)
- Icons from Phosphor or custom SVG — not Lucide
- Active state: blue accent indicator
- Slim, border-right, full-height
- **Verification:** All icons render, active state toggles

### P2.3 — Driver View (map + mechanic search)
**File:** `src/components/dashboard/DriverView.tsx`
- Map placeholder: subtle grid with route lines (SVG), pulsing markers
- "Find Mechanic" search bar with pill input
- Nearby mechanic cards (2-3) with distance, rating, specialty
- Bottom: quick actions row (Service History, Payments, SOS)
- **Verification:** Renders within Dashboard, responsive at panel sizes

### P2.4 — Mechanic View (job queue + earnings)
**File:** `src/components/dashboard/MechanicView.tsx`
- Job queue list: request cards with vehicle info, status badge, time ago
- Status badges: New (blue), In Progress (amber), Completed (green)
- Top stats bar: Earnings Today, Jobs Completed, Rating
- Animated notification: "New service request — Hyundai i20 • 2 min away" slides in periodically
- **Verification:** Stats display, job cards render, notification animates

### P2.5 — Garage View (team + inventory + chart)
**File:** `src/components/dashboard/GarageView.tsx`
- Left panel: team roster (avatar + name + role + status dot)
- Right panel: inventory alerts (low stock items with amber badges)
- Bottom: simple SVG bar chart (weekly revenue — 7 bars)
- **Verification:** Panel splits correctly, chart renders with animated bars

### P2.6 — Fleet View (vehicles + alerts + utilization)
**File:** `src/components/dashboard/FleetView.tsx`
- Vehicle cards: model, license plate, driver, status, next service
- Alert banner: "3 vehicles due for service" with amber icon
- Bottom: utilization ring/sparkline (SVG donut chart)
- **Verification:** Cards in grid, alert displays, chart renders

### P2.7 — Marketplace View (cards grid)
**File:** `src/components/dashboard/MarketplaceView.tsx`
- Product cards in 2-column grid: part image placeholder, name, price, vendor
- Pill category filters at top: All, Engine, Brakes, Electrical, Body
- Search bar
- **Verification:** Grid renders, filters are clickable, search input works

---

## Phase 3: Hero & Living Dashboard

### P3.1 — Hero Section
**File:** `src/components/sections/HeroSection.tsx`
- Full viewport (`min-h-[100dvh]`)
- Dashboard fills the screen as the hero visual — NOT a traditional hero with headline on top
- Small label top-left: "ClutchD" with green status dot
- Headline quietly in lower-left quadrant: "The connected operating system for automotive care."
- Single CTA: "Explore the platform" as underlined text link
- Bottom: thin "Scroll" indicator with bouncing dot
- Dashboard runs in auto-demo mode cycling through views
- **Verification:** Full viewport, dashboard visible, auto-demo cycles, scroll indicator present

### P3.2 — Live Product Demo
**File:** `src/components/sections/LiveDemoSection.tsx`
- Scroll-driven product moments: request → accept → track → pay → review
- Each step: a small label appears naming the step, dashboard shows the corresponding view
- No explanatory text — pure demonstration
- Dashboard is sticky in a split layout (similar to current but refined)
- **Verification:** 5 steps play as user scrolls, each correctly maps to dashboard view

---

## Phase 4: Narrative Sections

### P4.1 — Problem Section
**File:** `src/components/sections/ProblemSection.tsx`
- **Layout:** Editorial split — left is a collage of messy artifacts (sticky notes, WhatsApp screenshots, paper invoices styled in muted tones); right is one large sentence stating the problem
- **Animation:** As user scrolls, the mess organizes itself into clean UI cards
- **Typography:** Large display title on right
- **Verification:** Split layout renders, animation triggers on scroll

### P4.2 — Ecosystem Visualization
**File:** `src/components/sections/EcosystemSection.tsx`
- **Layout:** Full-bleed network visualization
- Central "ClutchD" node with radiating connections to Drivers, Mechanics, Garages, Fleets, Marketplace, Admin
- Subtle particle flow between nodes (CSS keyframes or SVG animation)
- Hovering a node reveals a preview card
- Built with CSS/SVG — no external library
- **Verification:** Nodes render, hover works, animation plays

### P4.3 — Driver Experience Section
**File:** `src/components/sections/DriverExperienceSection.tsx`
- **Layout:** Left-aligned text (eyebrow + title + body) with floating phone/Dashboard mockup on the right
- Three capability strips below headline — thin, horizontal, not card boxes
- Dashboard panel showing the driver view
- **Verification:** Split layout, capability strips render

### P4.4 — Mechanic Experience Section
**File:** `src/components/sections/MechanicExperienceSection.tsx`
- **Layout:** Right-aligned text with full-width dashboard panel on the left
- Job queue with live-updating statuses
- "New Job Request" notification slides in periodically
- Emerald accent strip instead of blue
- Earnings counter
- **Verification:** Right-aligned layout, dashboard renders, notification animates

### P4.5 — Garage Experience Section
**File:** `src/components/sections/GarageExperienceSection.tsx`
- **Layout:** Full-width editorial
- Dashboard split into team roster (left) and inventory alerts (right)
- Revenue chart at bottom — SVG line with animated counters
- **Verification:** Full-width layout, chart renders with animation

### P4.6 — Fleet Experience Section
**File:** `src/components/sections/FleetExperienceSection.tsx`
- **Layout:** Immersive full-bleed
- Map visualization with floating vehicle cards
- "Service Due" alert pulses
- Cards expand on hover
- Text inside a glass panel overlay
- **Verification:** Full-bleed layout, cards render and expand on hover

### P4.7 — Marketplace Section
**File:** `src/components/sections/MarketplaceSection.tsx`
- **Layout:** Product grid with depth
- Cards respond to mouse position (parallax tilt)
- Pill category filters
- B2B wholesale sub-section with tiered pricing
- **Verification:** Grid renders, mouse parallax works, filters work

---

## Phase 5: Supporting Sections

### P5.1 — Dashboard Showcase
**File:** `src/components/sections/DashboardShowcaseSection.tsx`
- Carousel of all dashboard views
- Device mockups respond to scroll
- Navigation dots
- Each view labeled with role name + short capability
- **Verification:** Carousel scrolls, labels display, all 5 views shown

### P5.2 — Technology Section
**File:** `src/components/sections/TechnologySection.tsx`
- **Layout:** Magazine spread
- Large numbers paired with short text
- Alternating left/right timeline layout
- Minimal line-art icons
- **Verification:** Timeline renders, numbers display

### P5.3 — Why ClutchD (Stats)
**File:** `src/components/sections/StatsSection.tsx`
- Bold statistics as narrative headlines
- "2,500+ mechanics" is a headline, not a stat card
- Blue-50 surface for contrast
- Count-up animations on entry
- **Verification:** Stats render, counters animate

### P5.4 — Roadmap
**File:** `src/components/sections/RoadmapSection.tsx`
- Horizontal timeline
- Cascading phase cards with status badges (Shipped/Building/Exploring)
- Timeline line runs through all cards
- Text "What's next" as section title
- **Verification:** Timeline renders, badges display correctly

### P5.5 — Final CTA
**File:** `src/components/sections/CTASection.tsx`
- Quiet, minimal
- Single headline, two thin buttons (Primary + Secondary)
- Subtle map outline background
- **Verification:** Renders cleanly, buttons work

---

## Phase 6: Page Assembly

### P6.1 — page.tsx rewrite
**File:** `src/app/page.tsx`
- Import all 15 sections in order
- No client-side logic beyond what sections themselves need
- Each section separated by thin borders
- Remove all old section references
- **Verification:** All sections render in correct order, build passes

### P6.2 — data files cleanup
**Files:** `src/data/*.ts`
- Audit and remove unused data files
- Keep only: roles.ts, dashboards.ts, technology.ts, roadmap.ts, stats.ts, site.ts
- Update data to match new content
- **Verification:** No type errors from removed imports

---

## Phase 7: Polish & Micro-interactions

### P7.1 — Animations pass
 **Files:** `src/components/animations/*.tsx`
- Review all animation components
- Ensure StaggerReveal works properly (fix motion v12 whileInView issue)
- Add CountUp animation behavior
- Wire entry animations across all sections
- **Verification:** All entry animations play, reduced motion respected

### P7.2 — Micro-interactions pass
- Buttons: hover scale 1.02, press scale 0.98, arrow translate on hover
- Cards: hover lift 2px + border lighten
- Nav: sliding underline
- Status dots: pulse animation
- Notifications: slide-in behavior
- **Verification:** Every interactive element has at least hover state

### P7.3 — Responsive pass
- Verify all sections at 375px, 768px, 1280px
- Dashboard collapses below lg breakpoint
- No overflow or horizontal scroll
- Font sizes scale correctly (clamp)
- **Verification:** Mobile/tablet/desktop all pass visual check

### P7.4 — Build verification
- `next build` passes with no errors
- LSP diagnostics clean on all changed files
- No `as any` or `@ts-expect-error`
- **Verification:** Clean build + clean diagnostics

---

## Dependency Matrix

```
P1.1 (tokens) ─┬─> P1.2 (nav/footer)
               │
               └─> P2.x (all dashboard views) ─┬─> P3.1 (hero)
                                                │
                                                └─> P3.2 (live demo)
                                                
P3.x ─> P4.x (all narrative sections) ─> P5.x (supporting) ─> P6.1 (page.tsx) ─> P7.x (polish)
```

Parallel groups:
- **P1.2, P2.1-P2.7** can run in parallel after P1.1
- **P3.1, P4.1-P4.7, P5.1-P5.5** can run in parallel after P2.x
- **P6.1, P6.2** run after all sections exist
- **P7.1-P7.4** are final sequential polish

---

## Files to Delete

The following files from the old implementation should be removed:
- `src/components/sections/HeroSection.tsx` → replaced
- `src/components/sections/CTASection.tsx` → replaced
- `src/components/sections/WorkflowSection.tsx` → replaced
- `src/components/sections/ProblemSection.tsx` → replaced
- `src/components/sections/ProductShowcaseSection.tsx` → replaced
- `src/components/sections/SolutionsSection.tsx` → replaced
- `src/components/sections/ValuePropsSection.tsx` → replaced
- `src/components/sections/HowItWorksSection.tsx` → replaced
- `src/components/sections/LogoCloudSection.tsx` → replaced
- `src/components/sections/TestimonialsSection.tsx` → replaced
- `src/components/sections/TrustStatsSection.tsx` → replaced
- `src/components/sections/PricingSection.tsx` → replaced
- `src/components/sections/FAQSection.tsx` → replaced
- `src/components/sections/FounderStorySection.tsx` → replaced
- `src/components/sections/DashboardShowcaseSection.tsx` → replaced
- `src/components/sections/TechnologySection.tsx` → replaced
- `src/components/sections/MarketplaceSection.tsx` → replaced
- `src/components/sections/RoadmapSection.tsx` → replaced
- `src/components/dashboard/Dashboard.tsx` → replaced
- `src/components/dashboard/DriverView.tsx` → replaced
- `src/components/dashboard/MechanicView.tsx` → replaced
- `src/components/dashboard/GarageView.tsx` → replaced
- `src/components/dashboard/FleetView.tsx` → replaced
- `src/components/dashboard/Sidebar.tsx` → replaced
- `src/components/ui/BrowserFrame.tsx` → no longer needed
- `src/components/ui/PhoneMockup.tsx` → no longer needed
- `src/components/ui/GlassCard.tsx` → no longer needed
- `src/components/ui/TechFeatureCard.tsx` → no longer needed
- `src/components/ui/ProductCard.tsx` → no longer needed
- `src/components/ui/PlanCard.tsx` → no longer needed
- `src/components/ui/TestimonialCard.tsx` → no longer needed
- `src/components/ui/TabBar.tsx` → no longer needed
- `src/components/ui/Accordion.tsx` → no longer needed
- `src/components/ui/Skeleton.tsx` → no longer needed
- `src/components/svg/*` → evaluated per-file

## Verification Gate

Before marking complete:
- [x] `next build` exit code 0 — 18 static routes, clean compile
- [x] LSP diagnostics: 0 errors on all changed files
- [x] Visual check at 375px, 768px, 1280px — no overflow, layout holds
- [x] All 5 dashboard views render and switch correctly (Driver, Mechanic, Garage, Fleet, Marketplace)
- [x] All 14 (15) sections visible and in correct order — 14 homepage sections + FAQSection for sub-pages
- [x] Entry animations play — whileInView + StaggerReveal wired across sections
- [x] Micro-interactions work (hover, press, transitions) — hover lift, scale, arrow translate, pulse dots
- [x] No raw hex colors — all reference DESIGN.md tokens (SVG graphic fills exempted)
- [x] No banned patterns (emojis, Lucide icons, as any, ts-ignore in homepage)
