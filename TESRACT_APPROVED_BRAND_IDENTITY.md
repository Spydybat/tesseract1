# TESRACT — APPROVED BRAND IDENTITY

**Document:** `TESRACT_APPROVED_BRAND_IDENTITY.md`
**Status:** Current approved source of truth (supersedes `TESSARACT_COMPLETE_BRAND_IDENTITY.md` for brand decisions)
**Created:** 2026-12-12
**Method:** Read-only inspection of the existing repository + live localhost preview at `http://localhost:3000`
**Baseline commit:** `d5b7752` on branch `arena/b78b5e21-tesseract1`
**Website state at time of writing:** unmodified, unchanged, live (HTTP 200, 297,431 bytes)

> This document describes **the website as it actually exists and renders today**. It is not a redesign brief. Every value marked *verified* was measured from the real browser output or read from real source files. Every value that could not be confirmed is marked **BLOCKED** or **PENDING** rather than invented.

---

## 0. STATUS SUMMARY — READ FIRST

| Area | Status | Note |
|---|---|---|
| Brand spelling `TESRACT` | ✅ **VERIFIED** | 16 occurrences desktop/tablet, 15 mobile; zero `TESSARACT` in rendered UI |
| Three brand blues | ✅ **VERIFIED** | `#00A3FF`, `#0055AA`, `#003E80` present in design tokens |
| Logo artwork | ✅ **VERIFIED** | Two 1:1 PNGs, hashes recorded, unmodified |
| Logo placement & radii | ✅ **VERIFIED** | Measured in browser at 3 viewports |
| Light theme surfaces | ✅ **VERIFIED** | `#F6F6F7` canvas, `#FFFFFF` surfaces |
| Typography hierarchy | ✅ **VERIFIED** (as rendered) | H1 68/58/39.8px, H2 48/32px, body 16px |
| **Mona Sans (primary font)** | 🔴 **BLOCKED** | No font file exists anywhere in repo, disk, or system. Not loaded. |
| **Asen Pro (secondary font)** | 🔴 **BLOCKED** | Commercial font; no licensed file exists. Not loaded. |
| Current working font | ⚠️ `Geist` | Must remain until licensed files are supplied |
| Favicon | 🔴 **MISSING** | `/favicon.ico` → HTTP 404; zero `link[rel=icon]` in DOM |

**Bottom line:** the colour, logo, spelling, layout and typography-hierarchy requirements are satisfied by the existing site. The **two approved fonts are unavailable**, so the site currently renders in **Geist** — the designated fallback until real files arrive. This is a recorded blocker, not a silent substitution.

---

## 1. OFFICIAL BRAND DECISIONS (owner-confirmed)

| # | Decision | Value |
|---|---|---|
| 1 | Brand spelling | **`TESRACT`** — always uppercase, always 7 letters |
| 2 | Primary font | **Mona Sans** — 🔴 BLOCKED (no file) |
| 3 | Secondary font | **Asen Pro** — 🔴 BLOCKED (no file) |
| 4 | Primary accent | **`#00A3FF`** |
| 5 | Secondary blue | **`#0055AA`** |
| 6 | Navy blue | **`#003E80`** |
| 7 | Logo artwork | **Preserve the original, without modification** |
| 8 | Prohibited colours | **No orange, coral, pink, peach, magenta or gold** brand colours |

---

## 2. BRAND NAME

| Property | Value | Evidence |
|---|---|---|
| Rendered spelling | **`TESRACT`** | `document.body.innerText` count → 16 (desktop/tablet), 15 (mobile) |
| Occurrences of `TESSARACT` in rendered UI | **0** | regex count across full rendered text |
| Occurrences of `Tesract` in rendered UI | **0** | regex count |
| Page title | `TESRACT \| Clipping Campaign Platform` | `<title>` |
| Metadata description | "Launch clipping, music and UGC campaigns. Track every post. Only pay for verified views. All in one place." | `src/app/layout.tsx` |
| Copyright | `© 2026 TESRACT. All rights reserved.` | `Footer.tsx` |
| Casing rule | ALL CAPS in all display contexts | source convention |

