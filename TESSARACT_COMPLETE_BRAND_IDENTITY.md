# TESSARACT — COMPLETE BRAND IDENTITY EXTRACTION

**Document type:** Read-only extraction & specification
**Source of truth:** `tesseract-main/PHASE-01/` @ commit `acb57f3` ("Release: TESSARACT Public Website v1 — Final Approved Version"), tag `public-website-v1-locked`
**Extraction date:** 2026-12-11
**Status:** Complete — every value below was read from source. Nothing was modified, redesigned, or invented.

> This document is a **portable brand spec**. It is intended to be dropped into a separate Arena project and used to reproduce the TESRACT brand faithfully. No value here is estimated: anything that does not exist in the source is explicitly marked **NOT IMPLEMENTED** or **DOES NOT EXIST** rather than guessed.

---

## ⚠️ READ THIS FIRST — TWO CRITICAL DISCREPANCIES

These two findings override everything else in this document. Getting them wrong will corrupt the brand.

### D1 — The rendered brand name is `TESRACT`, NOT `TESSARACT`

There are three different spellings in this repository, and they are **not** interchangeable.

| Spelling | Where | Count | Status |
|---|---|---|---|
| **`TESRACT`** | `PHASE-01/src/**` (all rendered UI, metadata, alt text, copyright) | **41 + 21** | ✅ **THIS IS THE BRAND** |
| `TESSARACT` | `README.md`, `docs/**`, `.env.example`, CI workflow name | 10 | 📄 Repo/documentation naming only |
| `TESSERACT` | `.gitignore`, `eslint.config.mjs`, `tsconfig.json` (the gitignored working dir) | 4 | 📁 Folder name only |

**Authoritative evidence — what the user actually sees:**

```
src/app/layout.tsx                 title:  "TESRACT | Clipping Campaign Platform"
src/components/landing/TesractLogo.tsx     → renders literal text: TESRACT
src/components/landing/Footer.tsx         → "© 2026 TESRACT. All rights reserved."
```

`TESRACT` appears in **10 source files**; `TESSARACT` appears in **zero** source files.

**RULE:** Any user-facing string, alt text, aria-label, page title, or wordmark must read **`TESRACT`** (7 letters: T-E-S-R-A-C-T). `TESSARACT` must **never** appear on a rendered surface. The repo/README is titled TESSARACT for historical reasons — that is a project name, not the brand mark.

> The user's own instruction in this project has consistently been *"`TESRACT` spelling; never touch the logo artwork."* This document follows that.

### D2 — The site renders in **LIGHT** theme, despite `:root` holding dark values

`src/app/globals.css` declares the **dark** palette on `:root`, then `.light` overrides it. `src/app/layout.tsx` hard-codes `className="light …"` on `<html>`.

**Consequence:** the dark token block is dead weight in production — the live site is **always light** (`canvas #F6F6F7`, `surface #FFFFFF`). There is **no theme switcher, no toggle, no `prefers-color-scheme` listener, and no `localStorage` persistence** anywhere in the codebase (verified: 0 matches for `classList`, `localStorage`, `prefers-color`, `data-theme`, `setTheme`).

Do **not** assume the site is dark-mode-first. It is light-mode-only, with a dark token layer kept in reserve.

---

# 1. BRAND IDENTITY

## 1.1 Exact brand name and spelling

| Property | Value |
|---|---|
| **Brand name (rendered)** | `TESRACT` |
| Letters | T-E-S-R-A-C-T (7) |
| Casing | Always **ALL CAPS**. Never "Tesract", never "tesract" in display contexts. |
| Rendering method | Live text (not an image), `font-extrabold`, `letter-spacing: -0.035em` |
| Tagline used in metadata | "Clipping Campaign Platform" |
| Metadata description | "Launch clipping, music and UGC campaigns. Track every post. Only pay for verified views. All in one place." |
| Copyright line | `© 2026 TESRACT. All rights reserved.` |

## 1.2 Official logo — original asset paths

The logo exists as **two raster crops of the same original artwork** plus one **unused** SVG.

| Asset | Path | Intrinsic size | Format | Bytes | SHA-256 |
|---|---|---|---|---|---|
| **Full-bleed logo (pristine)** | `PHASE-01/public/landing/tesract-logo.png` | **635 × 635** (1:1) | PNG, 8-bit RGBA | 398,243 | `9a39dca6dbbd5b94b8877f640a523863508add1213cdf8f53aff30bc43b14d85` |
| **Icon / badge (pre-rounded)** | `PHASE-01/public/landing/tesract-icon-square.png` | **2048 × 2048** (1:1) | PNG, 8-bit RGBA | 2,792,105 | `3fb9d227be5d1febdfbfa987714fc365f9c25b8a1f0dc3aaa3cf8061b1a5f1db` |
| Wordmark (SVG, **unused**) | `PHASE-01/public/landing/tesract-wordmark.svg` | 700 × 231 viewBox | SVG `<text>` | 325 | `18d60b96aca6b4b308ddc938507af73169b9e9a2b36f0dd14df63a4eea7b4b66` |

**The two PNGs are the same artwork.** Per the in-source comment in `TesractLogo.tsx`:

> *"the supplied 'Glowing Glass Diamond' artwork, upscaled 635→2048 (Lanczos) with rounded corners baked in (20% radius) so it reads as a proper logo badge at small sizes."*

- `tesract-logo.png` (635²) = **original, square corners**, no baked radius → used where CSS supplies the radius.
- `tesract-icon-square.png` (2048²) = **derived**, corners pre-rounded at **20% radius** (≈ 410px on 2048) → used for small fixed-size marks.

### ⚠️ `tesract-wordmark.svg` is dead code
It is **not referenced by any component** (verified via full grep of `src/`). It is a vector `<text>` element — *not* traced logo artwork — filled `#000000`, font `'Geist'` weight 800, `font-size 152`, `letter-spacing -6`. Do **not** treat it as the official wordmark; the official wordmark is live HTML text.

## 1.3 Logo variations and usage

Three compositions are used. There is **no** horizontal-lockup PNG, no monochrome variant, no reversed/white variant, no dark-mode variant.

### (a) `TesractWordmark` — icon + text lockup
`src/components/landing/TesractLogo.tsx` (lines 25–33)

```
<span class="inline-flex items-center gap-2.5">
  <img  src="/landing/tesract-icon-square.png"  class="size-[38px] rounded-[8px]" />
  <span class="text-[20px] font-extrabold tracking-[-0.035em] text-text-default">TESRACT</span>
</span>
```

| Property | Value |
|---|---|
| Icon size | **38 × 38 px** |
| Icon radius | **8 px** |
| Gap | `gap-2.5` = **10 px** |
| Text size | **20 px** |
| Text weight | **800** (`font-extrabold`) |
| Text tracking | **-0.035em** |
| Text colour | `text-text-default` (light theme → `#0E0E11`) |
| Total lockup height | **38 px** |

**Used in:** `LandingNav` (desktop nav ×1, mobile nav ×1, mobile drawer ×1), `BookCallModal` (×2), `DashboardPreview` (×2).

### (b) `TesractIcon` — standalone square mark
Same file, lines 12–23. Renders `/landing/tesract-icon-square.png` at `width=2048 height=2048` with `aria-hidden="true"` and `alt=""` (decorative by default).

**Used in:** `Footer` (brand presentation), `DashboardPreview:377` (`size-9` = 36 px).

### (c) Full-bleed hero hub logo
`HeroSection.tsx` lines 863 & 942 — the **pristine** `tesract-logo.png`, deliberately *not* the pre-rounded icon, so its radius can stay concentric with the white tile around it.

| Context | Tile | Logo |
|---|---|---|
| Desktop hero hub | `inset-[47px] rounded-[30px] bg-white border-[#EAEAEB]` | **92 × 92 px**, `rounded-[18px]` |
| Mobile hero hub | `size-[72px] rounded-[20px] bg-white border-[#EAEAEB]` | **58 × 58 px**, `rounded-[13px]` |

Alt text in both: `"TESRACT Hub"`.

## 1.4 Brand icon and favicon

**NOT IMPLEMENTED — there is no favicon.**

| Check | Result |
|---|---|
| `src/app/favicon.ico` | absent |
| `src/app/icon.*`, `apple-icon.*` | absent |
| any `*favicon*` file in repo | absent |
| `GET /favicon.ico` on live server | **HTTP 404** |
| `<link rel="icon">` in rendered HTML | **none emitted** |
| Open Graph / Twitter card image | **absent** |

The closest thing to a "brand icon" is `public/landing/tesract-icon-square.png` (2048², pre-rounded). If a favicon is required in the target project, derive it from that file — but note it is **not** currently wired as one, so there is no established favicon treatment to copy.

## 1.5 Logo dimensions, proportions and placement

- **Aspect ratio: exactly 1:1** for both PNGs. Never stretch, never letterbox, never crop to a non-square box.
- Corner radius scales with the mark: **20% baked** into the 2048 file; **8px on a 38px** nav mark; **16px/20px** on the **64px/80px** footer mark; **18px on 92px**; **13px on 58px**. Rule of thumb observed in source ≈ **21–25% of the rendered edge** — i.e. radius tracks size proportionally.
- Placement:
  - **Nav** — far left of the floating navbar, vertically centred; whole lockup wrapped in `<a href="#top" aria-label="TESRACT, home">`.
  - **Hero** — dead centre of the network hub, inside a white tile, at both desktop (92px) and mobile (58px).
  - **Footer** — centred above the wordmark, `size-16` (64px) on mobile → `md:size-20` (80px).
  - **Modals / dashboard preview** — inline at small sizes.

## 1.6 Rules for using the original logo without modification

Derived directly from the source comment and observed usage:

1. **Never redraw, re-trace, recolour, re-crop, or regenerate the artwork.** Both PNGs are frozen and hash-pinned in `docs/qa-reports/phase-01-sha256-baseline.json`.
2. **Never substitute a different mark** (no generic cube, no "T" monogram, no text-only badge) for the logo's position in nav/hero/footer.
3. **Always keep the 1:1 ratio.** Apply radius via CSS (`rounded-*`), never by baking new corners into a new file.
4. **Use `tesract-logo.png` (635²) when CSS controls the radius; use `tesract-icon-square.png` (2048²) when the radius is pre-baked.** Do not mix them up — the hero hub explicitly depends on the pristine asset for concentric alignment.
5. When the icon is decorative (beside the wordmark text), it carries `alt=""` + `aria-hidden="true"`. When it stands alone meaningfully (hero hub), it carries `alt="TESRACT Hub"`.
6. The wordmark text is **live type**, never an image. Do not rasterise it.
7. Minimum clear space: the source does not define an explicit value; observed convention is `gap-2.5` (10px) between icon and text within the lockup.
8. Minimum size: **38 px** icon (nav) is the smallest icon+text lockup; **36 px** (`size-9`) is the smallest standalone icon.
9. **No orange/gold/pink recolouring** of the mark, ever. The mark is supplied artwork with its own blue glass colouration — leave it as-is.

---

# 2. COMPLETE COLOUR SYSTEM

## 2.1 Brand core palette (the only three "brand" colours)

Declared in `globals.css` under `@theme inline` (lines 56–58), literally commented **`/* TESRACT Brand Palette */`**:

