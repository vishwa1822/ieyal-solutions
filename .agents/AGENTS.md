# iEYAL DESIGN CONSTITUTION v1.0
**THE SUPREME LAW OF THE iEYAL SOLUTIONS PRODUCT EXPERIENCE**

> **STATUS: ENFORCEABLE BY LAW**  
> Every AI agent (Claude, Antigravity, Cursor, ChatGPT, Copilot) and human engineer working on this codebase MUST obey this document without interpretation, guessing, or inconsistency. Any commit or code suggestion that violates this Constitution is null and void.

---

## PART 1: BRAND DNA

### 1.1 Core Identity
iEYAL Solutions is a **founder-led, precision engineering firm** building fault-tolerant, event-driven automation infrastructure and enterprise SaaS suites. We are NOT a generic agency or a lightweight tool wrapper.

### 1.2 Emotional Pillars
Every page and section must project four non-negotiable qualities:
1. **Precision & Engineering Rigor:** Every pixel, border, shadow, and typographic alignment must feel calculated and deliberate.
2. **Enterprise Scale & Reliability:** Visuals must convey 99.99% uptime, Meta Tier-1 verification, and zero bureaucracy.
3. **Architectural Luxury:** Deep, curated color palettes, glassmorphism, studio lighting, and smooth micro-animations that wow at first glance.
4. **Human Transparency:** Real founder avatars, verifiable Tamil Nadu (Thiruvarur) origin roots, and zero fluff copywriting.

### 1.3 The 3-Act Narrative Architecture
Every major page must follow a structured cognitive journey:
- **Act I: ESTABLISH (Trust & Promise):** Immediately answer what we build and prove institutional credibility.
- **Act II: DEMONSTRATE (Depth & Proof):** Show working bespoke UI mockups, architectural pipelines, and technical telemetry.
- **Act III: VALIDATE (Conviction & Action):** Present testimonials, leadership transparency, and resolve with a monumental conversion CTA.

---

## PART 2: DESIGN LANGUAGE & THE CANONICAL GRADIENT

### 2.1 The Single Canonical Brand Gradient
To eliminate visual fragmentation across pages, all flagship visual elements (Hero cards, CTA monuments, premium feature highlights, and active borders) MUST use the **Canonical Brand Gradient**:
```css
/* Canonical Background / Surface Gradient */
background: linear-gradient(to bottom right, #8C1D40, #7562E0, #141B34);
/* Tailwind equivalent: bg-gradient-to-br from-[#8C1D40] via-[#7562E0] to-[#141B34] */
```

### 2.2 Canonical Text & Accent Gradients
When applying gradient text to headlines or key numbers:
```css
/* On Light Surfaces */
background: linear-gradient(to right, #8C1D40, #7562E0, #C48B5A);
/* Tailwind: bg-gradient-to-r from-[#8C1D40] via-[#7562E0] to-[#C48B5A] bg-clip-text text-transparent */

/* On Dark / Gradient Surfaces */
background: linear-gradient(to right, #FFFFFF, #FEF08A, #FECDD3);
/* Tailwind: bg-gradient-to-r from-white via-amber-200 to-rose-200 bg-clip-text text-transparent */
```

### 2.3 Color Palette Tokens
- **Surface Primary (Light):** `#FEFCFA` (Warm Studio Cream)
- **Surface Secondary (Light Card):** `#FCFBF8` (White/Cream elevated)
- **Surface Dark Anchor:** `#141B34` (Deep Space Navy)
- **Primary Brand Accent:** `#8C1D40` (Burgundy/Crimson)
- **Secondary Brand Accent:** `#7562E0` (Royal Purple)
- **Support Gold Accent:** `#C48B5A` / `#E7C58A` (Warm Gold/Amber)
- **Ink Primary:** `#172033` (Deep Slate)
- **Ink Secondary:** `#596273` (Muted Slate)

### 2.4 Temperature Rhythm (The "Two Dark Anchors" Rule)
No page may be uniformly light or uniformly dark. 
- Pages must alternate between **Warm Light (`#FEFCFA`)**, **Dark Navy (`#141B34`)**, and **Canonical Gradient** surfaces.
- Long pages must feature exactly **two dark architectural anchor sections** to ground the scrolling rhythm.

---

## PART 3: COMPONENT LIBRARY

### 3.1 Locked Production Benchmarks (NEVER TOUCH)
The following components are locked design benchmarks. Their layout, spacing, typography, colors, buttons, and animations must never be modified:
1. `Hero.tsx`
2. `TrustIndicators.tsx`
3. `MainLayout.tsx` (Navbar & Footer)

### 3.2 UI Primitives
All new layouts must build exclusively upon `src/components/ui/`:
- `<Section>` and `<Container>` for spatial wrapping.
- `<SectionTitle>` for consistent typographic headers with eyebrows.
- `<Button variant="primary|secondary|outline">` with `rounded-full` pill geometry and magnetic arrow interactions.
- `<Badge variant="default|accent|outline">` for step numbers and status tags.

### 3.3 The Telemetry Aesthetic
Technical sections must incorporate monospace engineering labels to project infrastructure authority:
- Font: `font-mono text-[11px] tracking-wider uppercase`
- Format: `SNAKE_CASE` strings (e.g., `SYS_STATUS // ALL_SYSTEMS_NOMINAL`, `META_API_V2 // DIRECT_PIPE`, `SLA_VERIFIED`).
- Status indicators: Pulsing emerald or gold dots (`animate-pulse bg-emerald-400`).

---

## PART 4: MOTION LANGUAGE

### 4.1 Animation Engine
All scroll-triggered reveals must use `<AnimatedSection>` from `src/components/motion/AnimatedSection.tsx` powered by Framer Motion.