**Important distinction:** the *repository* is named `tesseract1` and the root folder is `tesseract-main`, and older docs within it say `TESSARACT`. Those are **filenames and historical project labels**, not brand marks. The rendered brand is **TESRACT**.

---

## 3. LOGO

### 3.1 Original assets (hashes verified)

| Asset | Path | Dimensions | Ratio | Format | Bytes | SHA-256 |
|---|---|---|---|---|---|---|
| **Full-bleed logo** | `tesseract-main/PHASE-01/public/landing/tesract-logo.png` | **635 × 635** | 1:1 | PNG RGBA 8-bit | 398,243 | `9a39dca6dbbd5b94b8877f640a523863508add1213cdf8f53aff30bc43b14d85` |
| **Icon (pre-rounded)** | `tesseract-main/PHASE-01/public/landing/tesract-icon-square.png` | **2048 × 2048** | 1:1 | PNG RGBA 8-bit | 2,792,105 | `3fb9d227be5d1febdfbfa987714fc365f9c25b8a1f0dc3aaa3cf8061b1a5f1db` |
| Wordmark SVG (**unused**) | `tesseract-main/PHASE-01/public/landing/tesract-wordmark.svg` | 700 × 231 viewBox | 3.03:1 | SVG `<text>` | 325 | `18d60b96aca6b4b308ddc938507af73169b9e9a2b36f0dd14df63a4eea7b4b66` |

Served at `/landing/tesract-logo.png`, `/landing/tesract-icon-square.png`, `/landing/tesract-wordmark.svg`.

`tesract-icon-square.png` is the 635² artwork upscaled to 2048² (Lanczos) with a **20% corner radius baked in**. `tesract-logo.png` retains square corners so CSS can supply the radius. `tesract-wordmark.svg` is **not referenced by any component** — the real wordmark is live HTML text.

### 3.2 Measured logo placement (browser-verified)

| Location | Asset | Natural | Rendered CSS | Radius |
|---|---|---|---|---|
| Nav bar (desktop + tablet + mobile) | `tesract-icon-square.png` | 2048×2048 | **38 × 38** | **8px** |
| Hero hub — desktop | `tesract-logo.png` | 635×635 | **92 × 92** | **18px** |
| Hero hub — mobile | `tesract-logo.png` | 635×635 | **58 × 58** | **13px** |
| Footer | `tesract-icon-square.png` | 2048×2048 | **64 × 64** (`md:` 80×80) | **16px** (20px at md) |

### 3.3 Wordmark lockup

```
icon 38×38 (radius 8px)  +  gap 10px  +  "TESRACT" 20px / weight 800 / tracking -0.035em / #0E0E11
```

Defined in `src/components/landing/TesractLogo.tsx` (`TesractWordmark`).

### 3.4 Logo rules — binding

1. **Never** redraw, re-trace, recolour, regenerate, distort or substitute the artwork.
2. Always **1:1** aspect ratio.
3. Apply radius via CSS when using the 635² asset; use the 2048² asset only where a baked radius is wanted.
4. The wordmark is **live text**, never a rasterised image.
5. Decorative icons carry `alt=""` + `aria-hidden="true"`; the standalone hero mark carries `alt="TESRACT Hub"`.
6. Minimum sizes: 38px (nav lockup), 36px (standalone icon), 58px (hero, mobile).
7. Corner radius ≈ **21–25%** of the rendered edge.

---

## 4. FAVICON — 🔴 MISSING (recorded accurately)

| Check | Result |
|---|---|
| `src/app/favicon.ico` | **absent** |
| `src/app/icon.*` / `apple-icon.*` | **absent** |
| `link[rel*="icon"]` in rendered DOM | **none** (empty array at all 3 viewports) |
| `GET /favicon.ico` | **HTTP 404** |
| Open Graph / Twitter card image | **absent** |

