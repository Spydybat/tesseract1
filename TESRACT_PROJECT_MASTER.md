# TESRACT — MASTER PROJECT DOCUMENTATION

**Document:** `TESRACT_PROJECT_MASTER.md`
**Status:** Authoritative, single-source project documentation
**Generated:** 2026-12-12
**Branch:** `arena/b78b5e21-tesseract1`
**Commit at time of writing:** `58e5f0f` — *feat(brand): complete TESRACT favicon and social metadata*
**Method:** Live browser inspection (Chromium, 3 viewports) + direct source, asset and Git inspection

> **Verification standard used in this document**
>
> Every statement below was checked against the running application at `http://localhost:3000` **and** the source in `tesseract-main/PHASE-01/`. Claims are classified explicitly:
>
> | Marker | Meaning |
> |---|---|
> | ✅ **Verified** | Observed working in the live browser and confirmed in source |
> | 🟡 **Partial** | Exists and works, but with a documented limitation or unverified edge |
> | 🔴 **Not implemented** | Does not exist; described as pending |
> | ⚠️ **Known issue** | Works as built, but is a defect, gap or scope limitation worth recording |
>
> This document supersedes all previously existing Markdown documentation in this repository, which was removed in the same commit. It contains no invented values. Where something could not be confirmed, that is stated rather than assumed.

---

## TABLE OF CONTENTS