| Token | HEX | RGB | Role |
|---|---|---|---|
| `--color-brand-accent` | **`#00A3FF`** | `rgb(0, 163, 255)` | **Primary brand blue.** The accent. |
| `--color-brand-deep` | **`#0055AA`** | `rgb(0, 85, 170)` | Deep blue (secondary) |
| `--color-brand-navy` | **`#003E80`** | `rgb(0, 62, 128)` | Navy (tertiary) |

These are the **only** colours formally designated "brand". Everything below is *semantic UI* colour derived from them.

## 2.2 LIGHT THEME — ACTIVE RENDERED PALETTE (`.light`)

This is **what the live site actually shows** (`.light` is hard-coded on `<html>`).

### Surfaces
| Token | HEX | RGB | Notes |
|---|---|---|---|
| `--interface-surface-canvas` | `#F6F6F7` | `rgb(246,246,247)` | Page background |
| `--interface-surface-default` | `#FFFFFF` | `rgb(255,255,255)` | Cards, nav, panels |
| `--interface-surface-raised` | `#FFFFFF` | `rgb(255,255,255)` | Stat pill, raised chips |
| `--interface-surface-sunken` | `#EAEAEB` | `rgb(234,234,235)` | Toggle-group bg, icon wells |
| `--interface-surface-highlighted` | `rgba(7,9,13,0.04)` | — | Row hover |
| `--interface-surface-reversed` | `#0E0E11` | `rgb(14,14,17)` | Inverse surface |
| `--interface-surface-scrim` | `rgba(7,9,13,0.55)` | — | Modal backdrop |

### Borders / outlines
| Token | HEX | RGB |
|---|---|---|
| `--interface-outline-default` | `#EAEAEB` | `rgb(234,234,235)` |
| `--interface-outline-strong` | `#C9CDD4` | `rgb(201,205,212)` |
| `--interface-outline-reversed` | `#0E0E11` | `rgb(14,14,17)` |

### Text
| Token | HEX | RGB | Usage |
|---|---|---|---|
| `--text-default` | `#0E0E11` | `rgb(14,14,17)` | Primary text |
| `--text-subtle` | `#4D5562` | `rgb(77,85,98)` | Secondary / body |
| `--text-ghost` | `#6E7684` | `rgb(110,118,132)` | Tertiary / dates |
| `--text-reversed` | `#F6F6F7` | `rgb(246,246,247)` | On dark |
| `--text-brand` | `#0055AA` | `rgb(0,85,170)` | Brand text (**note: deep, not accent**) |
| `--text-positive` | `#007A45` | `rgb(0,122,69)` | Success |
| `--text-negative` | `#B81D1F` | `rgb(184,29,31)` | Error |
| `--text-warning` | `#967141` | `rgb(150,113,65)` | Warning |
| `--text-on-color` | `#FFFFFF` | `rgb(255,255,255)` | On coloured fills |

### Icons
| Token | HEX |
|---|---|
| `--icon-default` | `#6E7684` |
| `--icon-highlighted` | `#4D5562` |
| `--icon-selected` | `#0E0E11` |
| `--icon-brand` | `#0055AA` |
| `--icon-positive` | `#007A45` |
| `--icon-negative` | `#B81D1F` |
| `--icon-warning` | `#967141` |

### Interactive
| Token | HEX | RGB |
|---|---|---|
| `--interactive-primary-default` | `#0055AA` | `rgb(0,85,170)` |
| `--interactive-primary-hover` | `#003E80` | `rgb(0,62,128)` |
| `--interactive-primary-pressed` | `#002D5E` | `rgb(0,45,94)` |
| `--interactive-secondary-bg-hover` | `rgba(7,9,13,0.05)` | — |
| `--interactive-secondary-outline-default` | `#D2D5DB` | `rgb(210,213,219)` |
| `--interactive-secondary-outline-hover` | `#9CA3AF` | `rgb(156,163,175)` |
| `--interactive-focus-ring` | `#00A3FF` | `rgb(0,163,255)` |

**⚠️ Critical light-theme nuance:** `--interactive-primary-default` is **`#0055AA`**, *not* `#00A3FF`. So `bg-button-primary-default` renders **deep blue** in light mode. However, several buttons **hard-code `#00A3FF`** instead — see §4.6. Both treatments coexist in the shipped UI.

## 2.3 DARK THEME — DEFINED BUT NOT ACTIVE (`:root`)

| Token | HEX | RGB |
|---|---|---|
| `--interface-surface-canvas` | `#07090D` | `rgb(7,9,13)` |
| `--interface-surface-default` | `#0E0E11` | `rgb(14,14,17)` |
| `--interface-surface-raised` | `#1A1F29` | `rgb(26,31,41)` |
| `--interface-surface-sunken` | `#07090D` | `rgb(7,9,13)` |
| `--interface-surface-highlighted` | `rgba(255,255,255,0.05)` | — |
| `--interface-surface-reversed` | `#F6F6F7` | `rgb(246,246,247)` |
| `--interface-surface-scrim` | `rgba(7,9,13,0.85)` | — |
| `--interface-outline-default` | `#232A36` | `rgb(35,42,54)` |
| `--interface-outline-strong` | `#374151` | `rgb(55,65,81)` |
| `--interface-outline-reversed` | `#F6F6F7` | `rgb(246,246,247)` |
| `--text-default` | `#F5F5F5` | `rgb(245,245,245)` |
| `--text-subtle` | `#A8B0BE` | `rgb(168,176,190)` |
| `--text-ghost` | `#7A8496` | `rgb(122,132,150)` |
| `--text-reversed` | `#0E0E11` | `rgb(14,14,17)` |
| `--text-brand` | `#00A3FF` | `rgb(0,163,255)` |
| `--text-positive` | `#3DDC97` | `rgb(61,220,151)` |
| `--text-negative` | `#F07C7D` | `rgb(240,124,125)` |
| `--text-warning` | `#FABD6D` | `rgb(250,189,109)` |
| `--icon-default` | `#A8B0BE` | `rgb(168,176,190)` |
| `--icon-highlighted` | `#D1D5DB` | `rgb(209,213,219)` |
| `--icon-selected` | `#FFFFFF` | `rgb(255,255,255)` |
| `--icon-brand` | `#00A3FF` | `rgb(0,163,255)` |
| `--interactive-primary-default` | `#00A3FF` | `rgb(0,163,255)` |
| `--interactive-primary-hover` | `#008CE0` | `rgb(0,140,224)` |
| `--interactive-primary-pressed` | `#0055AA` | `rgb(0,85,170)` |
| `--interactive-secondary-outline-default` | `#374151` | `rgb(55,65,81)` |
| `--interactive-secondary-outline-hover` | `#4B5563` | `rgb(75,85,99)` |
| `--elevation-level-1` | `rgba(0,0,0,0.35)` | — |
| `--elevation-level-2` | `rgba(0,0,0,0.45)` | — |

Light theme elevations are `rgba(7,9,13,0.08)` and `rgba(7,9,13,0.12)`.

## 2.4 Hover / active / focus states

| Role | Default | Hover | Pressed/Active |
|---|---|---|---|
| **Primary button (token)** | `#0055AA` (light) / `#00A3FF` (dark) | `#003E80` / `#008CE0` | `#002D5E` / `#0055AA` |
| **Primary button (hard-coded)** | `#00A3FF` | `#008CE0` | `#0055AA` |
| **Secondary button** | transparent/`#FFFFFF`, border `#C9CDD4`-ish | `rgba(7,9,13,0.05)` + border `#9CA3AF` | — |
| **Ghost / nav link** | `#4D5562` | `#0E0E11` on `rgba(7,9,13,0.05)` | — |
| **Card** | border `#EAEAEB` | border `#00A3FF` @35% / @30%, `shadow-md`, `-translate-y-0.5` | — |
| **Focus ring** | — | `outline: 2px solid #00A3FF`, `outline-offset: 2px` (or `4px` on logo) | — |
| **Destructive focus** | — | `outline: 2px solid #0055AA` | — |
| **Input focus** | `bg #FAFAFB`, border `#EAEAEB` | `bg #FFFFFF`, border `#00A3FF`, `ring 2px rgba(0,163,255,0.15)` | — |
| **Input error** | `bg #FFFFFF`, border `#B81D1F` | `ring 2px rgba(184,29,31,0.15)` | — |

Focus is **always an outline**, never a default browser ring: 18× `focus-visible:outline-2`, 15× `#00A3FF`, 7× `offset-2`, 3× `#0055AA`.

## 2.5 Gradient definitions — only TWO exist

1. **Hero ambient glow** (`HeroSection.tsx:581`)
   ```
   radial-gradient(ellipse at center,
     rgba(0,163,255,0.14) 0%,
     rgba(0,85,170,0.06) 42%,
     transparent 72%)
   ```
   Contained in: `w-[900px] h-[480px]` ellipse, `top-[-120px]`, `blur-2xl`, animated by `animate-ambient-breathe`.

2. **Small avatar / app-icon tiles** (`DashboardPreview.tsx:1057` & `:1618`)
   ```
   linear-gradient(to bottom right, #00A3FF, #0055AA)   /* Tailwind: from-[#00A3FF] to-[#0055AA] */
   ```

Additional gradient-*like* uses that are not brand gradients:
- `AntiFraudSection.tsx:824` — scrim `linear-gradient(to bottom, transparent, rgba(15,13,15,0.72))` over video.
- `HowItWorksSection.tsx:573` — `[mask-image:linear-gradient(to right, transparent, black 24px, black calc(100%-24px), transparent)]` edge fade.
- SVG radial `#FFFFFF → #00A3FF → transparent` for hero network orbs (`tessNetOrbGlow`, `tessMobOrbGlow`).

**There are no other gradients.** No mesh gradients, no conic gradients, no multi-stop decorative sweeps.

## 2.6 Non-brand / status / third-party colours

### Functional status (used inside product mockups only)
| HEX | RGB | Use | Location |
|---|---|---|---|
| `#007A45` | `rgb(0,122,69)` | "Approved" pill (light-theme success) | `AntiFraudSection:871` |
| `#10B981` | `rgb(16,185,129)` | Verification scan line, pass bars | `AntiFraudSection`, `AntiFraudTrustSection` |
| `#DC2626` | `rgb(220,38,38)` | "Rejected" pill | `AntiFraudSection:876` |
| `#B81D1F` | `rgb(184,29,31)` | Form error text/border | `BookCallModal` |
| `#F59E0B` | `rgb(245,158,11)` | ⚠️ **Amber.** Sub-90 "needs review" score chip + one trust tile border | `AntiFraudTrustSection:545,574` |
| `#1ED760` | `rgb(30,215,96)` | Spotify brand green | `DashboardPreview:1496,1505,1857,1865` |
| `#5865F2` | `rgb(88,101,242)` | Discord brand blurple | `ReviewsSection:86` |
| `#00995F` | `rgb(0,153,95)` | Trustpilot green | `ReviewsSection:77` |
| `#E0F4FF` | `rgb(224,244,255)` | Stat-badge halo (SVG) | `public/landing/stat-badge.svg` |