**There is no favicon.** This is a genuine gap, not a rendering quirk. Browsers will show a default/blank tab icon. The natural source for one is `tesract-icon-square.png`, but **no favicon has been created or wired** — creating one would be new work requiring approval.

---

## 5. COLOUR SYSTEM

### 5.1 Brand palette (owner-approved, present in tokens)

| Role | HEX | RGB | Token |
|---|---|---|---|
| **Primary accent** | **`#00A3FF`** | `rgb(0, 163, 255)` | `--color-brand-accent` |
| **Secondary blue** | **`#0055AA`** | `rgb(0, 85, 170)` | `--color-brand-deep` |
| **Navy blue** | **`#003E80`** | `rgb(0, 62, 128)` | `--color-brand-navy` |

Defined in `src/app/globals.css` (lines 56–58), commented `/* TESRACT Brand Palette */`.

### 5.2 Active rendered palette (light theme — measured)

| Element | Rendered value | RGB |
|---|---|---|
| Page canvas | `#F6F6F7` | `rgb(246, 246, 247)` |
| Card / nav surface | `#FFFFFF` @ 80% + blur | `oklab(...)` ≈ `rgba(255,255,255,0.8)` |
| Default border | `#EAEAEB` | `rgb(234, 234, 235)` |
| Primary text | `#0E0E11` | `rgb(14, 14, 17)` |
| Secondary text | `#4D5562` | `rgb(77, 85, 98)` |
| Tertiary text | `#6E7684` | `rgb(110, 118, 132)` |
| Brand text | `#0055AA` | `rgb(0, 85, 170)` |
| Nav "Book a call" button | `#00A3FF` | `rgb(0, 163, 255)` |
| Hero "Launch a campaign" button | `#0055AA` | `rgb(0, 85, 170)` |

**Two primary-button treatments coexist and are both approved:**

| Context | Resting fill | Radius | Measured |
|---|---|---|---|
| Nav "Book a call" | `#00A3FF` | 12px | ✅ `rgb(0, 163, 255)` |
| Hero "Launch a campaign" | `#0055AA` | 16px | ✅ `rgb(0, 85, 170)` |

### 5.3 Surface / border tokens (light theme, from `globals.css`)

| Token | Value |
|---|---|
| `--interface-surface-canvas` | `#F6F6F7` |
| `--interface-surface-default` | `#FFFFFF` |
| `--interface-surface-raised` | `#FFFFFF` |
| `--interface-surface-sunken` | `#EAEAEB` |
| `--interface-surface-highlighted` | `rgba(7, 9, 13, 0.04)` |
| `--interface-surface-reversed` | `#0E0E11` |
| `--interface-surface-scrim` | `rgba(7, 9, 13, 0.55)` |
| `--interface-outline-default` | `#EAEAEB` |
| `--interface-outline-strong` | `#C9CDD4` |
| `--text-default` | `#0E0E11` |
| `--text-subtle` | `#4D5562` |
| `--text-brand` | `#0055AA` |
| `--interactive-secondary-outline-default` | `#D2D5DB` |

### 5.4 Theme state

The site is **light-theme only**, hard-coded via `className="light …"` on `<html>` in `src/app/layout.tsx`. Dark-theme tokens exist on `:root` but are overridden and never render. There is **no theme switcher, no `localStorage`, no `prefers-color-scheme` handler**.

### 5.5 Prohibited colours — audit result

| Family | Brand chrome | Product mock only |
|---|---|---|
| Orange / coral / pink / peach / magenta / gold | **none found** ✅ | one amber `#F59E0B` |

`#F59E0B` appears twice in `AntiFraudTrustSection.tsx` (lines 545, 574) as a sub-90 "needs review" chip inside the anti-fraud mockup. **It is not a brand colour** and does not appear in the logo, nav, buttons, headings or footer. Recorded here for completeness; flagged for removal if the mock is ever revisited.

---

## 6. TYPOGRAPHY

### 6.1 Approved fonts — status