### 4.2 Standard Timing & Curves
- **Easing:** Premium cubic bezier `[0.22, 1, 0.36, 1]` (fast initial reveal, luxurious deceleration).
- **Duration:** `0.6s` to `0.8s`.
- **Vertical Shift:** `translateY(24px)` to `translateY(0)`.
- **Stagger:** When presenting grids or lists, increment child delays by `0.08s` or `0.1s` (`delay={index * 0.1}`).

### 4.3 State Transitions
- Tab switching and dynamic content panels MUST use `<AnimatePresence mode="wait">` with smooth opacity and translateY transitions. No abrupt DOM swapping.

---

## PART 5: GRAPHIC LANGUAGE

### 5.1 Bespoke UI Mockups Over Placeholders
- **NEVER** use text strings like `[Graphic Placeholder]` or generic icons as section centerpieces.
- Every product or service MUST be paired with a handcrafted, interactive or high-fidelity UI visual (e.g., WhatsApp chat simulators, POS receipt cards, SLA Kanban columns, or telemetry monitoring terminal panels).
- Use existing visual assets: `<TechDashboard>`, `<ProductEcosystemShowcase>`, and `<EcosystemHub>`.

### 5.2 Studio Lighting & Textures
- Every section background must include subtle depth layers:
  1. Subtle grid mesh (`bg-grid-pattern bg-grid opacity-30` or dotted grid).
  2. Radial ambient glow orbs (`bg-radial-glow` or custom blurred radial gradients in burgundy/purple).
  3. Embossed or watermarked symbols (e.g., giant 360px Lucide icons at `opacity-5` in background corners).

---

## PART 6: LAYOUT LANGUAGE

### 6.1 The Anti-Template Law (No Repeated Layouts)
- **NEVER** place two adjacent sections with identical grid structures.
- If Section A is a 7/5 left-right split, Section B must be a 5/7 right-left split, an asymmetric Bento grid (8/4, 6/6), a horizontal full-width pipeline, or a 3-column masonry deck.
- Every scroll must feel like entering a new architectural room.

### 6.2 Bento Grid proportions
When displaying multi-card feature sets, prioritize the flagship item:
- Use asymmetric column spans in 12-column grids: `col-span-12 lg:col-span-8` for the hero card, paired with `col-span-12 lg:col-span-4` for secondary cards.

---

## PART 7: INTERACTION LANGUAGE

### 7.1 Tactile Feedback
- Every clickable card or interactive node must respond to hover:
  - Border transition: `hover:border-accent/40` or `hover:border-white/40`.
  - Elevation shift: `transition-all duration-300 hover:-translate-y-1 hover:shadow-elevated`.
- Active / Selected states must feature glowing rings (`ring-2 ring-accent shadow-lg shadow-accent/20`).

### 7.2 Interactive Simulators
- Where possible, allow the user to trigger live state changes (e.g., clicking industry tabs to swap UI mockups, typing in a chat input to trigger auto-replies, or selecting pipeline nodes to view telemetry details).

---

## PART 8: ACCESSIBILITY

### 8.1 Mandatory Standards
- **Contrast:** All text must meet WCAG AA contrast ratios against its background. Muted text on dark backgrounds must be at least `text-white/70` or `text-slate-400`.
- **Keyboard Navigation:** All interactive elements (tabs, buttons, form inputs) must be focusable with clear focus rings (`focus-visible:ring-2 focus-visible:ring-accent`).
- **Semantic HTML:** Use proper `<section>`, `<header>`, `<nav>`, `<main>`, `<article>`, and heading hierarchies (`<h1>` -> `<h2>` -> `<h3>`).
- **Motion Accessibility:** Respect `prefers-reduced-motion: reduce` (already configured in `index.css`).

---

## PART 9: PERFORMANCE

### 9.1 Bundle & Rendering Efficiency
- All page components must remain dynamically imported via `React.lazy()` in `App.tsx`.
- Avoid heavy CSS box-shadows on continuously animating elements; use hardware-accelerated `opacity` and `transform` properties.
- Ensure zero Cumulative Layout Shift (CLS) by giving images, mockups, and cards defined min-heights or aspect ratios.

---

## PART 10: THINGS NEVER ALLOWED (THE BLACKLIST)

1. **NO Bare HTML Skeletons:** Never ship unstyled `<section>` or `<p>` tags without Tailwind design system tokens.
2. **NO AI Template Patterns:** Never output generic "3 equal cards in a row with blue icons" layouts.
3. **NO Placeholders:** Never use text like `[Illustration Placeholder]` or `[Coming Soon]`.
4. **NO Modifying Locked Components:** Never edit `Hero.tsx`, `TrustIndicators.tsx`, or Navbar/Footer styling.
5. **NO Random Gradients:** Never invent new gradient color combos. Only use the **Canonical Brand Gradient** (`from-[#8C1D40] via-[#7562E0] to-[#141B34]`) or specified text gradients.
6. **NO Lorem Ipsum:** All copy must be production-ready, authoritative enterprise SaaS English tailored to Indian and global commerce.
7. **NO Unanimated Reveals:** Never render a major page section without `<AnimatedSection>` wrapper.
8. **NO Inline Ad-Hoc Styling:** Always use Tailwind utility classes or defined design tokens from `tailwind.config.js`.
9. **NO Broken Links / Dead End CTAs:** Every button must route to a valid canonical path (`/book-demo`, `/solutions`, `/products`, `/company`, `/resources`, `/pricing`).
10. **NO Bureaucratic Language:** Avoid corporate jargon; use engineering and outcome-focused terminology.

---
*By order of iEYAL Solutions Design Leadership.*