### Dashboard chart series (decorative, inside the fake-product preview)
| HEX | RGB | Use |
|---|---|---|
| `#6366F1` | `rgb(99,102,241)` | Indigo series, chip text `#4F46E5` |
| `#0284C7` | `rgb(2,132,199)` | Sky-blue series |
| `#0D9488` | `rgb(13,148,136)` | Teal series |

### Neutral extension ramp (modal/form chrome)
`#FAFAFB` (`rgb(250,250,251)`) · `#F5F5F6` (`rgb(245,245,246)`) · `#ECECEF` (`rgb(236,236,239)`) · `#9CA3AF` (`rgb(156,163,175)`) · `#D2D5DB` (`rgb(210,213,219)`)

### 🚨 PROHIBITED-COLOUR AUDIT (honest finding)
You asked to never introduce orange/coral/pink/peach/magenta/gold. **The repo already contains exactly one prohibited-family colour:**

```
AntiFraudTrustSection.tsx:545   post.score < 90 ? "bg-[#F59E0B]" : "bg-[#10B981]"
AntiFraudTrustSection.tsx:574   idx === 6 ? "border-[#F59E0B] border-2" : ""
```

`#F59E0B` is **amber/light-gold**. It appears **only** inside the anti-fraud product mockup as a "score below 90" warning chip, never in brand chrome (no logo, no CTA, no heading, no nav, no footer).

**Verdict:** it is shipped code, so it is documented here for completeness — but it is **not brand**. When rebuilding, map this warning state to `--text-warning` (`#967141`) or the neutral/danger ramp. **Do not propagate `#F59E0B` as brand colour.** Zero other orange/coral/pink/peach/magenta/gold values exist anywhere.

---

# 3. TYPOGRAPHY

## 3.1 Font families — exact names

Loaded via `next/font/google` in `src/app/layout.tsx`. **Three families, no more.**

| Family | CSS variable | Loaded as | Weights | Subsets |
|---|---|---|---|---|
| **Geist** | `--font-geist` | `Geist({ variable:"--font-geist", display:"swap" })` | **100–900** (variable) | latin |
| **Geist Mono** | `--font-geist-mono` | `Geist_Mono({ variable:"--font-geist-mono", display:"swap" })` | **100–900** (variable) | latin |
| **DM Mono** | `--font-dm-mono` | `DM_Mono({ weight:["400","500"], variable:"--font-dm-mono" })` | **400, 500** | latin |

## 3.2 Font stacks (exact, from `globals.css` lines 4–5)

```css
--font-sans: var(--font-geist), -apple-system, BlinkMacSystemFont, "Segoe UI",
             Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif;
--font-mono: var(--font-geist-mono), var(--font-dm-mono), ui-monospace,
             SFMono-Regular, Menlo, Monaco, Consolas, monospace;
```

`font-sans` is applied **once**, on `<body>`. `font-mono` is **declared but never used** in any component (0 `font-mono` occurrences).

## 3.3 Font file paths

**Build output (hashed, what actually ships):** `PHASE-01/.next/static/media/`
```
d00a886273a55a81-s.p.woff2   → Geist      (weight 100 900, font-display: swap)
ed9b8226ea94c67f-s.p.woff2   → Geist Mono (weight 100 900)
0488ee5d7ce998e3-s.p.woff2   → (third face)
e8e797f5da43c79d-s.p.woff2   → (fourth face)
```
Reference source files (gitignored fixture, **not** served at runtime):
```
tesseract-main/TESSERACT/local-fonts/Geist-Variable.woff2       69,912 B
tesseract-main/TESSERACT/local-fonts/Geist-Variable.ttf        169,056 B
tesseract-main/TESSERACT/local-fonts/GeistMono-Variable.woff2   71,248 B
tesseract-main/TESSERACT/local-fonts/GeistMono-Variable.ttf    171,200 B
tesseract-main/TESSERACT/local-fonts/DMMono-400.woff2           14,820 B
tesseract-main/TESSERACT/local-fonts/DMMono-500.woff2           14,988 B
```
Generated fallback metrics are emitted by `next/font` (`Geist Fallback` → `local("Arial")`, `size-adjust:104.76%`).

## 3.4 Heading typography

### Semantic heading scale (utility classes in `globals.css`)
| Class | Size | Line-height | Weight | Letter-spacing |
|---|---|---|---|---|
| `.text-heading-h1` | 36px | 48px | 700 | `-0.03em` |
| `.text-heading-h2` | 30px | 42px | 700 | `-0.025em` |
| `.text-heading-h3` | 24px | 36px | 700 | `-0.02em` |
| `.text-heading-h4` | 20px | 28px | 700 | `-0.015em` |
| `.text-heading-h5` | 18px | 26px | 700 | — |
| `.text-heading-h6` | 16px | 24px | 700 | — |

### What the page actually renders (hand-authored, not the scale above)
| Element | Mobile | Desktop (md:) | Weight | Line-height | Tracking |
|---|---|---|---|---|---|
| **Hero H1** | `min(40px, calc((100vw-32px)/9))` | `md:58px` → `lg:68px` | 700 | `1.1` → `md:1.06` | **`-0.035em`** |
| **Section H2** | `32px` | `md:48px` | 700 | `1.3` | **`-0.03em`** |
| **Card H3** | `text-heading-h4` (20px) | `md:text-heading-h3` (24px) | 700 | 28px / 36px | as token |
| **Section sub-paragraph** | `text-copy-body-regular` 16/24 | `md:20px/30px font-medium` | 400→500 | 24 → 30px | — |
| **Footer wordmark** | `28px` | `md:36px` | **800** | — | `-0.035em` |
| **Nav wordmark** | `20px` | `20px` | **800** | — | `-0.035em` |

## 3.5 Body / copy typography (`globals.css`)

| Class | Size | Line-height | Weight | Extras |
|---|---|---|---|---|
| `.text-copy-body-regular` | 16px | 24px | 400 | |
| `.text-copy-body-strong` | 16px | 24px | 500 | |
| `.text-copy-body-sm-regular` | 14px | 20px | 400 | |
| `.text-copy-body-sm-strong` | 14px | 20px | 500 | |
| `.text-copy-caption` | 12px | 16px | 400 | |
| `.text-copy-label` | 12px | 16px | 500 | |
| `.text-copy-numeric-n1` | 24px | 32px | 500 | `tabular-nums` |
| `.text-copy-numeric-n2` | 16px | 24px | 500 | `tabular-nums` |
| `.text-copy-numeric-n3-regular` | 14px | 20px | 400 | `tabular-nums` |
| `.text-copy-numeric-n3-strong` | 14px | 20px | 500 | `tabular-nums` |
| `.text-copy-numeric-n4` | 12px | 16px | 500 | `tabular-nums` |

**Usage frequency (top):** `body-sm-strong` 26 · `body-sm-regular` 23 · `caption` 15 · `body-regular` 13 · `body-strong` 13 · `heading-h4` 7 · `numeric-n2` 6.

## 3.6 Button typography

| Button | Class | Size / LH | Weight |
|---|---|---|---|
| Hero primary / secondary | `text-copy-body-strong` | 16 / 24 | 500 |
| Nav buttons ("Launch a campaign", "Book a call") | `text-copy-body-sm-strong` | 14 / 20 | 500 |
| Nav ghost links ("Industries", "For creators") | `text-copy-body-sm-strong` | 14 / 20 | 500 |
| Mobile drawer buttons | `text-copy-body-strong` | 16 / 24 | 500 |
| Modal primary ("Got it") | `text-copy-body-sm-strong` | 14 / 20 | 500 |
| Modal form fields | `text-[14px]` | 14 / — | 400 |
| Footer links | `text-copy-body-sm-regular` | 14 / 20 | 400 |
| FAQ question | `text-copy-body-strong` | 16 / 24 | 500 |

**No buttons use uppercase, no buttons use letter-spacing overrides.**

## 3.7 Letter spacing (complete inventory)

| Value | Count | Where |
|---|---|---|
| `-0.03em` | 6 | Section H2 |
| `-0.035em` | 4 | Hero H1, wordmarks |
| `-0.025em` | 1 | `.text-heading-h2` |
| `-0.2px`, `-0.18px`, `-0.7px`, `-0.9px` | 1 each | Micro-labels inside dashboard mock |
| `0.66px`, `0.44px`, `0.24px` | 2/2/1 | Tracked micro-labels (uppercase labels) |
| `0.06em`, `0.04em` | 1 each | Small caps-ish labels |

Rule: **large headings tighten (`-0.03em`…`-0.035em`), tiny labels open up (`+0.04em`…`+0.06em`).**

## 3.8 Font weights actually used

| Class | Count | Numeric |
|---|---|---|
| `font-medium` | 60 | 500 |
| `font-semibold` | 47 | 600 |
| `font-bold` | 15 | 700 |
| `font-extrabold` | 2 | 800 (wordmark only) |

**Never used:** `font-thin`, `font-light` (300), `font-black` (900).

## 3.9 Responsive typography rules

- Mobile-first; every large type step uses `md:` (768px) as the single breakpoint.
- Hero uses a **fluid clamp** rather than media queries: `text-[min(40px,calc((100vw-32px)/9))]` — guarantees the longest hero line never wraps on small screens.
- H2 goes `32px → 48px` at `md:`; H1 goes fluid → `58px → 68px` (`lg:`).
- Letter-spacing stays **constant across breakpoints** (not scaled).
- Line-height tightens as size grows (H1 `1.1 → 1.06`).

---

# 4. DESIGN SYSTEM

## 4.1 Border radius — DESIGN CRITICAL (overrides Tailwind defaults)

Tailwind v4 defaults are **replaced** in this project. Verified against compiled CSS (`.next/static/css/`):

| Utility | Compiled value | Tailwind default | Notes |
|---|---|---|---|
| `rounded` (bare) | **4px** (`0.25rem`) | 4px | unchanged |
| `rounded-xs` | **8px** | 2px | ⬅ overridden via `--radius-xs` |
| `rounded-sm` | **12px** | 4px | ⬅ overridden via `--radius-sm` |
| `rounded-md` | **16px** | 6px | ⬅ overridden via `--radius-md` |
| `rounded-lg` | **20px** | 8px | ⬅ overridden via `--radius-lg` |
| `rounded-xl` | **12px** (`--radius-xl:.75rem`) | 12px | |
| `rounded-2xl` | **16px** (`--radius-2xl:1rem`) | 16px | |
| `rounded-full` | **9999px** | 9999px | pills, avatars |
| `rounded-xsm` | **10px** | — | project-only token |
| `rounded-toggle-group-radius` | **12px** | — | FAQ audience toggle |
| `rounded-toggle-group-item-radius` | **8px** | — | |
| `rounded-faq-accordion-radius` | **16px** | — | |

**Semantic radius language:**
- **Pill / chip / avatar / icon button** → `rounded-full`
- **Card / nav bar / panel / button** → `rounded-sm` (12px) or `rounded-md` (16px)
- **Small tile / icon well / menu row** → `rounded-xs` (8px)
- **Footer card** → `rounded-t-lg` (20px top only)
- **Modal container** → `rounded-[24px]` (desktop), inset panel `rounded-[20px]`
- **Hero hub rings** → `56/46/30px` concentric; mobile `32/26/20px`
- **Reel cards** → bespoke scale `11/13/14/15px` by card size; mobile `10px`

## 4.2 Elevation / shadows (exact strings)