| Font | Role | Status | File present? | Loaded? |
|---|---|---|---|---|
| **Mona Sans** | Primary | 🔴 **BLOCKED** | **No** — not in repo, not on disk, not in system fonts | **No** |
| **Asen Pro** | Secondary | 🔴 **BLOCKED** | **No** — commercial font, no licensed file | **No** |
| **Geist** | Current working font | ⚠️ Temporary | Yes (via `next/font/google`) | **Yes** — `status: loaded`, weight range 100–900 |
| Geist Mono | Mono (unused) | Configured | Yes | unloaded (`status: unloaded`) |
| DM Mono | Mono (unused) | Configured | 400, 500 | unloaded (`status: unloaded`) |

**Evidence of absence of Mona Sans / Asen Pro:**
- `grep -rliE 'mona[ -]?sans|asen[ -]?pro'` across the repo → **no references**
- `find / -iname '*mona*sans*' -o -iname '*asen*'` → **no font files**
- `fc-list | grep -icE 'mona|asen'` → **0 matches** of 0 total system fonts

**Decision (owner-confirmed): keep the current working font configuration (Geist) until licensed Mona Sans / Asen Pro files are supplied. Never invent font files or silently substitute.**

### 6.2 Font stacks as configured

```css
--font-sans: var(--font-geist), -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto,
             "Helvetica Neue", "Noto Sans", Arial, sans-serif;
--font-mono: var(--font-geist-mono), var(--font-dm-mono), ui-monospace, SFMono-Regular,
             Menlo, Monaco, Consolas, monospace;
```

Computed on `<body>`: `Geist, "Geist Fallback", -apple-system, …` — **Geist is the loaded face**, confirming the working font is in effect.

### 6.3 Measured type hierarchy (browser-verified)

| Element | Desktop 1440 | Tablet 768 | Mobile 390 |
|---|---|---|---|
| **H1** | **68px** / 700 / lh 72.08px / ls −2.38px | **58px** / 700 / lh 61.48px / ls −2.03px | **39.78px** / 700 / lh 43.76px / ls −1.39px |
| **H2** | **48px** / 700 / lh 62.4px / ls −1.44px | 48px / 700 | **32px** / 700 / lh 41.6px / ls −0.96px |
| Body `<p>` | **16px** / `#0E0E11` | 16px | 16px |
| Body base (`<body>`) | **16px** / `#0E0E11` | 16px | 16px |
| Nav buttons | **14px** / 500 | 14px / 500 | 14px / 500 |
| Hero buttons | **16px** / 500 | 16px / 500 | 16px / 500 |

**Weights in use:** 500 (medium, 60×), 600 (semibold, 47×), 700 (bold, 15×), 800 (extrabold, 2× — wordmark only).

**Letter-spacing rule:** display type tightens (−0.03em to −0.035em); micro-labels open up (+0.04em to +0.06em).

**Type scale tokens** (`globals.css`): `text-heading-h1` 36/48 · `h2` 30/42 · `h3` 24/36 · `h4` 20/28 · `h5` 18/26 · `h6` 16/24, all weight 700. Copy scale: `body-regular` 16/24 400 · `body-strong` 16/24 500 · `body-sm-regular` 14/20 400 · `body-sm-strong` 14/20 500 · `caption` 12/16 400 · `label` 12/16 500 · numerics with `tabular-nums`.

### 6.4 To adopt Mona Sans / Asen Pro (future work)

1. Place licensed `.woff2` files in the repo (e.g. `src/fonts/`).
2. Switch `layout.tsx` to `next/font/local` with `variable: "--font-mona-sans"` / `"--font-asen-pro"`.
3. Point `--font-sans` at `var(--font-mona-sans)`.
4. Re-run verification and update §6.1 to **VERIFIED**.

---

## 7. DESIGN SYSTEM

### 7.1 Radius (overrides Tailwind defaults — verified in compiled CSS)

