# Autridge B. Morris — Dual-Track Portfolio

A production-quality Vite + React 18 + TypeScript (strict) personal portfolio built for **a graphic designer who engineers, and a backend engineer who designs**.

## Quick Start

```bash
npm install
npm run dev
```

### Production Build (One Command)

```bash
npm run build
```

Preview the production bundle locally:

```bash
npm run preview
```

Deploy directly as a static site to **Vercel** (`vercel.json` included) or **Netlify** (`public/_redirects` included).

---

## Architecture & Design Decisions

1. **Glassmorphism as Decorative Skin (Not Apple Liquid Glass):**
   - Every surface uses semi-transparent tinted glass (`rgba(255,255,255,0.08–0.12)` in dark mode; `rgba(255,255,255,0.42–0.55)` in light mode), `1px` edge borders, soft wide elevation shadows, and `backdrop-filter: blur(16px) saturate(...)` with `-webkit-backdrop-filter`.
   - Text regions over vivid mesh/artwork backdrops include mandatory contrast scrims to preserve WCAG AA contrast across all backdrop positions.
   - Full progressive fallbacks: `@supports not (backdrop-filter: blur(1px))`, `@media (prefers-reduced-transparency: reduce)`, and `@media (prefers-contrast: more)`.
   - Safari cross-browser safety: SVG filters use static unique IDs on small bounded layers, never applied to `<video>`, and mobile viewports reduce blur radius (`10px`) to prevent GPU overdraw.

2. **MetalFX (`metal-fx` v2) Integration & Light-Mode Emulation:**
   - All MetalFX usage routes through `src/components/MetalSurface.tsx` (`MetalFx`, `MetalText`, `MetalBadge`), gated by `isMetalFxSupported()`. If WebGL2 is unavailable, the wrapped child renders cleanly with its glass skin intact.
   - `theme` is bound directly to the React `ThemeContext` (`dark` | `light`), never solely to OS preference.
   - **Dark mode (default):** Full WebGL2 liquid-metal ring with glow enabled and dark-mode proximity reflection onto neighboring cards/elements via refs. *(Note: After running `npm install`, check `node_modules/metal-fx` types if your installed minor version names the neighbor reflection prop differently; `MetalSurface.tsx` isolates that binding in one clearly commented block.)*
   - **Light mode emulation:** Because `metal-fx` v2 does not render WebGL reflections in light mode, `MetalSurface.tsx` passes `theme="light"` to the liquid-metal ring and emulates glow + neighbor reflection in pure CSS:
     - A calibrated multi-layer `box-shadow` halo (`--metal-light-halo`) around the active control or timeline dot.
     - A subtle radial specular sheen (`--specular-x`, `--specular-y`) painted onto the neighboring glass card (`[data-metal-neighbor="true"]`) when hovered, focused, or active, verified for WCAG AA contrast.
   - Under `prefers-reduced-motion: reduce`, `MetalFx` receives `paused` and `disableGlow`, retaining a clean static metallic silhouette.

3. **Key Interactions:**
   - **Breadcrumbs Navigation (`src/components/BreadcrumbsBar.tsx`):** `<nav aria-label="Breadcrumb"><ol>...</ol></nav>` inside an inset glass top bar. Collapses middle ancestors on narrow viewports with an accessible `"Show path"` (`aria-expanded`) toggle. Slides out on scroll down and returns on any scroll up, never hiding while holding keyboard focus (`:focus-within`).
   - **Vertical Timeline (`src/components/ExperienceTimeline.tsx`):** Built on `@mui/lab` `Timeline` family rendered semantically as `<ol>` / `<li>`, `<time dateTime="YYYY-MM">`, connector stopping at the final dot, every dot wrapped in `MetalFx variant="circle"`, in-progress pulsing spinner with visually hidden `"In progress"` label, and scroll parallax via `motion/react`.
   - **Stacking Cards (`src/components/StackCardDeck.tsx`):** `position: sticky` with staggered `top` offsets, subtle top-origin scaling via CSS `animation-timeline: view()` + `IntersectionObserver` fallback, and opaque tinted base plates underneath the glass skin so underlying cards never bleed through. Automatically converts to a standard vertical list below `640px`.
   - **Scroll Reveal (`src/components/Reveal.tsx`):** Content is visible by default (progressive enhancement). Hidden initial transform is enabled only once JS or CSS `animation-timeline` support is confirmed, backed by a 1.2s fail-safe timer.
   - **Parallax (`src/components/ParallaxLayer.tsx`):** Pure `transform`/`opacity` depth layers using CSS `animation-timeline: scroll()` (declared *after* `animation`) and `motion/react` `useScroll`/`useTransform`. Never uses `background-attachment: fixed`. Disabled under `prefers-reduced-motion`.

4. **Inline Brand & Tech SVGs (`src/components/TechLogo.tsx`):**
   - Clean, optimized inline SVGs modeled on `thesvg.org` assets for NestJS, Node.js, Express, Java, JavaScript, TypeScript, React, PostgreSQL, Docker, Figma, Illustrator, and Photoshop. Each logo carries an accessible name (`role="img"` + `aria-label`) and falls back gracefully to a neutral monospaced badge if an unknown key is provided. Review each trademark owner's brand guidelines before commercial redistribution.

---

## Token Reference (`src/styles/tokens.css`)

| Category | Key Tokens |
| --- | --- |
| Typography | `--font-display`, `--font-sans`, `--font-mono`, `--text-hero`, `--text-h1`, `--text-h2` |
| Glass Surfaces | `--glass-bg`, `--glass-bg-strong`, `--glass-border`, `--glass-blur`, `--glass-shadow`, `--card-opaque-base` |
| Contrast Scrims | `--scrim-bottom`, `--scrim-panel`, `--ink-primary`, `--ink-secondary`, `--ink-muted` |
| Backdrop Mesh | `--backdrop-a`, `--backdrop-b`, `--backdrop-c`, `--backdrop-base` |
| Layout & Motion | `--nav-h`, `--grid-max`, `--frame-radius`, `--ease-out-expo` |

---