### Tokenised
```
shadow-[0_4px_12px_0_var(--color-elevation-level-1-color)]    (4×)  ← stat pill, how-it-works cards
shadow-[0_2px_15px_0_var(--color-elevation-level-2-color)]    (3×)  ← floating navbar
```
Resolved to `rgba(7,9,13,0.08)` and `rgba(7,9,13,0.12)` in light theme.

### Soft neutral (cards, panels, modals)
```
0_4px_12px   rgba(7,9,13,0.06)
0_6px_16px   rgba(7,9,13,0.08)
0_8px_24px   rgba(7,9,13,0.08)
0_12px_30px  rgba(7,9,13,0.10)
0_14px_34px  rgba(7,9,13,0.12)
0_10px_28px_0 rgba(7,9,13,0.12)
0_12px_36px  rgba(7,9,13,0.10)
0_14px_32px  rgba(7,9,13,0.14)
0_16px_40px  rgba(7,9,13,0.12)
0_16px_44px  rgba(7,9,13,0.18)
0_12px_29px_0 rgba(0,0,0,0.14)
0_24px_80px  rgba(7,9,13,0.30)     ← BookCallModal
0_8px_20px   rgba(7,9,13,0.22)
0_12px_30px  rgba(7,9,13,0.16)
0_8px_22px   rgba(7,9,13,0.14)
```

### Brand glow (the signature TESRACT effect)
```
0_1px_2px   rgba(0,163,255,0.22)   ← primary button resting
0_4px_20px  rgba(0,163,255,0.38)   ← primary button hover  ★ signature
0_12px_28px rgba(0,163,255,0.28)   ← mobile hub tile
0_16px_42px_0 rgba(0,163,255,0.36) ← desktop hub emission glow  ★ signature
0_12px_28px rgba(0,163,255,0.08)   ← card hover (soft blue lift)
0_2px_2px rgba(7,9,13,0.06), 0_14px_60px rgba(0,163,255,0.08)
0_8px_24px  rgba(0,85,170,0.22)    ← hero primary
0_12px_28px rgba(0,163,255,0.28)   ← hero primary hover
0_6px_16px  rgba(0,85,170,0.22)
0_12px_30px rgba(0,85,170,0.18)    ← white hub tile
0_8px_24px  rgba(0,85,170,0.22)
0_0_24px    rgba(0,163,255,0.55)   ← reel arrival ring (desktop)
0_0_16px    rgba(0,163,255,0.50)   ← reel arrival ring (mobile)
```

### Status glows
```
0_8px_22px rgba(0,122,69,0.28)    ← Approved pill
0_8px_22px rgba(220,38,38,0.28)   ← Rejected pill
0_0_10px_1px #10B981              ← verification scan line
```

**Rule:** brand glows are **always blue** (`0,163,255` or `0,85,170`) and **always large-radius, low-alpha**. Never coloured glow outside status contexts.

## 4.3 Glow / blur effects

| Effect | Spec | Where |
|---|---|---|
| Ambient hero glow | 900×480 radial gradient + `blur-2xl` (40px) | Hero top |
| Hub halo rings | `border #00A3FF/25`, `bg #00A3FF/10`, rounded 56px | Hero hub |
| Arrival ring | 2px `border-brand-accent` + `0 0 24px rgba(0,163,255,0.55)` | Reel cards |
| Beam glow (SVG) | `feGaussianBlur stdDeviation="2.5"` + `feMerge` | Hero bezier trails |
| Orb gradient | radial `#FFFFFF → #00A3FF → transparent` | Travelling dots |
| Backdrop blur | `backdrop-blur-md` (nav), `backdrop-blur-sm` (modal scrims), `backdrop-blur-xs`, `backdrop-blur-[6px]` (live badge) | |
| Entry blur | `blur-[3px]` → 0 (ScrollReveal), `blur-[4px]` (hero enter) | Motion primitives |

## 4.4 Spacing system (custom named scale — **not** Tailwind's default)

Defined as `--spacing-*` in `globals.css`:

| Name | Value | | Name | Value |
|---|---|---|---|---|
| `xxs` | **1px** | | `ml` | **12px** |
| `xs` | **2px** | | `lg` | **16px** |
| `s` | **4px** | | `xl` | **20px** |
| `sm` | **6px** | | `2xl` | **24px** |
| `md` | **8px** | | `3xl` | **32px** |
| `mml` | **10px** | | `4xl` | **40px** |
| | | | `5xl` | **48px** |
| | | | `6xl` | **56px** |
| | | | `7xl` | **64px** |

⚠️ These **shadow Tailwind's `p-4`/`gap-4` numeric scale.** In this project `gap-md` = 8px (not 16px), `gap-lg` = 16px, `px-xl` = 20px. **When porting, recreate these names exactly or every spacing value shifts.**

**Most-used spacing utilities:** `gap-md` 37 · `gap-lg` 24 · `px-lg` 24 · `gap-ml` 23 · `gap-sm` 22 · `gap-2xl` 15 · `gap-s` 14 · `py-ml` 13 · `px-xl` 11 · `py-md` 11.

Other spacing tokens:
```css
--spacing-border-width-xs: 1px;   --spacing-border-width-s: 2px;   --spacing-border-width-md: 4px;
--spacing-icon-size-md: 16px;     --spacing-icon-size-ml: 20px;    --spacing-icon-size-l: 24px;
--spacing-button-gap: 8px;        --spacing-button-icon: 16px;     --spacing-button-focus-ring-width: 1px;
--spacing-toggle-group-gap: 4px;  --spacing-toggle-group-padding-x: 4px;
--spacing-toggle-group-padding-y: 4px; --spacing-toggle-group-border-width: 1px;
--spacing-toggle-group-item-gap: 8px;  --spacing-toggle-group-item-padding-x: 12px;
```

## 4.5 Container widths & section rhythm

| Container | Max-width | Where |
|---|---|---|
| **Primary content** | **1200px** | Nav bar, Anti-Fraud, How-it-works, Footer card, Dashboard |
| Focused text column | **780px** | Section headers (`<header>` with H2 + sub) |
| Wide text column | **809px** | Dashboard preview header |
| FAQ column | **960px** | FAQ section |
| Hero sub-copy | **580px** | Hero paragraph |
| Modal notice card | **440px** | `LandingModals` |
| Book-a-call modal | **1120 × 760px** | `BookCallModal` (desktop) |
| Mobile hero stage | **390px** | Mobile network |
| Hero CTA row | **360px** | Mobile CTA stack |

**Section rhythm (universal):**
```
<section class="px-xl md:px-lg py-5xl md:py-7xl flex justify-center">
  <div class="w-full max-w-[1200px] …">
```
→ horizontal padding **20px → 16px**, vertical padding **48px → 64px**, `md:` breakpoint.
Anchor offset: `scroll-mt-[96px]` on linked sections (compensates the fixed nav).

## 4.6 Button styles

### Primary (hero + modal) — token-driven
```
bg-button-primary-default hover:bg-button-primary-hover text-button-primary-label
rounded-md px-2xl py-ml text-copy-body-strong
shadow-[0_8px_24px_rgba(0,85,170,0.22)]
transition-all duration-200
hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(0,163,255,0.28)] active:scale-[0.98]
```
→ 16px radius, 24px h-padding, 12px v-padding, **deep blue** (light theme).

### Primary (nav) — hard-coded accent
```
bg-[#00A3FF] hover:bg-[#008CE0] active:bg-[#0055AA] text-white
rounded-sm px-lg lg:px-2xl py-md text-copy-body-sm-strong
shadow-[0_1px_2px_rgba(0,163,255,0.22)] hover:shadow-[0_4px_20px_rgba(0,163,255,0.38)]
transition-all duration-150
```
→ 12px radius, **bright accent blue** `#00A3FF`.

> ⚠️ **Two coexisting primary-button treatments.** Nav = `#00A3FF`; hero/modal = token `#0055AA`. Both are shipped and approved. Pick per context; do not "normalise" one into the other without a design decision.

### Secondary / outline
```
bg-interface-surface-default hover:bg-interface-surface-highlighted
border border-interactive-secondary-outline-default text-text-default
rounded-md px-2xl py-ml text-copy-body-strong
transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:scale-[0.98]
```

### Ghost / nav link
```
text-text-subtle hover:text-text-default hover:bg-interactive-secondary-bg-hover
rounded-sm px-ml py-md text-copy-body-sm-strong transition-colors
```

### Icon button
```
inline-flex size-9 items-center justify-center rounded-full
text-icon-default hover:text-text-default hover:bg-interface-surface-highlighted transition-colors
```

**Universal button rules:** `cursor-pointer` · `whitespace-nowrap` · `focus-visible:outline-2 focus-visible:outline-[#00A3FF] focus-visible:outline-offset-2` · no uppercase · no gradient fills.

## 4.7 Card styles

### Standard card
```
bg-interface-surface-default border-interface-outline-default
rounded-md border p-xl md:p-2xl
shadow-[0_4px_12px_0_var(--color-elevation-level-1-color)]
hover:shadow-[0_12px_28px_rgba(0,163,255,0.08)]
transition-shadow duration-300
```
→ white, 16px radius, 1px `#EAEAEB`, 20→24px padding, hover = soft blue bloom (no lift).

### Interactive card (reviews)
```
bg-interface-surface-default border-interface-outline-default
rounded-md border p-xl shadow-xs
hover:border-[#00A3FF]/35 hover:-translate-y-0.5 hover:shadow-md transition-all duration-200
```
→ hover adds accent border + 2px lift.

### Stat pill
```
bg-interface-surface-raised border-interface-outline-default
rounded-full border gap-md py-sm pl-sm pr-lg
shadow-[0_4px_12px_0_var(--color-elevation-level-1-color)]
```

### FAQ accordion
```
bg-interface-surface-default border-interface-outline-default
rounded-[16px] border hover:border-[#00A3FF]/30 transition-colors duration-200
```
Header `px-lg py-ml md:px-xl md:py-lg`; body animates `grid-rows-[0fr]→[1fr]` + opacity, `duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]`.

### Dark media tile (product mock)
```
bg-[#07090D] rounded-[18px] overflow-hidden
shadow-[0_10px_28px_rgba(7,9,13,0.16)]
```
→ 18px radius, near-black canvas, video fills.

## 4.8 Input styles