| Utility | Value | Default |
|---|---|---|
| `rounded-xs` | **8px** | 2px |
| `rounded-sm` | **12px** | 4px |
| `rounded-md` | **16px** | 6px |
| `rounded-lg` | **20px** | 8px |
| `rounded-xl` | 12px | 12px |
| `rounded-2xl` | 16px | 16px |
| `rounded-full` | 9999px | 9999px |

Measured in the live DOM: cards **16px**, nav bar **16px**, nav buttons **12px**, hero buttons **16px**, logo **8/13/16/18px**.

### 7.2 Spacing scale (custom named scale — not Tailwind's numeric)

`xxs` 1 · `xs` 2 · `s` 4 · `sm` 6 · `md` **8** · `mml` 10 · `ml` 12 · `lg` **16** · `xl` **20** · `2xl` 24 · `3xl` 32 · `4xl` 40 · `5xl` 48 · `6xl` 56 · `7xl` 64 (px).

⚠️ `gap-md` = **8px**, `gap-lg` = **16px**, `px-xl` = **20px** — these shadow Tailwind's numeric scale and must be recreated exactly when porting.

### 7.3 Containers

| Container | Max-width |
|---|---|
| Primary content | **1200px** |
| Section text column | **780px** |
| Wide text column | 809px |
| FAQ column | 960px |
| Hero sub-copy | 580px |
| Notice modal | 440px |
| Contact modal | 1120 × 760px |

### 7.4 Section rhythm

```
px-xl md:px-lg  py-5xl md:py-7xl     →  horizontal 20→16px, vertical 48→64px
```
Anchor offset `scroll-mt-[96px]` on linked sections.

### 7.5 Breakpoints

Tailwind defaults, no overrides: `sm` 640 · **`md` 768 (primary pivot)** · `lg` 1024 · `xl` 1280 · `2xl` 1536.
Usage distribution: `md:` 136 · `lg:` 25 · `sm:` 10 · `xl:` 1 · `2xl:` 0.

### 7.6 Components (measured)

**Nav bar** — floating, `position: fixed`, max 1200px, `rgba(255,255,255,0.8)` + `backdrop-filter: blur(12px)`, border `#EAEAEB`, radius **16px**, shadow `0 2px 15px rgba(7,9,13,0.12)`.

**Card** — `background: #FFFFFF`, border `#EAEAEB`, radius **16px**, padding **20px**, shadow `0 4px 12px rgba(7,9,13,0.08)`.

**Buttons** — radius 12–16px, weight 500, sizes 14/16px, focus `outline: 2px solid #00A3FF` with 2px offset, `active:scale-[0.98]`, `hover:-translate-y-0.5`.

**Inputs** — height **50px**, radius **12px**, rest `#FAFAFB` on `#EAEAEB`, focus `#FFFFFF` on `#00A3FF` + `ring rgba(0,163,255,0.15)`, error `#B81D1F`, labels `sr-only`.

**Sidebar** — **does not exist**. No `<aside>`, no nav rail in the shipped product.

### 7.7 Icons

`lucide-react` ^0.511.0 · outline/stroke style · default stroke 1.5 · dominant size **16px** (48 uses) · **84 lucide SVGs** rendered on the homepage · 30 distinct icons in use · icon well `size-8 rounded-xs bg-interface-surface-sunken text-text-brand`.

---

## 8. PAGE STRUCTURE (as built)

**Routes:** `/` (200) is the only page. `/_not-found` is the 404. `/music` and `/discover` → **404** (not built).

**Six `<section>` elements, in order:**

1. **Hero** (`id="top"`) — stat ticker pill, H1 with typewriter, sub-copy, two CTAs, network of 8 desktop / 4 mobile reel video cards around a central logo hub
2. **How it works** — 3 cards with interactive mockups
3. **Anti-fraud** — interactive verification pipeline + 3-step trust showcase
4. **Dashboard preview** — simulated product UI
5. **Reviews** — creator feedback cards
6. **FAQ** — Brands/Creators toggle + accordion