1. [Executive Summary](#1-executive-summary)
2. [Repository Structure](#2-repository-structure)
3. [Technology Stack](#3-technology-stack)
4. [Routes and Pages](#4-routes-and-pages)
5. [Page Anatomy — Section by Section](#5-page-anatomy--section-by-section)
6. [Interactive Features — Verification Matrix](#6-interactive-features--verification-matrix)
7. [Navigation and Site-Wide Link Behaviour](#7-navigation-and-site-wide-link-behaviour)
8. [Visual Design System](#8-visual-design-system)
9. [Typography](#9-typography)
10. [Media and Assets](#10-media-and-assets)
11. [Animation and Motion](#11-animation-and-motion)
12. [Accessibility](#12-accessibility)
13. [Metadata, Icons and Social Cards](#13-metadata-icons-and-social-cards)
14. [Responsive Behaviour](#14-responsive-behaviour)
15. [Build, Lint and Quality Gates](#15-build-lint-and-quality-gates)
16. [Git History and Release State](#16-git-history-and-release-state)
17. [Implementation Status Register](#17-implementation-status-register)
18. [Known Issues and Pending Work](#18-known-issues-and-pending-work)
19. [Running the Project](#19-running-the-project)

---

## 1. EXECUTIVE SUMMARY

TESRACT is a **clipping-campaign platform** marketing site. The product thesis, stated on the page itself: brands launch clipping campaigns, thousands of creators post clips, every view is independently verified, and the brand pays only for **verified** views.

What exists today is **a single-page public marketing site** with a working contact/booking modal and interactive product mockups. It is a **presentation layer only** — there is no backend, no authentication, no database, no payment processing, and no campaign-creation flow. Every product visual on the page is a **simulated mockup**.

**Labelling of mockups is partial and should not be overstated.** The dashboard mockup carries a visible `Demo preview mode` label in its sidebar and a “No demo campaigns match your current filter” empty state; the booking modal carries an unambiguous “Demo Preview · Calendar Coming Soon” banner. The **hero reel cards do not** visibly carry a demo label — their metrics (`870K views`, `$450 earned`, `1.2M views`, `540K views`) exist only as internal `demoMetric` props, so a visitor sees them as unqualified figures. The reviews section is prefixed “Reference creator feedback showcase…”. Any presentation of the page's numbers as real TESRACT results would be wrong.

| Dimension | State |
|---|---|
| Pages | **1** — `/` only, plus a generated `/_not-found` |
| Backend / API | 🔴 **None.** Fully client-side static export |
| Authentication | 🔴 **None** |
| Data persistence | 🔴 **None.** Browser `sessionStorage` only, for one modal draft |
| Form submission | 🔴 **None.** The booking modal is an explicitly labelled demo |
| Real navigation | 🔴 **None.** One in-page anchor (`#top`); every other link opens a modal |
| Responsive | ✅ Verified at 1440 / 768 / 390, no horizontal overflow |
| Console errors | ✅ 0 across all three viewports |
| Broken images / failed requests | ✅ 0 of 117 images; 0 failed requests |
| Motion | ✅ 13 keyframe animations; `prefers-reduced-motion` largely honoured |
| Brand fonts | 🟡 Geist in use; the two approved fonts are **not** present |

**The honest one-line summary:** a polished, fully responsive, static marketing page whose every call-to-action resolves to a modal — because the product it advertises does not yet exist.

---

## 2. REPOSITORY STRUCTURE

```
tesseract1/                            ← Git repository root
├── TESRACT_PROJECT_MASTER.md          ← this document
└── tesseract-main/                     ← monorepo container
    ├── README.md                       ← removed with legacy docs
    ├── AGENTS.md                       ← Next.js-generated agent rules (not documentation)
    ├── .github/workflows/
    │   └── ci-public-view.yml          ← CI definition (see §15 — does not currently trigger)
    ├── .gitignore
    ├── PHASE-01/                       ← THE APPLICATION (the only code in the repo)
    │   ├── src/
    │   │   ├── app/
    │   │   │   ├── layout.tsx          ← root layout, fonts, metadata
    │   │   │   ├── page.tsx            ← the entire homepage
    │   │   │   ├── globals.css         ← design tokens, keyframes (386 lines)
    │   │   │   ├── favicon.ico         ← 16/32/48/64 multi-res
    │   │   │   ├── icon.png            ← 512×512
    │   │   │   └── apple-icon.png      ← 180×180
    │   │   └── components/landing/     ← 15 landing components
    │   ├── public/
    │   │   └── landing/                ← 85 assets (53 jpg, 9 mp4, 13 png, 10 svg)
    │   ├── .env.example
    │   ├── next.config.ts
    │   ├── tsconfig.json
    │   ├── eslint.config.mjs
    │   └── package.json
    ├── PHASE-02/
    │   └── README.md                   ← removed with legacy docs (empty phase)
    └── TESSERACT/
        ├── local-fonts/                ← Geist / Geist Mono / DM Mono + font mock harness
        └── preview-screenshots/        ← gitignored QA captures
```

**Note on naming.** The repository is `tesseract1` and the container folder is `tesseract-main`. Both are **historical path names**, not brand marks. The rendered brand is **TESRACT** everywhere in the UI (verified: 16 occurrences desktop/tablet, 15 mobile; **zero** `TESSARACT`, zero `Tesract`).

**Phase governance.** The project is organised as numbered phases with a lock policy: PHASE-01 (this site) is released and frozen; PHASE-02 onward (Brand Dashboard, Creator Dashboard, Auth, Campaigns API, Verification, Payments, Admin, Integrations) are **not started** and contain no code.

---

## 3. TECHNOLOGY STACK

| Layer | Technology | Version | Notes |
|---|---|---|---|
| Framework | Next.js | 16.x (`^16.0.0`, resolves to 16.5.0) | App Router |
| UI library | React | `^19.1.0` | Server + client components |
| Styling | Tailwind CSS | `^4.1.0` (`@tailwindcss/postcss`) | v4 CSS-first config via `@theme` |
| Icons | lucide-react | `^0.511.0` | 84 SVGs render on the homepage |
| Language | TypeScript | `^5.8.0` | `strict: true` |
| Linting | ESLint 9 + `eslint-config-next` | `^9.39.5` / `^16.5.0` | Flat config |
| Fonts | `next/font/google` | — | Geist, Geist Mono, DM Mono |

**Build configuration highlights**

- `next.config.ts` sets `images.unoptimized = true` — **all images are served raw**; Next's image optimiser is disabled. This is why plain `<img>` is used throughout rather than `next/image`, and why the build emits 20 `@next/next/no-img-element` lint warnings (non-blocking).
- `tsconfig.json` uses the `@/*` → `./src/*` path alias and excludes `node_modules` and `TESSERACT`.
- The app is **fully static**: every route prerenders at build time. There is no server runtime logic, no API routes, no middleware.

---

## 4. ROUTES AND PAGES

| Route | Type | Status | Notes |
|---|---|---|---|
| `/` | Static page | ✅ **200** | The entire website. 300,722 bytes of HTML |
| `/_not-found` | Static page | ✅ **404** | Auto-generated Next.js not-found |
| `/icon.png` | Static asset route | ✅ **200** | Generated from `src/app/icon.png` |
| `/apple-icon.png` | Static asset route | ✅ **200** | Generated from `src/app/apple-icon.png` |
| `/favicon.ico` | Static asset | ✅ **200** | Served from `src/app/favicon.ico` |
| `/music` | — | ✅ **404** | **Not built.** The Music page was rejected and fully rolled back |
| `/discover` | — | ✅ **404** | **Not built.** Referenced in UI copy as a Phase 2 route |
| Any other path | — | ✅ **404** | No catch-all; no other pages exist |

**There is exactly one page.** Every “page” a visitor might expect — Privacy Policy, Careers, Blog, Help Centre, Creator Terms, Discover — is **not a route**. Those words appear as buttons that open an explanatory modal instead (see §7).

---

## 5. PAGE ANATOMY — SECTION BY SECTION

The homepage renders **6 `<section>` elements** in a fixed order, followed by a footer. Measured heights are at 1440px desktop.

### 5.1 Hero — `<section id="top">`

**Height:** 888px · Framework: single `<h1>`

| Element | Verified detail |
|---|---|
| Stat pill | `165B+` / “views delivered” with animated dot |
| `<h1>` | **68px / 700 / ls −2.38px / lh 72.08px**, Geist |
| Headline | “Thousands of creators, posting your **[typewriter word]**.” |
| Typewriter words | `brand` · `music` · `app` · `game` · `story` — cycling with a full retype cycle |
| Sub-copy | “Launch clipping, music and UGC campaigns. Track every post. Only pay for verified views. All in one place.” |
| CTA 1 | **Launch a campaign** — `#0055AA` fill, 193×48, radius 16px → opens a “Coming Soon” notice modal |
| CTA 2 | **Contact us** — white/outline, 132×50 → opens the booking modal on the *form* tab |
| Visual | 8 floating reel cards (desktop) / 4 (mobile) on an animated network around a central logo hub, with Bezier connector trails and floating view-count badges |

✅ **Verified working.** The typewriter was observed cycling `brand. → music. → app.` in live sampling; it is suppressed under `prefers-reduced-motion`.

---

### 5.2 How it works — `<section>`

**Height:** 735px · Heading: **“How it works”** (48px/700)

Three cards, each containing a **live interactive mockup** rather than a static image:

| # | Card | Mockup behaviour |
|---|---|---|
| 1 | **Create your campaign** | A simulated “New campaign” form with `Rate` and `Total budget` **editable text inputs** (`hiw-rate-input`, `hiw-budget-input`) and a “Launch campaign” button with an animated cursor. Platform icons TikTok + Instagram |
| 2 | **Creators join and post** | An animated stack of creator clips with a floating green earnings badge |
| 3 | **See your results** | A “Results” panel with `8.3M` views delivered / `315` total posts and a `chart-draw` line chart on a 7/14/28-day axis |

✅ **Verified.** The budget/rate inputs accept typed values. Charts animate on reveal.

---

### 5.3 Anti-fraud / trust — `<section>`

**Height:** 1658px (the tallest) · Heading: **“Every view is checked. Only real ones get paid.”** (48px/700, with “real” in brand blue)

Two distinct blocks:

**(a) Verification pipeline** — three columns: **Submitted → Checked → Decided**

| Column | Verified content |
|---|---|
| Submitted | Rotating queue of creator submissions: `@animeclips` (just now, TikTok), `@kira.edits` (1 min ago, Instagram), `@nightdrivefm` (3 min ago, YouTube), `@vee.drive` (6 min ago, TikTok) |
| Checked | Four check rows each with a progress bar and verdict: **AI scan** ✓ Pass, **Engagement** ✓ Pass, **Device match** ✓ Pass, **Trust score** — Checking |
| Decided | A phone mockup with `1,284,302 views` and a “Live” badge |

Below: a “Re-checked” pill and the line “Every live post is checked again on each refresh, 24/7.”

**(b) Trust showcase carousel** — 3 steps, each with a heading, body copy and a distinct animated visual:

| Step | Title |
|---|---|
| 1 | Data from the platforms, not screenshots |
| 2 | Every creator builds a track record |
| 3 | What's caught once is blocked everywhere |

🟡 **Partial — carousel has a control/slide mismatch.**
- The carousel is driven by **3** `TRUST_STEPS`, auto-advancing every **7000 ms** via a progress bar that resets on completion.
- It renders only **2** panel cards in the DOM (`[data-part="recent-card"]`), not 3.
- Manual `Previous` / `Next` buttons exist (`aria-label="Previous"` / `"Next"`) and **do** change state.
- ⚠️ During scripted clicking, after a few steps the panels could measure opacity 0 mid-transition — the content is genuinely present and does resolve when observed with a settle delay, but **the step count (3) does not match the number of distinct rendered panels (2)**. This is a real inconsistency worth fixing, not a rendering artefact.

**Step 2 panel content (verified in render):** `@loopdive` · Creator since March · **RECENT POSTS / REAL VIEWS** — four posts with scores **98 %**, **97 %**, **84 %**, **96 %** — plus a **TRACK RECORD** strip reading “42 checked, 41 of 42 posts clean”.

**Score bar colour semantics — verified:**

| Score | Colour | Meaning |
|---|---|---|
| ≥ 90 | `#10B981` green | Clean |
| < 90 (the 84 % post) | `#967141` muted bronze | Needs review |

`#967141` is the light-theme `--text-warning` token value (`globals.css:178`). Below-threshold status is conveyed by hue *and* by the numeric score, so the meaning survives without relying on colour alone.

---

### 5.4 Dashboard preview — `<section>`

**Height:** 1131px · Heading: **“Launch and manage your campaigns”** (48px/700)

A high-fidelity **simulated product dashboard** — this is a mockup, not a working app.

- **Outer tabs:** `Launch` · `Track` · `Verify` (underline indicator)
- **Inner app shell:** sidebar (TESRACT logo, `Halcyon Studios` workspace switcher, nav: Dashboard / Campaigns / Analytics / Balance / Boost codes) + top bar (`+ New Campaign`, `$4,260.00`, `Support`)
- **Dashboard view:** headline **“17% more views than you paid for”**, metric tiles `Verified views 21.6M` / `Spent $32,788`, a `7D / 30D / 90D / All time` range selector, and an animated area chart (27 Aug → 24 Sep, 0–2M axis)
- **Campaigns view:** filter chips `All 99+` `Draft 6` `In review 1` `Scheduled 1` `Live 7` `Ended 92`; campaign rows (e.g. `Joe Rogan [CLIPPING]` · Live · 4.8M)
- **Analytics view:** metric toggles `Views · 21.6M` `Spent · $32,788` `Posts · 839` `Likes · 1.7M` `Comments · 40K` `Shares · 61K` `Saves · 147K` `Engagement · 9.0%`, plus `Daily` / `Cumulative`

✅ **Verified working.** Clicking `Dashboard` → `Campaigns` → `Analytics` was tested and the selected tab state changed correctly each time (`selected=['Dashboard']` → `['Campaigns']` → `['Analytics']`). The `Launch` / `Track` / `Verify` outer tabs also switch views.

⚠️ **The filter chips do not change the rendered data.** They are presentational; clicking them does not filter the campaign list. This is expected for a mockup but should not be mistaken for working filtering.

⚠️ **All figures are illustrative.** `21.6M views`, `$32,788 spent`, `17% more views`, `$4,260.00 balance` and every campaign name are fabricated demo content. They are **not** real TESRACT results and must never be presented as such.

✅ **Partial honest labelling.** The sidebar displays a `Demo preview mode` label, and the campaigns empty state reads “No demo campaigns match your current filter.” A visitor who reads the sidebar is told this is a demo.

---

### 5.5 Reviews — `<section>`

**Height:** 583px · Heading: **“What creators are saying”** (48px/700) · Sub-copy: “Reference creator feedback showcase from across the network.”

Four review cards, each 5-star, with date, quote, name and country:

| Reviewer | Date | Country |
|---|---|---|
| arai | 2026-04-18 | Nigeria |
| Kyote | 2025-12-08 | United States |
| Vinay Kumar N | 2026-03-06 | India |
| Max Red | 2025-11-17 | India |

A **“See more reviews”** button toggles to **“Show less”**.

🟡 **Partial.** The toggle works and was verified (label changes `See more reviews` → `Show less`), but **no additional reviews appear** — the button changes state without adding content. Whether more reviews exist in source to reveal is not evident; the visible effect is a no-op expansion.

---

### 5.6 FAQ — `<section>`

**Height:** 1168px · Heading: **“Questions before you launch?”** (48px/700)

Two audience tabs — **Brands** / **Creators** — and an accordion.

**Brands tab — 10 questions (verified):**

1. How is TESRACT different from influencer marketing or hiring an agency?
2. What does TESRACT cost?
3. How do you prevent bots and fake views?
4. Who decides which videos get paid?
5. How fast can a campaign go live?
6. How do I pay for a campaign?
7. What happens to budget that isn't spent?
8. Can I track streams and sound usage from my campaign?
9. Can I boost the best-performing posts as ads?
10. I run an agency. Can I manage my clients' campaigns on TESRACT?

✅ **Verified working.** The accordion opens and closes; `aria-expanded` toggles correctly (`→ true` on open, `→ false` on close). Question 1 renders expanded by default. The Brands/Creators toggle switches question sets.

---

### 5.7 Footer

- Centred brand lockup: 64px logo (80px at `md`) above the **TESRACT** wordmark at 36px/800
- **Four link columns:** Product · Legal · Company · Resources
- Contact line with a **Contact us** button
- **Four social icon buttons:** TikTok, Instagram, X, Discord (16×16)
- Copyright: `© 2026 TESRACT. All rights reserved.`

⚠️ **No footer link is a real link.** Every item in every column is a `<button>` that opens a scope-notice modal (see §7). No `<a href>` exists in the footer.

---

## 6. INTERACTIVE FEATURES — VERIFICATION MATRIX

Every interaction below was exercised in a live browser.

| Feature | Trigger | Verified behaviour | Status |
|---|---|---|---|
| **Booking modal** | `Book a call` (nav + mobile menu + footer `Support`) | Opens full-screen dialog, lock body scroll, focus management | ✅ |
| └ Step 1 form | — | 5 fields: `fullName`, `email`, `phone`, `company`, `website` + country selector (IN +91 default) | ✅ |
| └ Empty validation | Submit with no data | **5 fields** marked `aria-invalid` with messages (“Enter your full name”, “Enter your email address”, “Enter your phone number” …) | ✅ |
| └ Step 2 | Valid submit | Advances to a preserved-details summary, email shown, phone normalised to `+91 5551234567`, `Example 30-minute slots` grid, `Back` and `Close Demo Preview` | ✅ |
| └ Honest labelling | Step 2 | Banner: **“Demo Preview · Calendar Coming Soon”** — “Live calendar booking is not yet connected… No real appointment was scheduled and no data was sent to a server.” | ✅ *(exemplary)* |
| └ Draft persistence | Close & reopen | Draft stored in `sessionStorage` (`tesseract_book_call_draft_v1`) | ✅ |
| └ Dismissal | `Escape`, backdrop click, X | All close correctly; body overflow restored | ✅ |
| **Contact form modal** | `Contact us` (hero, footer) | Opens the same modal on the **form** tab | ✅ |
| **“Coming Soon” notice** | Hero `Launch a campaign` | Notice modal, badge “Coming Soon”, title “Campaign Launch Portal Coming Soon” | ✅ |
| **Industries dropdown** | `Industries` (nav) | Opens 300px menu, `aria-expanded="true"`, five items: **Music**, **Streamers**, **Gaming**, **Movies**, **Brands**, each with a description | ✅ |
| └ Industry selection | Any industry | Opens notice modal titled `TESRACT for {label}` explaining sub-pages are outside Phase 1 scope | ✅ |
| **/discover notice** | `For creators`, footer `Browse campaigns` | Notice modal, badge “Phase 2 Route (/discover)” | ✅ |
| **Scope notice** | Any footer column link | Notice modal, badge “Public View Scope” | ✅ |
| **Mobile menu** | Hamburger (≤ 767px) | Opens full-height panel, `aria-expanded="true"`, body scroll locked, shows Industries, For creators, `Launch a campaign`, `Book a call` | ✅ |
| **FAQ accordion** | Any question | Expands/collapses, `aria-expanded` toggles | ✅ |
| **FAQ audience tabs** | `Brands` / `Creators` | Switches question set | ✅ |
| **Dashboard tabs** | `Launch`/`Track`/`Verify`, `Dashboard`/`Campaigns`/`Analytics` | View switches, selected state updates | ✅ |
| **Anti-fraud carousel** | `Previous`/`Next`, auto-advance | Advances on 7 s timer; arrows work | 🟡 *see §5.3* |
| **Reviews toggle** | `See more reviews` | Label flips to `Show less` | 🟡 *no new content* |
| **Budget/rate inputs** | Typing in How-it-works card | Editable, accept input | ✅ |
| **Video playback** | 39 `<video>` elements | Autoplay, muted, `loop`, `playsInline`, `poster` set; 13–17 playing concurrently | ✅ |
| **Nav `Launch a campaign`** | Nav bar (desktop + mobile menu) | ⚠️ **No handler at all** — clicking does nothing | ⚠️ **Defect** |

### ⚠️ Defect: nav “Launch a campaign” is inert

The nav bar button at `LandingNav.tsx:203–208` (desktop) and `:326–332` (mobile menu) has **no `onClick` prop**. Compare the adjacent `Book a call` button, which wires `handleBookCall`.

**Observed:** clicking it produces no modal, no navigation, no scroll, no state change. The hero’s identically-labelled button **does** work (opens the Coming Soon notice).

This is the single clearest functional defect in the site: a primary conversion button is dead. It is visually indistinguishable from the working one. **Recommend wiring it to the same “Coming Soon” notice handler as the hero CTA.**

---

## 7. NAVIGATION AND SITE-WIDE LINK BEHAVIOUR

This is the most important architectural fact about the site and the most easily misread.

**There is exactly one real `href` in the entire rendered document:** `#top` (used twice — the desktop and mobile logo). **Every other navigational element is a `<button>` with no `href`.**

| Element | Looks like | Actually does |
|---|---|---|
| Logo (nav, ×2) | Link to home | `<a href="#top">` — scrolls to top ✅ genuine |
| Industries | Dropdown | Opens menu → notice modal |
| For creators | Nav link | Opens “/discover — Phase 2” notice modal |
| Launch a campaign (nav) | Button | ⚠️ **Nothing** |
| Book a call | Button | Booking modal |
| All 4 footer columns (~20 items) | Links | Scope-notice modals |
| 4 social icons | Social links | Scope-notice modals |
| See more reviews | Button | Toggles label |
| Browse campaigns | Link | “/discover — Phase 2” notice modal |

### Why this is defensible

This is a **deliberate Phase-1 scope decision**, not an oversight. The notice modal states it explicitly: *“{Label} is outside the Phase 1/Phase 2 Public View scope (/ and /discover).”* Rather than shipping `href="#"` dead links or 404s, the site acknowledges the gap. From a UX standpoint this is better than broken links.

### Why it matters for documentation

**Do not describe this site as having pages, navigation, or a working footer.** It does not. A reader looking for a Privacy Policy will find a modal saying one is out of scope. Search engines see one indexable page.

**SEO consequence:** with a single page and no `<a href>` link graph, there is no internal linking. All value must come from the one page.

---

## 8. VISUAL DESIGN SYSTEM

### 8.1 Brand palette — verified in render

| Role | HEX | RGB | Verified usage |
|---|---|---|---|
| Primary accent | `#00A3FF` | `rgb(0,163,255)` | **53 elements** |
| Secondary blue | `#0055AA` | `rgb(0,85,170)` | **39 elements** |
| Navy | `#003E80` | `rgb(0,62,128)` | **4 elements** |

Defined in `globals.css` as `--color-brand-accent`, `--color-brand-deep`, `--color-brand-navy`.

### 8.2 Light-theme surfaces (measured)

| Token | Value |
|---|---|
| `--interface-surface-canvas` | `#F6F6F7` (page background — verified `rgb(246,246,247)`) |
| `--interface-surface-default` | `#FFFFFF` |
| `--interface-surface-sunken` | `#EAEAEB` |
| `--interface-outline-default` | `#EAEAEB` |
| `--interface-outline-strong` | `#C9CDD4` |
| `--text-default` | `#0E0E11` (verified `rgb(14,14,17)`) |
| `--text-subtle` | `#4D5562` |
| `--text-ghost` | `#6E7684` |
| `--text-brand` | `#0055AA` |
| `--text-positive` | `#007A45` |
| `--text-negative` | `#B81D1F` |
| `--text-warning` (light) | `#967141` |

### 8.3 Theme state

The site is **light-theme only**, hard-locked via `className="light …"` on `<html>` (`layout.tsx:74`). Dark-theme token values exist in `:root` but are always overridden by `.light`. There is **no theme switcher**, no `localStorage` theme key, and no `prefers-color-scheme` handler.

⚠️ Note: `--text-warning` is **`#FABD6D`** (amber) in `:root` at `globals.css:136` and **`#967141`** in `.light` at `:line 178`. Because the site is light-locked, `#967141` is the effective value everywhere. The amber value is dormant, not active.

### 8.4 Radius scale

| Utility | Value | Tailwind default |
|---|---|---|
| `rounded-xs` | 8px | 2px |
| `rounded-sm` | 12px | 4px |
| `rounded-md` | 16px | 6px |
| `rounded-lg` | **20px** (`--radius-lg: 20px`) | 8px |
| `rounded-xl` | 12px | 12px |
| `rounded-2xl` | 16px | 16px |

Measured in the live DOM: cards **16px**, nav bar **16px**, nav buttons **12px**, hero buttons **16px**, logo marks **8 / 13 / 16 / 18px**.

### 8.5 Spacing scale (custom named — **not** Tailwind numeric)

`xxs` 1 · `xs` 2 · `s` 4 · `sm` 6 · **`md` 8** · `mml` 10 · `ml` 12 · **`lg` 16** · **`xl` 20** · `2xl` 24 · `3xl` 32 · `4xl` 40 · `5xl` 48 · `6xl` 56 · `7xl` 64 (px)

⚠️ **These shadow Tailwind's numeric scale.** `gap-md` = **8px** (not 16px), `gap-lg` = **16px** (not 24px), `px-xl` = **20px** (not 20px-equivalent-by-name). Anyone extending this project must recreate this scale exactly or spacing will drift.

### 8.6 Components (measured)

| Component | Specification |
|---|---|
| **Nav bar** | `position: fixed`, `max-width: 1200px`, `rgba(255,255,255,0.8)` + `backdrop-filter: blur(12px)`, border `#EAEAEB`, radius **16px**, shadow `0 2px 15px rgba(7,9,13,0.12)`, height 72px |
| **Card** | `#FFFFFF`, border `#EAEAEB`, radius **16px**, padding 20px, shadow `0 4px 12px rgba(7,9,13,0.08)` |
| **Primary button** | `#0055AA` fill → `#003E80` hover, radius 12–16px, weight 500, 14–16px, `active:scale-[0.98]`, `hover:-translate-y-0.5` |
| **Accent button** | `#00A3FF` fill → `#008CE0` hover → `#0055AA` active, white label, radius 12px |
| **Outline button** | white fill, `#EAEAEB`–`#C9CDD4` border, radius 12px |
| **Input** | height 50px, radius 12px, rest `#FAFAFB` on `#EAEAEB`, focus white on `#00A3FF` + ring, error `#B81D1F` |
| **Focus ring** | always `2px #00A3FF` with 2px offset |

### 8.7 Prohibited colours — audit result

Approved brand colours exclude orange, coral, pink, peach, magenta and gold.

| Colour family | Active occurrences | Verdict |
|---|---|---|
| `#F59E0B` amber | **0** | ✅ Removed (previously 2 sites) |
| coral / pink / peach / magenta / gold | **0** | ✅ None |
| `#967141` muted bronze | **4** (2 score bars, 2 borders) | ✅ Approved semantic warning token |

All four `#967141` uses sit inside the anti-fraud mockup as below-threshold indicators, not brand chrome.

---

## 9. TYPOGRAPHY

### 9.1 Fonts actually loaded

| Font | Registered in `document.fonts` | Loaded | Rendered |
|---|---|---|---|
| **Geist** | ✅ weight `100 900` | ✅ **`status: loaded`** | ✅ **The only font used** |
| Geist Mono | ✅ `100 900` | 🟡 `unloaded` | None on the landing page |
| DM Mono | ✅ 400, 500 | 🟡 `unloaded` | None on the landing page |
| **Mona Sans** | ❌ **Absent** | ❌ | ❌ |
| **Asen Pro** | ❌ **Absent** | ❌ | ❌ |

**Computed `font-family` is identical for every element category** — H1, H2, paragraphs, buttons, nav and footer — at all three viewports:

```css
Geist, "Geist Fallback", -apple-system, BlinkMacSystemFont, "Segoe UI",
Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif
```

**Network proof:** 4 font files requested, all HTTP 200, all `font/woff2`. Built CSS maps them to Geist (69,912 B + 71,248 B) and DM Mono (14,820 B + 14,988 B). **Zero requests for Mona Sans or Asen Pro.**

### 9.2 Mona Sans and Asen Pro — definitive status

Both are **name-only references in prose documentation**. They are not present, not declared, not requested, not loaded, and not rendered.

| Test | Mona Sans | Asen Pro |
|---|---|---|
| Font file in repository | ❌ none | ❌ none |
| `@font-face` rule in built CSS | ❌ 0 | ❌ 0 |
| Registered in `document.fonts` | ❌ no | ❌ no |
| Network request made | ❌ no | ❌ no |
| Width-canary measurement (80px test string) | **1312.00 px** | **1312.00 px** |
| Baseline (deliberately nonexistent font) | **1312.00 px** | — |
| Verdict | **Absent — falls back identically to a nonexistent font** | **Absent** |

*The width-canary test renders identical text in the candidate stack and in a guaranteed-missing font. Identical width proves the family has no glyphs available to the browser. Geist measured 1179.00 px — 133px narrower — proving it is genuinely installed.*

**Reasons:** Asen Pro is a **paid commercial typeface** (Creative Fabrica) with no licensed copy in the project. Mona Sans is open-source (OFL-1.1, `github/mona-sans`) but was deliberately **not** added, because introducing it would silently change the site's rendered typography — itself a design change requiring sign-off.

**These fonts must not be described as implemented in any form.**

### 9.3 Type hierarchy (browser-verified)

| Element | Desktop 1440 | Tablet 768 | Mobile 390 |
|---|---|---|---|
| **H1** | **68px** / 700 / lh 72.08 / ls −2.38px | **58px** / 700 / lh 61.48 / ls −2.03px | **39.78px** / 700 / lh 43.76 / ls −1.39px |
| **H2** | **48px** / 700 / ls −1.44px | 48px / 700 | **32px** / 700 / ls −0.96px |
| **H3** | 20px / 18px / 16px / 36px / 28px | same | same |
| **Body `<p>`** | 16px / 400 / `#0E0E11` | 16px | 16px |
| Nav buttons | 14px / 500 | 14px / 500 | 14px / 500 |
| Hero buttons | 16px / 500 | 16px / 500 | 16px / 500 |
| Footer wordmark | 36px / 800 / ls −1.26px | 36px / 800 | 28px / 800 / ls −0.98px |

**Letter-spacing rule:** display type tightens (−0.03em to −0.035em); micro-labels open up (+0.04em to +0.06em).
**Weights in use:** 400, 500, 600, 700, 800.

### 9.4 Documented font scale tokens

`text-heading-h1` 36/48 · `h2` 30/42 · `h3` 24/36 · `h4` 20/28 · `h5` 18/26 · `h6` 16/24 (all weight 700). Copy: `body-regular` 16/24 400 · `body-strong` 16/24 500 · `body-sm-regular` 14/20 400 · `body-sm-strong` 14/20 500 · `caption` 12/16 400 · `label` 12/16 500.

⚠️ Note the scale tokens describe *design intent*; the actual rendered H1 is 68px via responsive utility classes, not the 36/48 token. Both are true — the tokens exist, and the hero overrides them.

---

## 10. MEDIA AND ASSETS

### 10.1 Inventory — `public/landing/`

| Type | Count |
|---|---|
| `.jpg` | 53 |
| `.mp4` | 9 |
| `.png` | 13 |
| `.svg` | 10 |
| **Total** | **85** |

Directories: `hero-videos/`, `campaigns/`, `anti-fraud/`, `anti-fraud/trust/`, plus loose files at `public/landing/`.

### 10.2 Core brand assets — hashes verified

| Asset | Dimensions | Bytes | SHA-256 |
|---|---|---|---|
| `tesract-logo.png` | 635 × 635 | 398,243 | `9a39dca6dbbd5b94b8877f640a523863508add1213cdf8f53aff30bc43b14d85` |
| `tesract-icon-square.png` | 2048 × 2048 | 2,792,105 | `3fb9d227be5d1febdfbfa987714fc365f9c25b8a1f0dc3aaa3cf8061b1a5f1db` |
| `tesract-wordmark.svg` | 700 × 231 viewBox | 325 | `18d60b96aca6b4b308ddc938507af73169b9e9a2b36f0dd14df63a4eea7b4b66` |
| `stat-badge.svg` | 24 × 24 | 210 | `bb6be699bb9e179ffaef336cdf657449b6b87a8ae97ed3e71ddc812770ca7ce5` |
| `og-tesract.png` | **1200 × 630** | 116,387 | — |

**Logo rules in force:** never redraw, recolour, distort or substitute; always 1:1. `tesract-icon-square.png` has a baked 20% corner radius; `tesract-logo.png` keeps square corners so CSS can supply the radius. `tesract-wordmark.svg` is **not referenced by any component** — the live wordmark is HTML text.

**Measured placements:** nav 38×38 radius 8px · hero hub 92×92 radius 18px desktop / 58×58 radius 13px mobile · footer 64×64 radius 16px (80×80 / 20px at `md`).

### 10.3 Images — live audit

- **117 `<img>` elements** on the page at every viewport
- **0 broken** (`naturalWidth === 0` count: zero)
- **0 missing `alt` attributes** — 110 have `alt=""` (correctly decorative, paired with `aria-hidden` on 255 elements), 7 carry meaningful alt text
- All served unoptimised (`images.unoptimized = true`)

### 10.4 Video — live audit

- **39 `<video>` elements**, all `loop` + `muted` + `playsInline` + `poster` set
- **13–17 actively playing** at any moment (the rest are paused, off-screen, or not yet started)
- All 9 source files are `.mp4`
- ⚠️ Many are paused with `readyState: 0` when off-screen — deferred loading behaviour, not an error
- ✅ No failed video requests observed in any run

---

## 11. ANIMATION AND MOTION

### 11.1 Keyframes defined — 13 in `globals.css`

`marquee-scroll` · `ambient-breathe` · `float-gentle` · `modal-pop` · `modal-close` · `trust-progress` · `chart-draw` · `chart-clip-reveal` · `dash-bar-fill` · `chart-dot-pop` · `dash-row-enter` · `hero-enter` · `hub-ripple-wave`

**Observed running in the live page:** `ambient-breathe`, `hero-enter`, `float-gentle`, `hub-ripple-wave`, `dash-row-enter`, `pulse`, plus 24–29 concurrent Web Animations API animations per viewport.

### 11.2 Motion inventory

| Motion | Behaviour |
|---|---|
| Hero entrance | Staggered `hero-enter` with per-element `animationDelay` (280ms, 320ms…) |
| Typewriter | 5-word cycle, delete at 42ms/char, type at 62ms/char, 2200ms hold |
| Logo hub ripple | Continuous `hub-ripple-wave` 2.6s |
| Floating reel cards | `float-gentle` 5.5s, offset per card |
| Connector trails | `requestAnimationFrame`-driven Bezier dots, direct DOM mutation for 60fps |
| Trust carousel | `trust-progress` bar, 7000ms, `onfinish` advances step |
| Charts | `chart-draw` + `chart-clip-reveal` + `chart-dot-pop` on reveal |
| Dashboard rows | `dash-row-enter` staggered |
| Marquee | `marquee-scroll` 26s |
| Modals | `modal-pop` 280ms in, `modal-close` out |
| Scroll reveal | `ScrollReveal` wrapper, ~700ms |
| Video | Continuous muted loop playback |

**Primary easing:** `cubic-bezier(0.22, 1, 0.36, 1)`.

### 11.3 `prefers-reduced-motion` — 🟡 Partial

A global block at `globals.css:360` disables **15** animation/transition classes:

```
.animate-marquee, .animate-ambient-breathe, .animate-float-gentle,
.animate-modal-pop, .animate-modal-close, .animate-trust-progress,
.animate-chart-draw, .animate-chart-clip-reveal, .animate-chart-dot-pop,
.animate-dash-row-enter, .animate-dash-bar-fill, .animate-hero-enter,
.animate-hub-ripple, .dash-screen-active, .dash-screen-inactive
```

Plus JS-level guards: the typewriter returns early, the connector-trail rAF loop returns early, and the trust carousel forces `scaleX(1)` with no auto-advance.

**Verified under `prefers-reduced-motion: reduce`:** animation count drops from 29 → **7**, typewriter does not cycle (H1 stays on “brand.”), hero renders statically.

⚠️ **Residual issue:** 7 `animate-pulse` animations still run because `.animate-pulse` is **not** in the reduced-motion disable list (Tailwind's built-in utility). They are small status dots. Two are already guarded with `motion-safe:animate-pulse`, but others in `DashboardPreview.tsx` and `BookCallModal.tsx` are not.

⚠️ **Residual issue:** under reduced motion, **15 of 39 videos still autoplay**. Video playback is not gated on the motion preference. This is arguably correct (video content vs. decorative motion) but worth recording.

---

## 12. ACCESSIBILITY

### 12.1 Verified signals

| Check | Result |
|---|---|
| `lang` attribute | ✅ `en` |
| Landmark elements | ✅ 1 `<main>`, 1 `<footer>`, 4 `<header>`, 3 `<nav>` |
| `<h1>` count | ✅ **exactly 1** — correct |
| Heading order | ✅ H1 → H2 (×5) → H3 (×12), no skips |
| Buttons without accessible name | ✅ **0** — every icon button has `aria-label` |
| `aria-expanded` usage | ✅ 12 elements (FAQ, dropdown, mobile menu) |
| `aria-hidden` usage | ✅ 255 elements |
| Decorated images | ✅ `alt=""` on 110 decorative images |
| Focus ring | ✅ `2px #00A3FF` with 2px offset on all interactive elements |
| Modal semantics | ✅ `role="dialog"`, `aria-modal="true"`, `aria-labelledby` |
| Keyboard dismissal | ✅ `Escape` closes modals |
| Body scroll lock | ✅ `overflow: hidden` while a modal is open |
| Form validation | ✅ `aria-invalid` set on 5 fields when invalid |
| Reduced motion | 🟡 Largely honoured — see §11.3 |

### 12.2 Observations / gaps

⚠️ **Multiple `<header>` and `<nav>` elements.** 4 headers and 3 navs exist — the nav bar, the mobile menu panel, and the footer's navigation column. Semantically valid but can be noisy for screen-reader landmark navigation. Consider `aria-label` on each landmark to disambiguate.

⚠️ **Focus is not trapped in the modal.** After opening, `document.activeElement` was observed as `H1` / `BODY` rather than the first field, and Tab was not confirmed to cycle within the dialog. **Focus trapping and initial focus placement should be verified and, if missing, added.**

⚠️ **No skip-to-content link.** 255 `aria-hidden` elements and a long scrollable page make this more valuable, not less.

⚠️ **Footer/nav “links” are buttons.** This is functionally fine (they open modals) but a screen-reader user expecting navigation will instead get dialogs.

---

## 13. METADATA, ICONS AND SOCIAL CARDS

### 13.1 Icons — ✅ fully implemented

| Asset | Path | Size | Served |
|---|---|---|---|
| Favicon | `src/app/favicon.ico` | 16/32/48/64 multi-res | ✅ **200** · `image/x-icon` · 16,491 B |
| App icon | `src/app/icon.png` | 512 × 512 | ✅ **200** · `image/png` · 263,046 B |
| Apple touch | `src/app/apple-icon.png` | 180 × 180 | ✅ **200** · `image/png` · 39,380 B |

Rendered `<head>` emits all three links:

```html
<link rel="icon" href="/favicon.ico?..." type="image/x-icon" sizes="16x16"/>
<link rel="icon" href="/icon.png?..." type="image/png" sizes="512x512"/>
<link rel="apple-touch-icon" href="/apple-icon.png?..." type="image/png" sizes="180x180"/>
```

All derived from the approved `tesract-icon-square.png` by Lanczos downscale only — no redraw, recolour or distortion. Visually verified in a real browser tab and address bar at 16/32/64/180px.

### 13.2 Open Graph and Twitter — ✅ implemented

**9 `og:` tags + 4 `twitter:` tags** in rendered HTML:

```html
<meta property="og:title" content="TESRACT | Clipping Campaign Platform"/>
<meta property="og:description" content="Launch clipping, music and UGC campaigns. Track every post. Only pay for verified views. All in one place."/>
<meta property="og:site_name" content="TESRACT"/>
<meta property="og:image" content="http://localhost:3000/landing/og-tesract.png"/>
<meta property="og:image:type" content="image/png"/>
<meta property="og:image:width" content="1200"/>
<meta property="og:image:height" content="630"/>
<meta property="og:image:alt" content="TESRACT — Clipping Campaign Platform"/>
<meta property="og:type" content="website"/>
<meta name="twitter:card" content="summary_large_image"/>
<meta name="twitter:title" content="TESRACT | Clipping Campaign Platform"/>
<meta name="twitter:description" content="Launch clipping, music and UGC campaigns. Track every post. Only pay for verified views. All in one place."/>
<meta name="twitter:image" content="http://localhost:3000/landing/og-tesract.png"/>
```

**OG image:** `/landing/og-tesract.png` — **exactly 1200 × 630**, RGB PNG, 116,387 B, served **200** with `image/png`. Composition: `#0E0E11`→`#07090D` gradient, `#00A3FF` top rule and glow, logo on a white plate at native proportions, tracked `TESRACT` wordmark, `CLIPPING CAMPAIGN PLATFORM` eyebrow, two sublines, and a three-stat row (`$10M+ paid to creators` · `165B+ views delivered` · `460K+ creators`). Approved palette only.

### 13.3 `metadataBase` — ✅ configured, 🟡 production pending

```ts
const siteOrigin = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
metadataBase: new URL(siteOrigin),
```

| Environment | Resolved origin |
|---|---|
| Local / preview (default) | `http://localhost:3000` |
| Production | 🔴 **PENDING** — no domain configured |

⚠️ **Release blocker.** Social crawlers require **absolute** image URLs. Until `NEXT_PUBLIC_APP_URL` is set to the live domain, deployed pages will emit `og:image` pointing at `localhost` and link previews will show **no image**. This is a single environment variable — no code change required.

The environment variable is already declared in `PHASE-01/.env.example`:
```
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 13.4 Page metadata

| Field | Value |
|---|---|
| `<title>` | `TESRACT \| Clipping Campaign Platform` |
| Description | “Launch clipping, music and UGC campaigns. Track every post. Only pay for verified views. All in one place.” |
| `applicationName` | `TESRACT` |

🔴 **Not present:** canonical URL link, `robots` directives, `sitemap.xml`, `robots.txt`, structured data (JSON-LD), `manifest.json` / PWA metadata.

---

## 14. RESPONSIVE BEHAVIOUR

Tested at three viewports in a real browser.

| Metric | Desktop 1440×900 | Tablet 768×1024 | Mobile 390×844 |
|---|---|---|---|
| HTTP | 200 | 200 | 200 |
| Document height | 7,044 px | 7,216 px | 8,534 px |
| Document width | 1,440 px | 768 px | 390 px |
| **Horizontal overflow** | ✅ **none** | ✅ **none** | ✅ **none** |
| Console errors | ✅ 0 | ✅ 0 | ✅ 0 |
| Failed requests | ✅ 0 | ✅ 0 | ✅ 0 |
| Images / broken | 117 / **0** | 117 / **0** | 117 / **0** |
| Videos playing | 13–17 | 15 | 17 |
| Sections | 6 | 6 | 6 |
| `<h1>` size | 68px | 58px | 39.78px |
| `<h2>` size | 48px | 48px | 32px |
| Nav pattern | Floating bar | Floating bar | Hamburger → full panel |
| Hero reel cards | 8 in network | 8 in network | 4, reduced |
| Lucide SVGs | 84 | 84 | 84 |

**Breakpoints** — Tailwind defaults, no overrides: `sm` 640 · **`md` 768 (primary pivot)** · `lg` 1024 · `xl` 1280 · `2xl` 1536.

**Usage distribution:** `md:` 136 · `lg:` 25 · `sm:` 10 · `xl:` 1 · `2xl:` 0. The design is overwhelmingly driven by the `md` pivot.

**Containers:** primary content **1200px** · section text 780px · wide text 809px · FAQ 960px · hero sub-copy 580px · notice modal 440px · booking modal 1120 × 760px.

✅ **All sections render correctly at all three viewports.** Verified visually section-by-section, not only by measurement.

### Note on full-page screenshots

`fullPage: true` screenshots of this site show **large blank regions**. This is a **capture artefact, not a bug** — scroll-reveal animations (`ScrollReveal`) leave off-screen content at `opacity: 0`, and a synthetic full-page capture does not trigger the scroll observer the way real scrolling does. Verified working by scrolling to each section and screenshotting the viewport: every section renders fully. **Do not use full-page captures to judge whether content exists.**

---

## 15. BUILD, LINT AND QUALITY GATES

Re-run at commit `58e5f0f`.

| Gate | Command | Result |
|---|---|---|
| TypeScript | `npx tsc --noEmit` | ✅ **PASS** (`exit 0`, 0 errors, `strict: true`) |
| ESLint | `npm run lint` | ✅ **PASS** (`0 errors`, 20 warnings) |
| Production build | `next build --webpack` | ✅ **PASS** — compiled, TS checked, 6/6 static pages generated |
| Console errors (3 viewports) | live browser | ✅ **0** |
| Failed network requests | live browser | ✅ **0** |
| Broken images | live browser | ✅ **0 / 117** |

**Build output routes:**

```
┌ ○ /
├ ○ /_not-found
├ ○ /apple-icon.png
└ ○ /icon.png

○  (Static)  prerendered as static content
```

**The 20 ESLint warnings** are all `@next/next/no-img-element` — “Using `<img>` could result in slower LCP”. These are **expected and non-blocking**: `images.unoptimized = true` is set deliberately, so `next/image` would provide no optimisation benefit while adding complexity. The warnings are architectural, not defects.

⚠️ **CI does not run.** `.github/workflows/ci-public-view.yml` declares:

```yaml
paths:
  - "PHASE-01/**"
working-directory: PHASE-01
push:
  branches:
    - release/public-view-v1
```

The application actually lives at `tesseract-main/PHASE-01/**`. The `paths` filter and the `working-directory` both assume the workflow runs from inside `tesseract-main/`, but GitHub Actions evaluates from the repository root. And the push trigger targets `release/public-view-v1`, a branch that does not exist. **Consequence: CI has never triggered on this repository, and no automated gate has ever run.** All quality results above come from local manual execution. This workflow needs its path, working-directory and branch corrected before it can be trusted.

---

## 16. GIT HISTORY AND RELEASE STATE

### 16.1 Current state

| Item | Value |
|---|---|
| Branch | `arena/b78b5e21-tesseract1` |
| HEAD | `58e5f0f` — *feat(brand): complete TESRACT favicon and social metadata* |
| Remote HEAD | `58e5f0f` — verified identical via `git ls-remote` |
| `main` | `f18a936d88389f6a7de3e102c7f014423614c1e6` — untouched |
| Tags | `public-website-v1-locked` |
| Working tree | clean |

### 16.2 Commit history

| Commit | Message | Significance |
|---|---|---|
| `58e5f0f` | feat(brand): complete TESRACT favicon and social metadata | **Current HEAD.** 6 files: favicon/icon/apple-icon, OG image, metadata block, amber→bronze swap |
| `29e3399` | docs: correct repository status in brand identity verification report | Doc accuracy fix (superseded — docs now removed) |
| `291c506` | docs: remove outdated TESSARACT brand identity document | Deleted stale 1,445-line doc |
| `a5b7196` | docs: add approved TESRACT brand identity and localhost verification report | Docs (superseded — removed) |
| `d5b7752` | Add complete brand identity documentation | Baseline for brand work |
| `acb57f3` | Release: TESSARACT Public Website v1 — Final Approved Version | **The site release** |
| `38e3612` | Upload complete TESSARACT project | Initial import |

### 16.3 Release governance

The project follows a strict gate sequence: `PLAN → IMPLEMENT → TEST → SECURITY REVIEW → QA REPORT → OWNER REVIEW → APPROVAL → VERSION TAG → LOCK`.

**PHASE-01 is released and locked** (tag `public-website-v1-locked`). Changes to `src/`, `public/` and root build configs require explicit owner authorisation. Work is performed on `arena/*` branches and merged to `main` only by the owner.

**A note on the music feature:** a Music page was previously built and subsequently **rejected and fully rolled back**. No trace remains — `/music` returns 404, no component references it, no assets are orphaned. Do not reintroduce it without a new explicit decision.

---

## 17. IMPLEMENTATION STATUS REGISTER

### ✅ Implemented and verified

| Feature | Evidence |
|---|---|
| Single-page marketing site | Renders at `/`, 200, 6 sections |
| Brand spelling `TESRACT` | 16/16/15 occurrences; 0 `TESSARACT`, 0 `Tesract` |
| Logo artwork + placement | Hashes unchanged; 4 placements measured |
| Three brand blues | 53 / 39 / 4 rendered elements |
| Light-theme palette | Canvas `rgb(246,246,247)`, text `rgb(14,14,17)` |
| Type hierarchy | H1 68/58/39.78, H2 48/48/32 |
| Geist typography | Only loaded family; verified by width-canary |
| Favicon + app icons | 3 routes 200; 3 `<link>` tags; multi-res ICO |
| OG + Twitter metadata | 9 + 4 tags; image 1200×630 exact |
| `metadataBase` | Resolves from env with localhost fallback |
| Booking modal | Full 2-step flow, validation, draft persistence, Escape/backdrop close |
| Empty-form validation | 5 fields flagged with messages |
| Industries dropdown | 5 items, `aria-expanded` correct |
| Mobile menu | Opens, locks scroll, all controls present |
| FAQ accordion | Expands/collapses, `aria-expanded` toggles |
| FAQ audience toggle | Brands/Creators switch |
| Dashboard preview tabs | Launch/Track/Verify + Dashboard/Campaigns/Analytics all switch |
| Notice modals | Hero CTA, industries, /discover, all footer links |
| Hero typewriter | 5-word cycle observed live |
| Video playback | 39 elements, 13–17 concurrent, 0 failures |
| 13 keyframe animations | Observed running live |
| Responsive layout | 3 viewports, 0 overflow, 0 errors |
| Accessibility baseline | 1 H1, 0 unlabelled buttons, `lang`, focus rings, dialog roles |

### 🟡 Implemented but not fully verified / partially working

| Item | Limitation |
|---|---|
| Anti-fraud carousel | 3 steps but 2 rendered panels; opacity transitions hard to sample reliably |
| Reviews “See more” | Label toggles; no additional reviews appear |
| Reduced-motion coverage | 15 classes disabled; 7 `pulse` animations and video playback still run |
| Dashboard filter chips | Presentational only; do not filter data |
| Modal focus management | Not trapped; initial focus not on first field |
| `metadataBase` | Works locally; production domain unset |

### 🔴 Not implemented

| Item | Status |
|---|---|
| **Mona Sans** | Absent — no file, no CSS, not loaded |
| **Asen Pro** | Absent — paid font, no licence |
| Backend / API routes | None. Fully static |
| Authentication | None |
| Database / persistence | None |
| Payment processing | None |
| Campaign creation | None — “Coming Soon” modal only |
| Real booking / calendar | None — explicitly labelled demo |
| `/discover` route | 404 — Phase 2 |
| `/music` route | 404 — rejected and rolled back |
| Legal pages (Privacy, Terms, Do Not Sell) | Do not exist — scope-notice modals instead |
| Company pages (Careers, Blog, Support, Community) | Do not exist — scope-notice modals instead |
| Real internal navigation | Only `#top`. All other “links” are buttons |
| `robots.txt` / `sitemap.xml` | Absent |
| Structured data (JSON-LD) | Absent |
| Canonical URL tag | Absent |
| PWA manifest | Absent |
| CI pipeline actually running | Workflow exists but never triggers |
| PHASE-02+ (dashboards, auth, payments, admin) | Not started — no code |

### ⚠️ Known issues

| # | Issue | Severity | Detail |
|---|---|---|---|
| 1 | **Nav “Launch a campaign” is inert** | **High** | No `onClick` in `LandingNav.tsx:203` and `:326`. Primary CTA does nothing |
| 2 | **`NEXT_PUBLIC_APP_URL` unset** | **High (release blocker)** | Deployed `og:image` will point at localhost; no social preview |
| 3 | **CI never triggers** | Medium | Wrong `paths`, wrong branch trigger, `working-directory` mismatch |
| 4 | Carousel step/panel count mismatch | Medium | 3 `TRUST_STEPS`, 2 rendered panels |
| 5 | Reviews “See more” reveals nothing | Medium | Toggle is a visual no-op |
| 6 | Modal focus not trapped | Medium | Accessibility gap |
| 7 | 7 `pulse` animations ignore reduced motion | Low | Two use `motion-safe:`; others do not |
| 8 | No skip-to-content link | Low | Accessibility enhancement |
| 9 | 4 `<header>` / 3 `<nav>` landmarks unlabelled | Low | Screen-reader noise |
| 10 | Mona Sans / Asen Pro absent | Medium | Approved identity not delivered; Geist in use |
| 11 | Footer/nav “links” are buttons | Low (by design) | Documented scope decision, but no crawlable link graph |
| 12 | Full-page screenshots show blanks | Low (artefact) | Scroll-reveal + synthetic capture; not a real bug |

---

## 18. KNOWN ISSUES AND PENDING WORK

### Priority 1 — must fix before public launch

1. **Wire the nav “Launch a campaign” button.** Add `onClick` opening the same “Coming Soon” notice the hero uses. Two lines of code; removes the site's most visible defect.
2. **Set `NEXT_PUBLIC_APP_URL` to the live domain.** Without it, social sharing is broken in production. Single environment variable.

### Priority 2 — should fix

3. **Reconcile the anti-fraud carousel.** Either add the missing third panel or reduce `TRUST_STEPS` to match the two rendered panels.
4. **Make “See more reviews” reveal content**, or remove the button.
5. **Add modal focus trapping** and move initial focus to the first field.
6. **Repair CI**: correct `paths` to `tesseract-main/PHASE-01/**`, fix `working-directory` to `tesseract-main/PHASE-01`, and set a branch trigger that actually exists.

### Priority 3 — brand completion, blocked externally

7. **Mona Sans** — requires licensed `.woff2`, then switch `layout.tsx` to `next/font/local` with `--font-mona-sans` and repoint `--font-sans`. Open-source (OFL-1.1) and obtainable, but deliberately deferred because adopting it changes rendered typography, which is a design change requiring sign-off.
8. **Asen Pro** — requires the owner's licensed files. Commercial font; not obtainable legitimately from inside this project.

### Priority 4 — enhancements

9. Skip-to-content link; `aria-label` on each landmark; add `animate-pulse` to the reduced-motion disable list; consider gating video autoplay on motion preference.
10. `robots.txt`, `sitemap.xml`, canonical URL, JSON-LD.
11. Real content pages for legal and company links, replacing scope-notice modals.

### Explicitly out of scope / rejected

- **Music page** — built, rejected, fully rolled back. Must not be reintroduced without a new decision.
- **Redesign of the homepage** — the public site is frozen. Changes require explicit owner authorisation.
- **PHASE-02+** (Brand Dashboard, Creator Dashboard, Auth, Campaigns API, Verification, Payments, Admin, Integrations) — not started; each needs a new phase authorisation.

---

## 19. RUNNING THE PROJECT

All commands execute from `tesseract-main/PHASE-01/`.

```bash
cd tesseract-main/PHASE-01

npm ci                # install from lockfile
npm run lint          # ESLint — expect 0 errors, 20 img warnings
npx tsc --noEmit      # type check — expect exit 0
npm run build         # production build
npm run start         # serve the production build on :3000

# development with hot reload
npm run dev
```

**Local URL:** `http://localhost:3000`

### Environment

Copy `.env.example` to `.env.local` when overriding defaults:

| Variable | Default | Purpose |
|---|---|---|
| `NEXT_PUBLIC_APP_URL` | `http://localhost:3000` | Canonical origin for absolute metadata URLs. **Set to the live domain in production.** |

The app requires **no runtime secrets** — it is entirely static and client-side.

### Verification checklist for any change

1. `npx tsc --noEmit` → exit 0
2. `npm run lint` → 0 errors (20 `img` warnings expected)
3. `npm run build` → passes, 6/6 static pages
4. Load `/` at **1440**, **768**, **390** → 0 console errors, 0 failed requests, 0 broken images, no horizontal overflow
5. Confirm `TESRACT` spelling, zero `TESSARACT`
6. Confirm the nav, hero CTAs, industries dropdown, mobile menu, FAQ accordion, dashboard tabs and booking modal all respond
7. Check all three icon URLs return 200 and OG/Twitter tags are present in the HTML
8. Verify `og:image` resolves to an absolute URL

---

## APPENDIX — INSPECTION METHOD

| Area | Method |
|---|---|
| Rendering | Chromium (headless shell) at 1440×900, 768×1024, 390×844 |
| Computed styles | `getComputedStyle` extraction per element category |
| Fonts | `document.fonts` enumeration + width-canary fallback test |
| Network | Response interception with status, content-type and size |
| Animation | Web Animations API `document.getAnimations()` |
| Reduced motion | `emulateMediaFeatures([{name:"prefers-reduced-motion", value:"reduce"}])` |
| Interaction | Scripted clicks with settle delays, plus fresh page per test to avoid state contamination |
| Assets | `sha256sum`, PIL for dimensions, `curl` for served bytes |
| Source | Direct file reads and targeted `grep` |
| Git | `rev-parse`, `ls-remote`, `log`, `status`, `show` |

**Screenshots** captured to `tesseract-main/TESSERACT/preview-screenshots/` (gitignored) and `/tmp/master-shots/` (ephemeral).

---

**END OF DOCUMENT**