```js
inputBaseClass = (hasErr) =>
  `h-[50px] w-full rounded-[12px] border px-4 text-[14px] text-[#0E0E11]
   placeholder:text-[#9CA3AF] outline-none transition-all ${
     hasErr
       ? "bg-white border-[#B81D1F] focus:border-[#B81D1F] focus:ring-2 focus:ring-[#B81D1F]/15"
       : "bg-[#FAFAFB] border-[#EAEAEB] focus:bg-white focus:border-[#00A3FF] focus:ring-2 focus:ring-[#00A3FF]/15"
   }`
```

| Property | Value |
|---|---|
| Height | **50px** (fixed) |
| Radius | **12px** |
| Padding-x | 16px (`px-4`) |
| Text | 14px, `#0E0E11` |
| Placeholder | `#9CA3AF` |
| Rest bg / border | `#FAFAFB` / `#EAEAEB` |
| Focus bg / border | `#FFFFFF` / `#00A3FF` |
| Focus ring | `2px rgba(0,163,255,0.15)` |
| Error | bg `#FFFFFF`, border `#B81D1F`, ring `rgba(184,29,31,0.15)` |
| Error message | 12px `#B81D1F`, `role="alert"` |
| Labels | **visually hidden** (`sr-only`) — placeholder-led design |

Compound fields (phone with country code) reuse the same box via `flex h-[50px] items-center gap-3 rounded-[12px] border px-4` + `focus-within:` variants.

## 4.9 Navigation styles

### Floating navbar (the signature header)
```
/* shell */
<header class="px-lg pt-lg md:pt-2xl fixed inset-x-0 top-0 z-40">

/* desktop/tablet bar */
bg-interface-surface-default/80 border-interface-outline-default
shadow-[0_2px_15px_0_var(--color-elevation-level-2-color)]
mx-auto hidden w-full max-w-[1200px] items-center justify-between
rounded-md border backdrop-blur-md md:flex
md:px-xl lg:px-2xl py-lg
```
→ **80% opaque white + 16px backdrop blur**, 16px radius, 1px `#EAEAEB`, floats 16px→24px from the top, max 1200px, `z-40`.

| Element | Spec |
|---|---|
| Logo link | `#top`, `aria-label="TESRACT, home"`, focus `outline-offset-4` |
| Nav links | 14px/500 `#4D5562` → hover `#0E0E11` + `rgba(7,9,13,0.05)` bg, 12px radius, `px-ml py-md` |
| Divider | `w-px h-6 bg-interface-outline-default` |
| "Industries" dropdown | 300px panel, `rounded-md`, `animate-modal-pop`, `top-[calc(100%+10px)]`, `shadow-xl`, `z-50`; rows = 32px icon well (`bg-interface-surface-sunken`, `text-text-brand`, `rounded-xs`) + label/desc |
| Mobile bar | same shell, `md:hidden`, `gap-md py-md pl-lg pr-md`; hamburger `size-9 rounded-xs` |
| Mobile drawer | full-screen `bg-interface-surface-canvas`, `z-50`, `role="dialog" aria-modal="true"`; body scroll locked via `overflow:hidden` |

### Header (section-level)
```
<header class="gap-ml md:gap-2xl flex max-w-[780px] flex-col items-center text-center">
  <h2 …/>
  <p class="text-text-subtle text-copy-body-regular md:text-[20px] md:leading-[30px] md:font-medium">…</p>
</header>
```

## 4.10 Sidebar styles

**NOT IMPLEMENTED.** There is no sidebar anywhere in the shipped product.

- No `<aside>` element in any component.
- No nav rail, no collapsible drawer, no persistent left panel.
- The "dashboard" (`DashboardPreview.tsx`) is a **simulated in-card product mock**, containing a decorative icon rail drawn inside the fake app — it is *not* real app navigation and must not be generalised into a sidebar spec.

If a sidebar is required in the target project, it has no precedent here and must be designed fresh against the tokens in this document.

## 4.11 Responsive breakpoints

**No `--breakpoint-*` overrides exist** in `globals.css` → **Tailwind v4 defaults apply**:

| Prefix | rem | px |
|---|---|---|
| `sm` | 40rem | **640px** |
| `md` | 48rem | **768px** |
| `lg` | 64rem | **1024px** |
| `xl` | 80rem | **1280px** |
| `2xl` | 96rem | **1536px** |

**Actual usage distribution:** `md:` **136** · `lg:` **25** · `sm:` **10** · `xl:` **1** · `2xl:` **0**.

→ **`md:` (768px) is the primary breakpoint** for this design. `lg:` refines nav padding & hero size. `sm:` only stacks/unstacks CTA rows and grids. There is effectively a single desktop layout above 768px.

---

# 5. THEME SYSTEM

## 5.1 Dark theme specification

- Declared on **`:root`** in `globals.css` (lines 92–127).
- Canvas `#07090D`, surface `#0E0E11`, raised `#1A1F29`, border `#232A36`/`#374151`.
- Text `#F5F5F5` / `#A8B0BE` / `#7A8496`; brand text `#00A3FF`; primary button `#00A3FF` → hover `#008CE0` → pressed `#0055AA`.
- Elevations: `rgba(0,0,0,0.35)` / `rgba(0,0,0,0.45)`.

**Status: DEFINED BUT OVERRIDDEN.** Because `.light` is hard-coded, the dark values never render as the page theme.

## 5.2 Light theme specification

- Declared on **`.light`** (lines 130–161), applied to `<html>`.
- Canvas `#F6F6F7`, surface `#FFFFFF`, raised `#FFFFFF`, sunken `#EAEAEB`.
- Border `#EAEAEB` / strong `#C9CDD4`.
- Text `#0E0E11` / `#4D5562` / `#6E7684`; brand text `#0055AA`; primary button `#0055AA` → `#003E80` → `#002D5E`.
- Elevations `rgba(7,9,13,0.08)` / `rgba(7,9,13,0.12)`.

**Status: ACTIVE.** This is the shipped appearance.

## 5.3 Theme switching behaviour

**There is none.**

| Mechanism | Present? |
|---|---|
| Toggle UI | ❌ no |
| `classList` mutation | ❌ no (0 matches) |
| `localStorage` / `sessionStorage` | ❌ no (0 matches) |
| `prefers-color-scheme` media query | ❌ no |
| `data-theme` attribute | ❌ no |
| `darkMode` config | ❌ no |

The theme is **statically light** and decided at build time in `layout.tsx`:
```tsx
<html lang="en" className={`light ${geist.variable} ${geistMono.variable} ${dmMono.variable}`}>
```

## 5.4 Theme-specific backgrounds / text / borders

| Element | Light (active) | Dark (`:root`) |
|---|---|---|
| Page canvas | `#F6F6F7` | `#07090D` |
| Card surface | `#FFFFFF` | `#0E0E11` |
| Raised chip | `#FFFFFF` | `#1A1F29` |
| Default border | `#EAEAEB` | `#232A36` |
| Strong border | `#C9CDD4` | `#374151` |
| Primary text | `#0E0E11` | `#F5F5F5` |
| Secondary text | `#4D5562` | `#A8B0BE` |
| Tertiary text | `#6E7684` | `#7A8496` |
| Brand text | `#0055AA` | `#00A3FF` |
| Primary CTA | `#0055AA` | `#00A3FF` |

**Invariant across themes:** `#00A3FF` (accent), `#0055AA`, `#003E80` (brand cores) and all focus rings remain `#00A3FF`.

## 5.5 Theme persistence

**NOT IMPLEMENTED** — nothing is persisted (no storage API touched).

### ⚠️ Dark-section trap for integrators
Because `.light` is global, any *dark* panel must hard-code dark values (the product mockups do this: `bg-[#07090D]`, `bg-[#0E0E11]`, `bg-[#1A1F29]`, text `text-white`). **You cannot rely on `.dark` scoping — it does not exist.** Copy the hard-coded approach or introduce a properly scoped wrapper (new work).

---

# 6. BRAND VISUAL RULES

## 6.1 Overall visual direction

**"Premium fintech-dark control surface, executed in light mode."**

- Near-black/near-white neutrals carrying a single electric blue accent.
- Dense, information-rich product mockups framed by generous whitespace.
- Every hero card is a **live vertical video** (9:16 reels) — motion is the texture.
- Floating, rounded, blurred-glass surfaces rather than hard edges or heavy borders.
- Precision micro-typography: tight tracking on display type, tabular numerals on all data.
- Restraint: **two** gradients total, **zero** decorative illustrations, **zero** stock photography.

## 6.2 Brand personality

| Trait | How it is expressed |
|---|---|
| **Verifiable** | Anti-fraud pipeline is the centrepiece; "only pay for verified views" |
| **Performance-obsessed** | Stats forward (`$10M+`, `165B+`, `460K+`, `2,850+`), tabular numerals |
| **Creator-native** | Real 9:16 clips, platform masks (TikTok/IG/YT/X), Spotify green |
| **Enterprise-credible** | 1200px measured grid, restrained palette, no gimmicks |
| **Calm / technical** | Slow easings, soft glows, `prefers-reduced-motion` honoured |
| **Not playful** | No emoji, no rounded-sticker aesthetic, no bright multi-colour |

## 6.3 Design consistency rules (observed & enforced)

1. **One accent.** `#00A3FF` appears 95×; nothing competes with it.
2. **Accent is for state and emphasis, never for large fills.** Large surfaces are neutral; accent lives in buttons, active borders, focus rings, glows, and single-word highlights.
3. **Every interactive thing gets a 2px `#00A3FF` focus outline** with offset — 18 instances, no exceptions.
4. **Cards are white on `#F6F6F7`** with 1px `#EAEAEB`; hover = blue-tinted border and/or soft blue shadow, rarely a lift.
5. **Radius is semantic** (see §4.1) — pills are full, cards are 12–16px, tiles 8–10px, media 10–18px.
6. **Numbers are always `tabular-nums`.**
7. **Section structure is identical** across all five content sections: centred `<header>` (max 780px) → content — each wrapped in `ScrollReveal`.
8. **Vertical rhythm via the named spacing scale only** — no arbitrary `p-[13px]` in layout (only inside bespoke mockups).
9. **Copy is sentence case**, never Title Case, never ALL CAPS — except the brand name.
10. **No coloured background blocking.** There are no full-bleed coloured sections; all colour comes from small surfaces.

## 6.4 Motion and animation style

**Character:** slow-out, softly-blurred, "physical but calm." Recurring easing curve is **`cubic-bezier(0.22, 1, 0.36, 1)`** (ease-out-quint-ish) — used for every entrance and modal.

| Animation | Duration | Easing | Notes |
|---|---|---|---|
| `hero-enter` | 620ms | cubic-bezier(0.22,1,0.36,1) | opacity 0→1, `translateY 14px→0`, `blur 4px→0`; staggered 40/120/200/280/320ms |
| `modal-pop` | 280ms | cubic-bezier(0.22,1,0.36,1) | `translateY(10px) scale(0.97) blur(3px)` → none |
| `modal-close` | 180ms | cubic-bezier(0.4,0,1,1) | `translateY(6px) scale(0.985) blur(2px)` |
| `float-gentle` | 5.5s | ease-in-out, infinite | `translateY 0 → -6px` |
| `ambient-breathe` | 9s | ease-in-out, infinite | `scale 1→1.06`, `opacity 0.55→0.85` |
| `marquee-scroll` | 26s | linear, infinite | `translateX 0 → -50%` |
| `hub-ripple-wave` | 2.6s | cubic-bezier, infinite | `scale 0.92→1.26`, `opacity 0.65→0` |
| `trust-progress` | 6000ms | linear, forwards | `scaleX 0→1` |
| `chart-draw` | 950ms | cubic-bezier | `stroke-dashoffset 1250→0` |
| `chart-clip-reveal` | 950ms | cubic-bezier | clip-path wipe |
| `chart-dot-pop` | 380ms | cubic-bezier | `scale 0.2→1.15→1` |
| `dash-row-enter` | 420ms | cubic-bezier | `translateY 10px→0` |
| `dash-bar-fill` | 720ms | cubic-bezier | `scaleX`, origin left |
| `ScrollReveal` | 700ms | cubic-bezier(0.22,1,0.36,1) | `translateY 20px→0`, `blur 3px→0`; IO threshold 0.12, `rootMargin 0 0 -30px`; optional `transitionDelay` |
| `AnimatedCounter` | 1100ms | ease-out-cubic `1-(1-p)³` | IO threshold 0.2, triggers once |
| Hover transitions | 150/200/300ms | default/ease | buttons 150–200ms, cards 200–300ms |

**Micro-interactions:** `hover:-translate-y-0.5` (2px lift) · `active:scale-[0.98]` · `active:scale-95` (icon buttons) · logo/nav `transition-colors`.

### Accessibility — mandatory
Every animation is disabled under `@media (prefers-reduced-motion: reduce)`:
```css
animation:none!important; transition:none!important;
```
plus `motion-reduce:transform-none motion-reduce:opacity-100 motion-reduce:blur-none` on `ScrollReveal`, and `motion-safe:animate-pulse` where a pulse is optional. **This behaviour must be preserved.**

## 6.5 Icon style

| Property | Spec |
|---|---|
| Library | **`lucide-react` ^0.511.0** (single dependency) |
| Style | **Outline / stroke**, not filled |
| Default stroke | `1.5` (library default) with `stroke-[2.4]` on check/cross in pills, `2.5` on arrows |
| Sizes | `size-3` (12) · `size-3.5` (14) · **`size-4` (16) — dominant, 48×** · `size-5` (20) · `size-6` (24) · `size-8` (32) · `size-9` (36) · `size-10` (40) · `size-14/16` |
| Colour | Inherits text colour; brand moments use `text-text-brand` or `text-[#00A3FF]` |
| Icon well (behind icon) | `size-8 rounded-xs bg-interface-surface-sunken text-text-brand` |
| Icon-only button | `size-9 rounded-full`, `text-icon-default` → hover `text-text-default` |
| Custom SVG icons | Only platform masks & socials (`SocialIcons.tsx`, `anti-fraud/platform-*.svg`) — brand-accurate platform glyphs, not generic |

**Icons in use (30):** ArrowLeft, ArrowRight, BarChart3, Briefcase, Calendar, Check, CheckCircle2, ChevronDown, ChevronLeft, ChevronRight, Clapperboard, Clock, Eye, Gamepad2, HelpCircle, Home, Info, Loader2, Megaphone, Menu, Music, Plus, Radio, Search, Settings, ShieldCheck, Sparkles, Wallet, X, Zap.

**Rules:** never mix icon sets · never use filled icons for UI affordances · never rotate icons except `ChevronDown` (180° for open state) and `Loader2`/`animate-spin`.

## 6.6 Image treatment

| Type | Treatment |
|---|---|
| **Hero reels** | 9:16 vertical, `object-cover`, `overflow-hidden`, per-card radius 11–15px, dark `#0E0E11` backing, `autoPlay muted loop playsInline preload="metadata"`, poster `jpg` fallback |
| **Product mock media** | `rounded-[18px]`, `bg-[#07090D]`, `shadow-[0_10px_28px_rgba(7,9,13,0.16)]` |
| **Avatars** | `rounded-full`, tiny (`size-8`/`size-9`) |
| **Campaign thumbnails** | 16:9-ish, `object-cover`, 10–13px radius |
| **Platform/social icons** | SVG masks, monochrome, inherit colour |
| **Logo** | Never recoloured, never cropped, 1:1, CSS radius |
| **Filters** | **None.** No grayscale, no duotone, no colour overlays, no blur on photos. Only soft scrims (`to-[rgba(15,13,15,0.72)]`) for legibility of overlaid text. |
| **Optimisation** | `next.config.ts` → `images.unoptimized: true`; raw `<img>` tags (not `next/image`) |
| **Decorative images** | `alt=""` (+ `aria-hidden`) — 117 images on the homepage, all decorative or labelled |

**Hard rule:** no illustrative "results" may be presented as real TESRACT data. Every mock is labelled (`title="Demo preview metric"`, "Interactive Preview", "Reference creator feedback showcase", "Coming Soon").

## 6.7 What must never be changed

1. **The logo artwork.** Both PNGs are hash-pinned. Never regenerate, re-trace, recolour, upscale, or re-round them into a new file.
2. **The spelling `TESRACT`.** Seven letters. Never `TESSARACT` on a rendered surface.
3. **The three brand colours** `#00A3FF` / `#0055AA` / `#003E80`, and the neutral ramps built on `#07090D`, `#0E0E11`, `#1A1F29`, `#F6F6F7`, `#FFFFFF`, `#EAEAEB`.
4. **The fonts.** Geist + Geist Mono (+ DM Mono). No substitution, no fallback-first rendering.
5. **The `cubic-bezier(0.22, 1, 0.36, 1)` easing** and the `prefers-reduced-motion` opt-out.
6. **The named spacing scale** (`--spacing-xs/s/sm/md/ml/lg/xl/2xl/3xl…`) — the design's rhythm depends on these exact values, which differ from Tailwind's defaults.
7. **The radius overrides** (`rounded-xs`=8, `sm`=12, `md`=16, `lg`=20).
8. **The 1200px primary container** and the `px-xl md:px-lg py-5xl md:py-7xl` section rhythm.
9. **The `md:` (768px) breakpoint as the primary layout pivot.**
10. **Focus-visible outlines in `#00A3FF`** — accessibility is part of the brand.
11. **Never introduce orange, coral, pink, peach, magenta, or gold** as brand colour (and retire the existing `#F59E0B` mock-only amber when porting).
12. **Never present illustrative figures as real TESRACT results.**

---

# 7. SOURCE FILE REFERENCES

## 7.1 Where each brand property is defined

| Brand property | Exact source file | Lines / selector |
|---|---|---|
| Font loading & CSS vars | `PHASE-01/src/app/layout.tsx` | 2, 6–21 |
| `<html class="light …">` (theme lock) | `PHASE-01/src/app/layout.tsx` | 38 |
| Body styles (`font-sans antialiased`) | `PHASE-01/src/app/layout.tsx` | 41 |
| Page title / description | `PHASE-01/src/app/layout.tsx` | 24–28 |
| **All colour tokens (dark)** | `PHASE-01/src/app/globals.css` | `:root` L92–127 |
| **All colour tokens (light)** | `PHASE-01/src/app/globals.css` | `.light` L130–161 |
| **Brand palette tokens** | `PHASE-01/src/app/globals.css` | L56–58 |
| Tailwind theme mapping | `PHASE-01/src/app/globals.css` | `@theme inline` L3–89 |
| Font stacks | `PHASE-01/src/app/globals.css` | L4–5 |
| Spacing tokens | `PHASE-01/src/app/globals.css` | L8–40 |
| Radius tokens | `PHASE-01/src/app/globals.css` | L44–52 |
| Typography utility classes | `PHASE-01/src/app/globals.css` | L164–182 |
| All keyframes | `PHASE-01/src/app/globals.css` | L184–283 |
| Animation utilities | `PHASE-01/src/app/globals.css` | L285–330 |
| Reduced-motion block | `PHASE-01/src/app/globals.css` | L332–356 |
| Smooth scroll | `PHASE-01/src/app/globals.css` | L358–360 |
| **Logo components** | `PHASE-01/src/components/landing/TesractLogo.tsx` | `TesractIcon` L12–23, `TesractWordmark` L25–33 |
| Wordmark lockup typography | `TesractLogo.tsx` | L28–30 |
| Nav / header styles | `PHASE-01/src/components/landing/LandingNav.tsx` | L121–232 |
| Industries dropdown | `LandingNav.tsx` | L150–205 |
| Mobile drawer | `LandingNav.tsx` | L236–345 |
| Hero H1 / CTA / spacing | `PHASE-01/src/components/landing/HeroSection.tsx` | L614–690 |
| Hero ambient gradient | `HeroSection.tsx` | L581 |
| Hero hub + halo radii | `HeroSection.tsx` | L852–875, L932–950 |
| Hero bezier/orb SVG | `HeroSection.tsx` | L700–760 |
| Reel card radii/shadow | `HeroSection.tsx` | L787–800 |
| Section shell / H2 pattern | `HowItWorksSection.tsx` L846–852; `AntiFraudSection.tsx` L1251–1258; `ReviewsSection.tsx` L103–113; `FaqSection.tsx` L114–121 | |
| Standard card style | `HowItWorksSection.tsx` | L856–860 |
| Interactive card hover | `ReviewsSection.tsx` | L118 |
| FAQ accordion style | `FaqSection.tsx` | L163–174, L186–200 |
| Button primary (token) | `HeroSection.tsx` L668–675; `LandingModals.tsx` L67–72 | |
| Button primary (accent) | `LandingNav.tsx` L196–203 | |
| Button secondary | `HeroSection.tsx` | L677–684 |
| Input styles | `PHASE-01/src/components/landing/BookCallModal.tsx` | L524–531 (`inputBaseClass`) |
| Modal container | `BookCallModal.tsx` | L552–558 |
| Modal backdrop | `BookCallModal.tsx` | L543–549 |
| Form progress bar | `BookCallModal.tsx` | L606–614 |
| Notice modal | `PHASE-01/src/components/landing/LandingModals.tsx` | L30–78 |
| ScrollReveal / Counter motion | `PHASE-01/src/components/landing/MotionPrimitives.tsx` | L10–45, L62–122 |
| Social icon SVGs | `PHASE-01/src/components/landing/SocialIcons.tsx` | whole file |
| Footer brand presentation | `PHASE-01/src/components/landing/Footer.tsx` | L79–92 |
| Footer card | `Footer.tsx` | L94 |
| Copyright string | `Footer.tsx` | L116 |
| Dashboard chart colours | `DashboardPreview.tsx` | L231–305 |
| Anti-fraud status colours | `AntiFraudSection.tsx` | L822, 871–880, 887 |
| Trust score colours | `AntiFraudTrustSection.tsx` | L545, 574 |
| `images.unoptimized` | `PHASE-01/next.config.ts` | L4–6 |
| Asset hash pins | `PHASE-01/docs/qa-reports/phase-01-sha256-baseline.json` | 101 entries |
| Locked-file inventory | `PHASE-01/docs/architecture/public-view-boundary.md` | L20–46 |
| Font fixtures (build only) | `TESSERACT/local-fonts/` | gitignored |

## 7.2 Complete CSS variable index

**Brand:** `--color-brand-accent` `--color-brand-deep` `--color-brand-navy`

**Surface:** `--interface-surface-canvas` `--interface-surface-default` `--interface-surface-raised` `--interface-surface-sunken` `--interface-surface-highlighted` `--interface-surface-reversed` `--interface-surface-scrim`
*(Tailwind aliases: `--color-interface-surface-*`)*

**Outline:** `--interface-outline-default` `--interface-outline-strong` `--interface-outline-reversed`
*(aliases: `--color-interface-outline-*`)*

**Text:** `--text-default` `--text-subtle` `--text-ghost` `--text-reversed` `--text-brand` `--text-positive` `--text-negative` `--text-warning` `--color-text-on-color`
*(aliases: `--color-text-*`)*

**Icon:** `--icon-default` `--icon-highlighted` `--icon-selected` `--icon-brand` `--icon-positive` `--icon-negative` `--icon-warning` `--color-logo-fill`

**Interactive:** `--interactive-primary-default` `--interactive-primary-hover` `--interactive-primary-pressed` `--interactive-secondary-bg-hover` `--interactive-secondary-outline-default` `--interactive-secondary-outline-hover` `--interactive-focus-ring`
**Button aliases:** `--color-button-primary-default` `--color-button-primary-hover` `--color-button-primary-pressed` `--color-button-primary-label` `--color-button-primary-icon` `--color-button-focus-ring`

**Toggle group:** `--color-toggle-group-bg` `--color-toggle-group-outline` `--color-toggle-group-item-bg-selected` `--color-toggle-group-item-text-default` `--color-toggle-group-item-text-selected`

**Elevation:** `--elevation-level-1` `--elevation-level-2` → `--color-elevation-level-1-color` `--color-elevation-level-2-color`

**Spacing:** `--spacing-xxs` `--spacing-xs` `--spacing-s` `--spacing-sm` `--spacing-md` `--spacing-mml` `--spacing-ml` `--spacing-lg` `--spacing-xl` `--spacing-2xl` `--spacing-3xl` `--spacing-4xl` `--spacing-5xl` `--spacing-6xl` `--spacing-7xl`

**Radius:** `--radius-xs` `--radius-xsm` `--radius-sm` `--radius-md` `--radius-lg` `--radius-full` `--radius-toggle-group-radius` `--radius-toggle-group-item-radius` `--radius-faq-accordion-radius`

**Fonts:** `--font-sans` `--font-mono` `--font-geist` `--font-geist-mono` `--font-dm-mono`

---

# 8. STRUCTURED TOKEN SUMMARY (machine-readable)

```json
{
  "brand": {
    "name": "TESRACT",
    "nameSpelling": "T-E-S-R-A-C-T",
    "nameCasing": "UPPERCASE",
    "tagline": "Clipping Campaign Platform",
    "description": "Launch clipping, music and UGC campaigns. Track every post. Only pay for verified views. All in one place.",
    "copyright": "© 2026 TESRACT. All rights reserved.",
    "palette": {
      "accent":    { "hex": "#00A3FF", "rgb": "rgb(0,163,255)",   "token": "--color-brand-accent" },
      "deep":      { "hex": "#0055AA", "rgb": "rgb(0,85,170)",    "token": "--color-brand-deep" },
      "navy":      { "hex": "#003E80", "rgb": "rgb(0,62,128)",    "token": "--color-brand-navy" },
      "pressed":   { "hex": "#002D5E", "rgb": "rgb(0,45,94)" },
      "hoverDark": { "hex": "#008CE0", "rgb": "rgb(0,140,224)" }
    }
  },
  "logo": {
    "mark": {
      "path": "/landing/tesract-logo.png",
      "file": "PHASE-01/public/landing/tesract-logo.png",
      "width": 635, "height": 635, "ratio": 1.0,
      "format": "PNG RGBA 8-bit", "bytes": 398243,
      "sha256": "9a39dca6dbbd5b94b8877f640a523863508add1213cdf8f53aff30bc43b14d85",
      "corners": "square (CSS radius required)"
    },
    "icon": {
      "path": "/landing/tesract-icon-square.png",
      "file": "PHASE-01/public/landing/tesract-icon-square.png",
      "width": 2048, "height": 2048, "ratio": 1.0,
      "format": "PNG RGBA 8-bit", "bytes": 2792105,
      "sha256": "3fb9d227be5d1febdfbfa987714fc365f9c25b8a1f0dc3aaa3cf8061b1a5f1db",
      "corners": "20% radius baked in"
    },
    "wordmarkSvgUnused": {
      "path": "/landing/tesract-wordmark.svg",
      "sha256": "18d60b96aca6b4b308ddc938507af73169b9e9a2b36f0dd14df63a4eea7b4b66",
      "note": "NOT referenced by any component; vector <text>, not traced artwork"
    },
    "lockup": {
      "iconSize": "38px", "iconRadius": "8px", "gap": "10px",
      "textSize": "20px", "textWeight": 800, "tracking": "-0.035em",
      "colorToken": "--text-default"
    },
    "placements": {
      "nav":    "38px lockup, left of floating navbar",
      "hero":   "92px desktop / 58px mobile, centred in white tile",
      "footer": "64px mobile → 80px desktop, centred above wordmark"
    },
    "favicon": null,
    "faviconNote": "DOES NOT EXIST — /favicon.ico returns HTTP 404; no icon metadata",
    "rules": [
      "Never redraw/recolour/regenerate the artwork",
      "Always 1:1 aspect ratio",
      "Radius via CSS when using the 635px asset",
      "Wordmark is live text, never an image",
      "No icon substitution"
    ]
  },
  "typography": {
    "families": {
      "sans": { "name": "Geist", "var": "--font-geist", "weights": "100-900", "usage": "everything" },
      "mono": { "name": "Geist Mono", "var": "--font-geist-mono", "weights": "100-900", "usage": "declared, unused" },
      "mono2": { "name": "DM Mono", "var": "--font-dm-mono", "weights": "400,500", "usage": "declared, unused" }
    },
    "stacks": {
      "sans": "var(--font-geist), -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', 'Noto Sans', Arial, sans-serif",
      "mono": "var(--font-geist-mono), var(--font-dm-mono), ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
    },
    "weightsUsed": { "medium": 500, "semibold": 600, "bold": 700, "extrabold": 800 },
    "scale": {
      "heroH1":  { "mobile": "min(40px, calc((100vw-32px)/9))", "md": "58px/1.06", "lg": "68px", "weight": 700, "tracking": "-0.035em" },
      "sectionH2": { "mobile": "32px/1.3", "md": "48px/1.3", "weight": 700, "tracking": "-0.03em" },
      "h3": { "mobile": "20px/28px", "md": "24px/36px", "weight": 700, "tracking": "-0.02em" },
      "h4": { "size": "20px", "lineHeight": "28px", "weight": 700, "tracking": "-0.015em" },
      "h5": { "size": "18px", "lineHeight": "26px", "weight": 700 },
      "h6": { "size": "16px", "lineHeight": "24px", "weight": 700 },
      "body": { "size": "16px", "lineHeight": "24px", "weight": 400 },
      "bodyStrong": { "size": "16px", "lineHeight": "24px", "weight": 500 },
      "bodySm": { "size": "14px", "lineHeight": "20px", "weight": 400 },
      "bodySmStrong": { "size": "14px", "lineHeight": "20px", "weight": 500 },
      "caption": { "size": "12px", "lineHeight": "16px", "weight": 400 },
      "label": { "size": "12px", "lineHeight": "16px", "weight": 500 },
      "lead": { "mobile": "16px/24px", "md": "20px/30px", "weight": 500 }
    }
  },
  "color": {
    "activeTheme": "light",
    "light": {
      "surface": {
        "canvas": "#F6F6F7", "default": "#FFFFFF", "raised": "#FFFFFF",
        "sunken": "#EAEAEB", "highlighted": "rgba(7,9,13,0.04)",
        "reversed": "#0E0E11", "scrim": "rgba(7,9,13,0.55)"
      },
      "outline": { "default": "#EAEAEB", "strong": "#C9CDD4", "reversed": "#0E0E11" },
      "text": {
        "default": "#0E0E11", "subtle": "#4D5562", "ghost": "#6E7684",
        "reversed": "#F6F6F7", "brand": "#0055AA",
        "positive": "#007A45", "negative": "#B81D1F", "warning": "#967141",
        "onColor": "#FFFFFF"
      },
      "icon": {
        "default": "#6E7684", "highlighted": "#4D5562", "selected": "#0E0E11",
        "brand": "#0055AA", "positive": "#007A45",
        "negative": "#B81D1F", "warning": "#967141"
      },
      "interactive": {
        "primary": "#0055AA", "primaryHover": "#003E80", "primaryPressed": "#002D5E",
        "secondaryBgHover": "rgba(7,9,13,0.05)",
        "secondaryOutline": "#D2D5DB", "secondaryOutlineHover": "#9CA3AF",
        "focusRing": "#00A3FF"
      },
      "elevation": { "level1": "rgba(7,9,13,0.08)", "level2": "rgba(7,9,13,0.12)" }
    },
    "dark": {
      "surface": {
        "canvas": "#07090D", "default": "#0E0E11", "raised": "#1A1F29",
        "sunken": "#07090D", "highlighted": "rgba(255,255,255,0.05)",
        "reversed": "#F6F6F7", "scrim": "rgba(7,9,13,0.85)"
      },
      "outline": { "default": "#232A36", "strong": "#374151", "reversed": "#F6F6F7" },
      "text": {
        "default": "#F5F5F5", "subtle": "#A8B0BE", "ghost": "#7A8496",
        "reversed": "#0E0E11", "brand": "#00A3FF",
        "positive": "#3DDC97", "negative": "#F07C7D", "warning": "#FABD6D"
      },
      "interactive": {
        "primary": "#00A3FF", "primaryHover": "#008CE0", "primaryPressed": "#0055AA",
        "secondaryBgHover": "rgba(255,255,255,0.06)",
        "secondaryOutline": "#374151", "secondaryOutlineHover": "#4B5563",
        "focusRing": "#00A3FF"
      },
      "elevation": { "level1": "rgba(0,0,0,0.35)", "level2": "rgba(0,0,0,0.45)" }
    },
    "status": {
      "success": "#007A45", "successBright": "#10B981",
      "danger": "#DC2626", "dangerText": "#B81D1F",
      "warning": "#967141", "warningAmberProhibited": "#F59E0B"
    },
    "thirdParty": {
      "spotify": "#1ED760", "discord": "#5865F2",
      "trustpilot": "#00995F"
    },
    "chartSeries": ["#6366F1", "#0284C7", "#0D9488"],
    "neutralExtension": ["#FAFAFB", "#F5F5F6", "#ECECEF", "#9CA3AF", "#D2D5DB"],
    "gradients": {
      "heroAmbient": "radial-gradient(ellipse at center, rgba(0,163,255,0.14) 0%, rgba(0,85,170,0.06) 42%, transparent 72%)",
      "tileFill": "linear-gradient(to bottom right, #00A3FF, #0055AA)"
    }
  },
  "designSystem": {
    "radius": {
      "none": "0", "bare": "4px", "xs": "8px", "xsm": "10px",
      "sm": "12px", "md": "16px", "lg": "20px", "xl": "12px", "xxl": "16px",
      "full": "9999px", "modal": "24px", "heroHub": "56px", "mediaTile": "18px"
    },
    "spacing": {
      "xxs": "1px", "xs": "2px", "s": "4px", "sm": "6px", "md": "8px",
      "mml": "10px", "ml": "12px", "lg": "16px", "xl": "20px",
      "2xl": "24px", "3xl": "32px", "4xl": "40px",
      "5xl": "48px", "6xl": "56px", "7xl": "64px"
    },
    "containers": {
      "primary": "1200px", "textColumn": "780px", "wideText": "809px",
      "faq": "960px", "heroCopy": "580px", "noticeModal": "440px",
      "contactModal": "1120x760px", "mobileHero": "390px"
    },
    "sectionRhythm": "px-xl md:px-lg py-5xl md:py-7xl",
    "breakpoints": {
      "sm": "640px", "md": "768px", "lg": "1024px", "xl": "1280px", "2xl": "1536px",
      "primary": "md"
    },
    "shadows": {
      "card": "0 4px 12px 0 rgba(7,9,13,0.08)",
      "nav": "0 2px 15px 0 rgba(7,9,13,0.12)",
      "modal": "0 24px 80px rgba(7,9,13,0.30)",
      "buttonRest": "0 1px 2px rgba(0,163,255,0.22)",
      "buttonHover": "0 4px 20px rgba(0,163,255,0.38)",
      "hubGlow": "0 16px 42px 0 rgba(0,163,255,0.36)",
      "cardHoverGlow": "0 12px 28px rgba(0,163,255,0.08)"
    },
    "focusRing": { "width": "2px", "color": "#00A3FF", "offset": "2px", "destructiveColor": "#0055AA" },
    "inputs": {
      "height": "50px", "radius": "12px", "paddingX": "16px",
      "fontSize": "14px", "textColor": "#0E0E11", "placeholder": "#9CA3AF",
      "restBg": "#FAFAFB", "restBorder": "#EAEAEB",
      "focusBg": "#FFFFFF", "focusBorder": "#00A3FF", "focusRing": "rgba(0,163,255,0.15)",
      "errorBorder": "#B81D1F", "errorRing": "rgba(184,29,31,0.15)",
      "labelStyle": "sr-only"
    },
    "motion": {
      "primaryEasing": "cubic-bezier(0.22, 1, 0.36, 1)",
      "closeEasing": "cubic-bezier(0.4, 0, 1, 1)",
      "durations": { "micro": "150ms", "fast": "180ms", "base": "200ms", "card": "300ms", "reveal": "700ms" },
      "heroEnter": "620ms",
      "modalPop": "280ms",
      "reducedMotion": "all animations disabled via @media (prefers-reduced-motion: reduce)"
    },
    "icons": {
      "library": "lucide-react@^0.511.0",
      "style": "outline/stroke",
      "defaultStroke": 1.5,
      "sizes": ["12px", "14px", "16px", "20px", "24px", "32px", "36px", "40px"],
      "dominantSize": "16px",
      "count": 30
    }
  },
  "theme": {
    "mode": "light-only",
    "implementation": "className='light' hard-coded on <html>",
    "switcher": false,
    "persistence": false,
    "prefersColorScheme": false,
    "darkTokensDefined": true,
    "darkTokensActive": false
  }
}
```

---

# 9. ASSET PATH MANIFEST

## 9.1 Brand-critical assets (hash-pinned)

| Asset | Path (served) | File path | SHA-256 |
|---|---|---|---|
| Logo (pristine) | `/landing/tesract-logo.png` | `PHASE-01/public/landing/tesract-logo.png` | `9a39dca6…3b14d85` |
| Icon (pre-rounded) | `/landing/tesract-icon-square.png` | `PHASE-01/public/landing/tesract-icon-square.png` | `3fb9d227…a5f1db` |
| Wordmark SVG (unused) | `/landing/tesract-wordmark.svg` | `PHASE-01/public/landing/tesract-wordmark.svg` | `18d60b96…b7b4b66` |
| Stat badge | `/landing/stat-badge.svg` | `PHASE-01/public/landing/stat-badge.svg` | `bb6be699…ca7ce5` |
| Platform glyphs | `/landing/how-it-works-platforms.svg` | `PHASE-01/public/landing/how-it-works-platforms.svg` | `66c19207…66c9cb1` |

## 9.2 Supporting asset directories

| Directory | Contents | Count |
|---|---|---|
| `PHASE-01/public/landing/hero-videos/` | 42 poster `.jpg` + 10 `.mp4` reels (`post-25…post-103`; **`post-56` does not exist**) | 52 |
| `PHASE-01/public/landing/campaigns/` | 7 campaign thumbnails (`.jpg`) | 7 |
| `PHASE-01/public/landing/anti-fraud/` | 8 avatars + 4 platform masks + `refresh.svg` | 13 |
| `PHASE-01/public/landing/anti-fraud/trust/` | 6 campaign stills + `cursor.svg` + `shield.svg` | 8 |
| `PHASE-01/public/landing/` (root) | 5 brand SVGs/PNGs | 5 |
| **Total `public/`** | | **84** |

> Valid `post-` IDs: `25, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 52, 53, 57, 58, 61, 66, 68, 71, 73, 75, 78, 82, 84, 94, 95, 99, 101, 103`.

## 9.3 Font assets

| Asset | Path | Bytes |
|---|---|---|
| Geist variable (woff2) | `TESSERACT/local-fonts/Geist-Variable.woff2` | 69,912 |
| Geist variable (ttf) | `TESSERACT/local-fonts/Geist-Variable.ttf` | 169,056 |
| Geist Mono variable (woff2) | `TESSERACT/local-fonts/GeistMono-Variable.woff2` | 71,248 |
| Geist Mono variable (ttf) | `TESSERACT/local-fonts/GeistMono-Variable.ttf` | 171,200 |
| DM Mono 400 | `TESSERACT/local-fonts/DMMono-400.woff2` | 14,820 |
| DM Mono 500 | `TESSERACT/local-fonts/DMMono-500.woff2` | 14,988 |

> These live in a **gitignored** `TESSERACT/` working directory — they are build fixtures, not shipped repo content. Runtime fonts are `next/font`-optimised into `.next/static/media/*.woff2`.

---

# 10. INTEGRATION NOTES FOR THE TARGET PROJECT

1. **Set the brand name to `TESRACT`.** Not TESSARACT.
2. **Recreate the spacing scale verbatim** before writing any markup — `gap-md` must be 8px, not 16px.
3. **Override the radius names** (`xs`=8, `sm`=12, `md`=16, `lg`=20) or every corner will be wrong.
4. **Decide the theme up front.** The reference is light-only with `#F6F6F7`/`#FFFFFF`. If dark is needed, use the `:root` dark values and add a real switcher — there is no precedent to copy.
5. **Pick one primary-button treatment** (`#00A3FF` accent as in the nav, or `#0055AA` token as in the hero) and be consistent; this document flags both because both shipped.
6. **Copy the two gradients only.** Do not invent new ones.
7. **Ship the logo PNGs untouched.** They are hash-pinned.
8. **Drop `#F59E0B`** — treat it as an artifact, not a brand colour.
9. **Never** put `TESSARACT` in a UI string.
10. **Do not add a favicon derived from anything but the supplied icon** — and note none exists today, so this is net-new work.

---

# 11. EXTRACTION COMPLETENESS CONFIRMATION

## 11.1 What was inspected

| Area | Coverage |
|---|---|
| `PHASE-01/src/app/` | 100% — `globals.css` (386 lines), `layout.tsx`, `page.tsx` |
| `PHASE-01/src/components/landing/` | 100% — all 14 components (9,059 lines total) |
| `PHASE-01/public/` | 100% — all 84 files enumerated, 5 brand assets hashed |
| `PHASE-01/docs/` | boundary, ADR, phase docs, QA baseline |
| Config | `package.json`, `next.config.ts`, `tsconfig.json`, `postcss.config.mjs`, `eslint.config.mjs` |
| Repo root | `README.md`, `AGENTS.md`, `.gitignore`, CI workflow |
| Build output | compiled CSS (radius verification), emitted font faces |
| Live server | `GET /` (title, 200), `GET /favicon.ico` (404) |

## 11.2 Extraction checklist — status

| # | Requested item | Status |
|---|---|---|
| 1 | Exact brand name and spelling | ✅ `TESRACT` (+ spelling-discrepancy warning) |
| 1 | Official logo & original asset paths | ✅ 3 assets, absolute paths + SHA-256 |
| 1 | Logo variations & usage | ✅ 3 compositions, all call sites |
| 1 | Brand icon and favicon | ✅ icon documented; **favicon: does not exist** |
| 1 | Logo dimensions, proportions, placement | ✅ exact px, 1:1 locked |
| 1 | Rules for unmodified logo use | ✅ 9 rules |
| 2 | Primary / secondary / accent colours | ✅ 3 brand + full semantic set |
| 2 | Background / dark / light colours | ✅ both themes, complete |
| 2 | Text / border colours | ✅ |
| 2 | Hover / active / focus states | ✅ full table |
| 2 | Gradients | ✅ exactly 2 (+3 non-brand) |
| 2 | HEX, RGB, opacity values | ✅ all converted |
| 3 | Font families | ✅ Geist / Geist Mono / DM Mono |
| 3 | Font file paths | ✅ build output + fixtures |
| 3 | Weights / headings / body / buttons | ✅ |
| 3 | Letter spacing / line heights / sizes / responsive | ✅ |
| 4 | Border radius | ✅ **compiled values verified** |
| 4 | Shadows / glow | ✅ 40+ exact strings |
| 4 | Spacing system | ✅ custom named scale |
| 4 | Container widths | ✅ 9 containers |
| 4 | Button / card / input styles | ✅ exact class strings |
| 4 | Navigation / header styles | ✅ |
| 4 | **Sidebar styles** | ✅ **reported as NOT IMPLEMENTED** |
| 4 | Responsive breakpoints | ✅ Tailwind defaults + usage distribution |
| 5 | Dark / light specs | ✅ |
| 5 | Theme switching behaviour | ✅ **none exists** |
| 5 | Theme persistence | ✅ **none exists** |
| 6 | Visual direction / personality | ✅ |
| 6 | Consistency rules / motion / icons / imagery | ✅ |
| 6 | What must never change | ✅ 12 rules |
| 7 | Source file references | ✅ per-property table |
| 7 | CSS variable names | ✅ full index |

## 11.3 Honest gaps — what genuinely does **not** exist

Documented rather than invented:

1. **No favicon** — `/favicon.ico` → 404.
2. **No Open Graph / Twitter card image.**
3. **No sidebar** — no `<aside>`, no nav rail.
4. **No theme switcher or persistence.**
5. **No dark-mode variants** of logo, icons, or imagery.
6. **No monochrome/reversed logo.** Only the full-colour glass diamond.
7. **No official wordmark asset** — the SVG present is unused vector text, not the brand wordmark.
8. **No font-mono usage** despite the token existing.
9. **No `2xl` breakpoint usage** (`2xl:` = 0 occurrences).
10. **No design-tokens export file** (no Figma/JSON/SCSS token artefact) — `globals.css` *is* the token source.
11. **One prohibited-family colour already exists** — `#F59E0B` (amber), mock-only (see §2.6).

## 11.4 State guarantee

This was a **read-only** extraction.

```
git status --porcelain   → (empty)
git diff HEAD --stat     → (empty)
HEAD                     → acb57f3 "Release: TESSARACT Public Website v1 — Final Approved Version"
tag public-website-v1-locked → acb57f3157aa9cb2f70668c3d09561b3532ce55a (= HEAD)
```

- **Zero** existing files modified.
- **Zero** existing files deleted, renamed, or moved.
- **Zero** website code, styling, asset, or config changes.
- **Zero** commits, pushes, or merges.
- The only filesystem change is the **addition** of this document (and its `.md` companion) at the repository root, outside the locked `PHASE-01/` boundary.

---

**END OF EXTRACTION — COMPLETE.**