Followed by the **footer**: centred logo + wordmark, 4 link columns (Product/Legal/Company/Resources), copyright, social icons.

**Motion** (all preserved, `prefers-reduced-motion` honoured): `hero-enter` 620ms, `modal-pop` 280ms, `float-gentle` 5.5s, `ambient-breathe` 9s, `marquee-scroll` 26s, `hub-ripple` 2.6s, chart draw/fill animations, `ScrollReveal` 700ms — primary easing **`cubic-bezier(0.22, 1, 0.36, 1)`**.

---

## 9. VERIFICATION EVIDENCE — LOCALHOST PREVIEW

Measured at `http://localhost:3000`, Chromium, 3 viewports, 4s settle.

| Check | Desktop 1440 | Tablet 768 | Mobile 390 |
|---|---|---|---|
| HTTP status / bytes | 200 / 297,431 | 200 | 200 |
| Console errors | **0** | **0** | **0** |
| Failed requests | **0** | **0** | **0** |
| Images / broken | 117 / **0** | 117 / **0** | 117 / **0** |
| Videos / playing | 39 / 13 | 39 / 7 | 39 / 9 |
| Horizontal overflow | **false** | **false** | **false** |
| Document height | 7044px | 7216px | 8534px |
| `TESRACT` / `TESSARACT` | 16 / **0** | 16 / **0** | 15 / **0** |
| Favicon | **404** | 404 | 404 |
| Font loaded | Geist | Geist | Geist |

**Interactions verified:** "Book a call" opens modal `role="dialog"` titled *"Talk to a campaign expert"* ✅ · FAQ accordion expands (`aria-expanded` 0→1) ✅

**Screenshots captured** (`tesseract-main/TESSERACT/preview-screenshots/`, gitignored):
`tesract-v2-{desktop,tablet,mobile}-{fold,full}.png` — 6 files.

---

## 10. BINDING RULES

1. Brand spelling is **`TESRACT`**. Never `TESSARACT` in any rendered string, alt text, aria-label or title.
2. **Preserve the logo artwork** — never redraw, recolour, distort or substitute. Always 1:1.
3. Brand blues: **`#00A3FF`** (accent), **`#0055AA`** (secondary), **`#003E80`** (navy).
4. **No orange, coral, pink, peach, magenta or gold** brand colours.
5. **Do not silently substitute fonts.** Until licensed **Mona Sans** / **Asen Pro** files exist, the working font remains **Geist** and this is recorded as BLOCKED.
6. Monospace is declared but unused; no mono type appears in the UI.
7. Recreate the **named spacing scale** and **radius overrides** exactly when porting — they differ from Tailwind defaults.
8. Primary breakpoint is **`md:` (768px)**.
9. Focus ring is always `2px #00A3FF` — accessibility is part of the brand.
10. Every animation must honour `prefers-reduced-motion`.
11. Never present illustrative figures as real TESRACT results — all mockups are labelled as demos.
12. The live preview must remain **this** website. It is the source of truth and is not to be redesigned.

---

## 11. UNRESOLVED BLOCKERS

| # | Blocker | Impact | Unblock action |
|---|---|---|---|
| 1 | **Mona Sans unavailable** | Site renders in Geist, not the approved primary font | Supply licensed Mona Sans `.woff2` |
| 2 | **Asen Pro unavailable** (commercial, Creative Fabrica) | Secondary font absent entirely | Supply licensed Asen Pro files |
| 3 | **No favicon** | Blank/default tab icon; 404 on `/favicon.ico` | Approve creating one from `tesract-icon-square.png` |
| 4 | Amber `#F59E0B` in anti-fraud mock | Soft conflict with prohibited-colour rule (mock only, not brand chrome) | Approve swapping to `#967141` or the neutral ramp |
| 5 | No Open Graph / social card image | Link previews show no branded card | New asset + metadata (requires approval) |

---

**END OF DOCUMENT** — `TESRACT_APPROVED_BRAND_IDENTITY.md`
