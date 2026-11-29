# STYLE-NOTES.md — Voice & Visual DNA Extraction Sheet

> **Status: Behance Fetch Blocked (Honest Fallback Active)**
> Automated access to `https://www.behance.net/autridgemorris` and `https://www.behance.net/gallery/259077491/ND1-PROJECT` was unavailable/blocked in this build environment. Per project rules, **zero** Behance copy, project facts, colors, or imagery were invented. Below is (A) what was directly observed from your brief and reference layouts, and (B) the exact extraction sheet to complete once you drop your exports into `/content/behance/`.

---

## 1. Voice & Copywriting Rules (Observed from Brief)

- **Core Positioning:** "A graphic designer who engineers, and a backend engineer who designs."
- **Tone:** Confident, concise, human, direct. Zero corporate filler (banned words: *passionate*, *synergy*, *leveraging*, *cutting-edge*, *rockstar*).
- **Sentence Rhythm:** Short declarative lead sentences paired with concrete technical or visual specifics.
- **Person:** First person (`I`) throughout portfolio copy; switch to `[VERIFY FROM BEHANCE]` if ND1 uses `we`.
- **Structure Pattern:**
  - **Graphics Track:** One-line hook → Brief → Concept → Process → Deliverables (crisp imagery inside glass frames) → Outcome & Credits.
  - **Programming Track:** One-line hook → Problem → Architecture (module graph + code/endpoint table) → Decisions → Outcome & Links.

### Behance Voice Audit *(Fill in after exporting `/content/behance/`)*
- [ ] **Observed sentence length (ND1):** `[PENDING BEHANCE TEXT]`
- [ ] **Observed opening/closing style:** `[PENDING BEHANCE TEXT]`
- [ ] **Recurring vocabulary / tags:** `[PENDING BEHANCE TEXT]`
- [ ] **Process vs. outcome ratio:** `[PENDING BEHANCE TEXT]`

---

## 2. Structure of the ND1 Case Study

Currently implemented as a reusable, section-ordered Graphics template in `src/pages/ProjectDetailPage.tsx`:

1. **Header & Metadata Strip:** Index `(01)`, codename (`ND1 PROJECT`), year, discipline tags, Behance external link.
2. **Hero Glass Frame:** Full-width crisp artwork inside a 1px glass frame over a blurred, color-graded backdrop crop of the same project.
3. **Brief & Concept Split:** Left-gutter labels (`01 / Brief`, `02 / Concept`) with compact scannable copy on the 12-column grid.
4. **Visual System Strip:** Sampled color swatches (`PaletteStrip`) + typography specimen block (`TypeSpecimen`).
5. **Process & Deliverables Gallery:** Crisp unblurred logos, posters, and identity sheets inside individual glassmorphism frames.
6. **Outcome & Credits:** Concise wrap-up + verbatim client/collaborator attribution (`[CONFIRM RIGHTS]` flagged until verified).

---

## 3. Visual DNA (Reference Layout + Tokenized Palette Ready for ND1 Sampling)

### Directly Observed from Reference Screenshots
- **Editorial Headlines:** Oversized, tight-tracked grotesk display headings (`letter-spacing: -0.04em`), always ending in a period (e.g., `Disciplines.`, `Projects.`, `Experience.`), paired with a muted superscript count like `(4)` or `(6)`.
- **Grid & Gutter Markers:** Strict 12-column desktop rhythm inside a rounded outer frame; left-gutter mono indices `(01)`, `(02)`, `(03)` and eyebrow labels prefixed with a dot/plus mark.
- **Graphic-Design Registration Motifs:** Hairline `+` crosshair registration marks aligned to grid intersections, subtle baseline ruler ticks, hairline horizontal dividers, and cropped oversized background glyphs.
- **Interactive Modules:** Numbered expandable discipline rows with stacked thumbnail preview + category pills; uniform grid cells for tech/brand logos; floating "Now / Available" glass card in the hero bottom-right.

### Tokenized Color & Glass Palette *(Update hexes after sampling ND1 exports)*
Currently seeded with a **neutral architectural-editorial palette** (obsidian slate, electric cobalt-indigo, cool silver-steel, and warm muted brass accent) paired with the **`chromatic`** MetalFX preset. Swap these 4 CSS variables in `src/styles/tokens.css` once you sample ND1's dominant colors:

| Token | Current Seed (Dark) | Current Seed (Light) | Replace With (Sampled from ND1) |
| --- | --- | --- | --- |
| `--backdrop-a` | `#1c2d4f` (Deep Cobalt) | `#c8d7f0` (Mist Blue) | `[SAMPLE DOMINANT HEX 1]` |
| `--backdrop-b` | `#3d264d` (Muted Plum) | `#e0d3ec` (Pale Lilac) | `[SAMPLE DOMINANT HEX 2]` |
| `--backdrop-c` | `#163a3e` (Deep Teal) | `#c9e4e2` (Cool Seafoam) | `[SAMPLE DOMINANT HEX 3]` |
| `--accent-primary` | `#7aa7ff` (Signal Cobalt) | `#2352b8` (Ink Cobalt) | `[SAMPLE ACCENT HEX]` |

- **MetalFX Preset Selection:** `chromatic` (default) — matches multi-hue glass reflections cleanly. Switch `SITE_CONFIG.metalPreset` in `src/data/content.ts` to `'silver'` (if ND1 is monochrome/editorial) or `'gold'` (if ND1 is warm/brass-toned).
- **Typography:**
  - Display: `Plus Jakarta Sans` (700/800, tight tracking `-0.04em`) — closest open-licensed match to the geometric grotesk in the references. Swap `--font-display` if ND1 uses a specific display face.
  - Body: `Inter` (400/500/600).
  - Technical / Indices / Code: `JetBrains Mono` (400/500).
- **Imagery Treatment:** Crisp, unblurred images inside 1px glass frames (`backdrop-filter: blur(16px)` applies *only* to the frame surround and behind-panel backdrop, never to the artwork itself). Subtle SVG fractal grain overlay at 3% opacity adds print-poster tactility.

---

## 4. Naming & Metadata Patterns *(Fill in after Behance export)*
- **Project codenames:** `ND1 PROJECT` (uppercase alphanumeric codename pattern observed in URL slug).
- **Numbering:** Two-digit zero-padded indices `(01)` through `(06)`.
- **Tags:** Track (`Graphics` | `Programming`) + discipline pills (`Brand Identity`, `Visual Systems`, `NestJS`, `Java`, `REST API`).
