# ClutchD Design System

## 1. Atmosphere & Identity

ClutchD feels like opening a precision automotive instrument for the first time. Cold, exact, beautiful — then it warms as you realize everything is connected.

The signature is **the dashboard as a living canvas**. Maps pulse with service requests. Routes draw themselves. Notifications slide in with quiet urgency. The interface breathes — it demonstrates the product by being the product.

White space is structural, not empty. Typography is architectural. Blue (#2563EB) is not decoration — it's direction. Every surface is a crisp white or slate-50 sheet of paper. Borders are whispers (#E2E8F0). Shadows are barely-there.

This is a product for professionals who know what they're doing. The website treats them as equals — no hype, no hand-holding. Just capability demonstrated through craft.

---

## 2. Color

### Palette

| Role | Token | Light | Usage |
|------|-------|-------|-------|
| Background | `--bg-primary` | `#FFFFFF` | Main page background |
| Surface | `--bg-secondary` | `#F8FAFC` | Cards, panels, subtle sections |
| Surface/elevated | `--bg-elevated` | `#FFFFFF` | Modals, popovers, dashboard panels |
| Text/primary | `--text-primary` | `#0F172A` | Headlines, body |
| Text/secondary | `--text-secondary` | `#475569` | Subtle body, captions |
| Text/muted | `--text-muted` | `#94A3B8` | Placeholders, disabled |
| Border/default | `--border-default` | `#E2E8F0` | Cards, dividers, inputs |
| Border/strong | `--border-strong` | `#CBD5E1` | Active states, emphasis |
| Accent/blue | `--accent-blue` | `#2563EB` | CTAs, links, active indicators |
| Accent/hover | `--accent-hover` | `#1D4ED8` | Hover states |
| Accent/light | `--accent-light` | `#DBEAFE` | Subtle blue fills, badges |
| Success | `--status-success` | `#10B981` | Confirmations, online indicators |
| Warning | `--status-warning` | `#F59E0B` | Alerts, pending states |
| Error | `--status-error` | `#EF4444` | Errors, critical alerts |

### Rules
- The primary background is always `#FFFFFF`. Never introduce a dark mode.
- Blue is used ONLY for interactive elements and active state indicators. Never decorative.
- Status colors are reserved for dashboard UI elements only — never for marketing content.
- Every color in implementation must reference a token from this table. No raw hex values.

---

## 3. Typography

### Font Stack
- **Primary:** `"Inter", system-ui, -apple-system, sans-serif`
- **Mono:** `"JetBrains Mono", "Fira Code", monospace`

### Scale

| Level | Size | Weight | Line Height | Tracking | Usage |
|-------|------|--------|-------------|----------|-------|
| Hero | `clamp(3rem, 5vw, 5.5rem)` | 500 | 1.05 | `-0.03em` | Hero headline, major section titles |
| Display | `clamp(2rem, 3.5vw, 4rem)` | 500 | 1.1 | `-0.02em` | Section headers |
| Title | `clamp(1.25rem, 2vw, 2rem)` | 500 | 1.2 | `-0.01em` | Subsection headers, modal titles |
| Heading | `1.125rem` | 500 | 1.3 | `0` | Card titles, feature names |
| Body | `0.9375rem` | 400 | 1.6 | `0` | Default text |
| Body/sm | `0.8125rem` | 400 | 1.5 | `0` | Secondary info, captions |
| Label | `0.75rem` | 500 | 1.4 | `+0.05em` | Labels, metadata, uppercase tags |
| Overline | `0.6875rem` | 600 | 1.3 | `+0.08em` | Section category labels (uppercase) |
| Stat | `clamp(2.5rem, 4vw, 4.5rem)` | 500 | 1 | `-0.02em` | Large statistics, counters |

### Rules
- Inter is the only UI font. No serif, no display fonts.
- Body text never below `13px` (`0.8125rem`).
- Headings are always left-aligned. Never center-aligned for multi-line headings.
- Use `font-weight: 500` for most headings — never go below 400 or above 600 for display text.
- Typography is the primary design element. Margins and spacing around text do the heavy lifting.

---

## 4. Spacing & Layout

### Base Unit
All spacing derives from a base of **4px**.

| Token | Value | Usage |
|-------|-------|-------|
| `--space-1` | 4px | Icon-to-label gaps |
| `--space-2` | 8px | Inline groups, compact form fields |
| `--space-3` | 12px | Button padding, tag chips |
| `--space-4` | 16px | Card padding, input padding |
| `--space-5` | 20px | Comfortable list items |
| `--space-6` | 24px | Standard card padding, grid gaps |
| `--space-8` | 32px | Between related sections |
| `--space-10` | 40px | Section inner padding |
| `--space-12` | 48px | Major section breaks |
| `--space-16` | 64px | Page-level vertical rhythm |
| `--space-20` | 80px | Hero/emphasis spacing |
| `--space-24` | 96px | Maximum section separation |

### Grid
- **Max content width:** `1200px` (contained sections), `1440px` (full-bleed sections)
- **Columns:** 12-column grid, `24px` gutter
- **Side padding:** `24px` (desktop), `16px` (mobile)
- **Breakpoints:** sm `640px`, md `768px`, lg `1024px`, xl `1280px`

### Section Padding
- Standard sections: `py-24` (96px top/bottom)
- Hero: `pt-24 pb-32` or full viewport
- Editorial sections: `py-32` (128px)
- CTA/footer: `py-20`

### Rules
- Every spacing value maps to a token. No magic numbers.
- Sections alternate visual rhythm: contained then full-bleed, left-aligned then right-aligned.
- Asymmetry is intentional — never center-align whole sections.

---

## 5. Components

### Navigation (Fluid Island)

- **Structure:** Floating pill nav, rounded-full, detached from viewport top with mt-4 mx-auto w-max
- **Variants:** Desktop pill (always visible), Mobile hamburger (expands to fullscreen overlay)
- **Spacing:** px-6 py-2.5 for pill, gap-8 for nav links
- **States:** Default (transparent bg, hairline border), Scroll (subtle shadow + backdrop-blur), Hover (link underline slides in from left), Active (blue indicator)
- **Accessibility:** Full keyboard nav, aria-current="page", focus-visible outlines
- **Motion:** Staggered mask reveal on mobile menu open (translate-y-8 opacity-0 to translate-y-0 opacity-100 with stagger 100ms), hamburger morphs to X

### Button

- **Structure:** button element with optional trailing icon wrapper
- **Variants:** Primary (blue fill #2563EB, white text), Secondary (white bg, slate-900 text, hairline border), Ghost (no bg, text only), Icon-only (circular)
- **Spacing:** px-5 py-2.5 (default), px-6 py-3 (large)
- **Radius:** rounded-xl (10px)
- **States:** Default, Hover (scale 1.02 + shadow deepen), Active (scale 0.98), Focus (ring-2 ring-blue-500), Disabled (opacity 40%)
- **Accessibility:** Focus ring always visible, minimum 44px tap target
- **Motion:** 150ms cubic-bezier(0.16, 1, 0.3, 1), arrow icon translates right on hover

### Card

- **Structure:** Outer shell (subtle bg, hairline border, p-1, rounded-2xl) + Inner core (white bg, inner highlight shadow, rounded-xl)
- **Variants:** Default (border-only depth), Elevated (shadow-sm on hover), Dashboard (surface bg, tighter padding)
- **Spacing:** p-6 inner padding, gap-4 between elements
- **States:** Default, Hover (lift 2px + border lighten to blue-200), Active (subtle press)
- **Accessibility:** Whole card clickable when linked, aria-label
- **Motion:** Hover lift 200ms cubic-bezier(0.16, 1, 0.3, 1)

### Ecosystem Radial (Instrument)

The ecosystem module map reads as a **precision instrument**, not a diagram:
- **Hub (gauge face):** crisp white face on slate-50 canvas, hairline bezel ring, inner scale ring, 12 hairline tick marks (major every 60°, aligned to modules), "ClutchD" wordmark + mono sub-caption, live LED status dot. Subtle radial white→slate-50 face gradient for instrument depth — the one focal object, so it carries dimension.
- **Orbit:** two hairline concentric rings (module radius + inner scale) at slate-300/200, low opacity — structure, not decoration.
- **Nodes (dials):** flat white circles, hairline `border-slate-200`, stroke icon + label. Active: `border-blue-500`, icon/label blue-600, 1–2px lift. Non-active dim to opacity-40 when another is selected.
- **Connectors (routes):** 1px hairline slate-300 from hub edge to node edge. Active route strokes blue-500 and carries a **data pulse** (small blue dot traveling node→hub).
- **Detail readout:** single stable Double-Bezel panel below the radial, `role="status"` `aria-live="polite"`, with mono `MODULE 0N` index + icon chip + title + open link + description + highlight pills. Crossfades via AnimatePresence.

### Dashboard Panel

- **Structure:** Full-height container with surface bg, internal chrome (title bar with view name + status dot + action icons)
- **Variants:** Driver (map focus), Mechanic (list focus), Garage (split panel), Fleet (data grid), Marketplace (card grid)
- **Spacing:** p-4 internal, gap-3 between elements
- **Radius:** rounded-2xl outer, rounded-xl inner panels
- **Depth:** Border-only (no shadow) with bg-white on slate-50 canvas
- **Motion:** View transitions crossfade at 400ms cubic-bezier(0.16, 1, 0.3, 1), map markers pulse, notifications slide from top

### Section Heading

- **Structure:** Eyebrow tag (optional) to Title to Body text (optional)
- **Eyebrow:** text-[0.6875rem] uppercase tracking-[0.15em] font-medium text-blue-600
- **Title:** Size from typography scale (Display or Hero)
- **Body:** text-slate-500 max-w-2xl
- **Variants:** Left-aligned (default), Editorial (large title with no eyebrow)

> **Recorded deviation (A7, compliance pass 2026-08-01):** the blue-600 eyebrow color is
> prescribed by this very spec, so the widespread `text-blue-600` eyebrows across marketing
> sections (HeroSection, SecurityTrustSection, AIFeaturesSection, FleetExperienceSection,
> DriverExperienceSection, GarageExperienceSection, CompanySection) are spec-compliant by
> construction. This is a spec-internal tension, not a violation — deliberately NOT changed.

### Stat Counter
- **Number:** clamp(2.5rem, 4vw, 4.5rem), font-medium, text-slate-900
- **Label:** text-sm, text-slate-500
- **Motion:** Count-up on scroll entry, 800ms, comma formatting

### Badge/Tag
- Inline pill, px-2.5 py-0.5, rounded-full
- Variants: Blue, Green, Amber, Slate
- Typography: text-[0.6875rem] font-medium tracking-wide

---

## 6. Motion & Interaction

### Timing

| Type | Duration | Easing | Usage |
|------|----------|--------|-------|
| Micro | 100-150ms | `cubic-bezier(0.16, 1, 0.3, 1)` | Button press, toggle, icon hover |
| Standard | 200-300ms | `cubic-bezier(0.16, 1, 0.3, 1)` | Panel open, tab switch, card hover |
| Emphasis | 400-600ms | `cubic-bezier(0.16, 1, 0.3, 1)` | Page transition, hero entry, section reveal |
| Scroll-driven | tied to scroll | `linear` | Parallax, dashboard morphing, progress bars |
| Count-up | 800-1200ms | `cubic-bezier(0.16, 1, 0.3, 1)` | Stat counters |

### Easing
- **Primary:** `cubic-bezier(0.16, 1, 0.3, 1)` — the only easing for interactive motion
- Never use `linear` or `ease-in-out` for interactive motion

### Scroll-driven dashboard morphing
Hero dashboard starts in ambient auto-demo state. IntersectionObserver triggers view switches at 30% threshold. Crossfade at 400ms with no layout shift.

### Entry animations
- Default entrance: translateY(24px) + opacity 0 to translateY(0) + opacity 1 over 600ms
- Staggered: delay = index * 80ms
- Dashboard views: crossfade only
- Stat counters: fade in, then count up

### Micro-interaction catalog
| Element | Behavior |
|---------|----------|
| Nav links | Underline slides in from left |
| Buttons | Scale 1.02 hover, 0.98 press |
| Cards | Lift 2px + border lighten |
| Status dots | Pulse animation |
| Counters | Tick up with comma formatting |
| Notifications | Slide from top, auto-dismiss |
| Map markers | Pulse ring |
| Progress bars | Animate width on entry |
| CTA arrows | Translate 4px right on hover |
| Route draw (ecosystem) | Connectors stroke-dashoffset from 0→1 on scroll entry, staggered 80ms |
| Data pulse (ecosystem) | Small blue dot travels node→hub along the active route, 700ms, repeat with delay; only on the hovered route |
| Hub LED (ecosystem) | Status dot pulses blue while a module is inspected, then settles steady |

### Rules
- Only animate `transform` and `opacity`. Never layout properties.
- `will-change: transform` only on actively animating elements.
- Respect `prefers-reduced-motion`.

---

## 7. Depth & Surface

### Strategy: **Mixed — Borders + Subtle Shadows**

Borders define structure. Shadows indicate interactivity.

### Surface hierarchy
| Level | Treatment | Usage |
|-------|-----------|-------|
| Canvas | bg-white | Page background |
| Surface | bg-slate-50 | Section backgrounds, dashboard canvas |
| Card | bg-white + border-slate-200 + rounded-2xl | Cards, panels |
| Card hover | Above + shadow-sm + border-blue-200 | Interactive cards |
| Elevated | bg-white + shadow-elevated + rounded-2xl | Modals, dropdowns |
| Dashboard | bg-white + border-slate-200 + rounded-2xl | Dashboard panels (no shadow) |

### Shadows
| Level | Value | Usage |
|-------|-------|-------|
| Subtle | `0 1px 2px rgba(0,0,0,0.04)` | Default card state |
| Hover | `0 4px 12px rgba(0,0,0,0.06)` | Interactive card hover |
| Elevated | `0 8px 24px rgba(0,0,0,0.08)` | Floating elements |
| Glow | `0 0 20px rgba(37,99,235,0.1)` | Blue accent glow |

### Double-Bezel (Premium cards)
For showcase cards: Outer shell p-1 with bg-slate-100/50 + border-slate-200 + rounded-2xl, inner core bg-white + rounded-xl + shadow-[inset_0_1px_1px_rgba(255,255,255,0.15)].

### Rules
- Never use shadow-md or above on cards on white backgrounds.
- Dashboard panels are border-only. No shadows on operational UI.
- Blue glow is reserved for active/interactive states.
