# Phase 01 Architecture — Public View Code Boundary

## Status
**Phase:** `PHASE 01 — Public View`
**Boundary Policy:** Locked structure preserved in-place at project root; do not modify files listed below without explicit owner authorization.

## Why Root Layout Is Retained
Per ADR-001 (`docs/decisions/adr-001-public-view-lock-boundary.md`), migrating `src/` and `public/` into `apps/public-view/` before automated E2E browser regression checks are unlocked and before monorepo workspaces (`package.json` workspaces, asset prefixes, `@/*` tsconfig aliases) are tested end-to-end creates regression risk to approved routes and static media paths. The working root structure is retained as the authoritative Phase 01 boundary until Phase 02+ workspace scaffolding is authorized.

## Protected Phase 01 Inventory

### Core App & Configuration
- `next.config.ts` (`images.unoptimized = true`)
- `tsconfig.json` (`strict: true`, `@/* -> ./src/*`, excludes `node_modules` and `TESSERACT`)
- `package.json` / `package-lock.json`
- `postcss.config.mjs`

### Source Files (`src/` — 18 files)
- `src/app/layout.tsx`
- `src/app/page.tsx`
- `src/app/globals.css`
- `src/components/landing/LandingNav.tsx`
- `src/components/landing/HeroSection.tsx`
- `src/components/landing/LogoMarquee.tsx`
- `src/components/landing/HowItWorksSection.tsx`
- `src/components/landing/AntiFraudSection.tsx`
- `src/components/landing/AntiFraudTrustSection.tsx`
- `src/components/landing/DashboardPreview.tsx`
- `src/components/landing/ReviewsSection.tsx`
- `src/components/landing/FaqSection.tsx`
- `src/components/landing/Footer.tsx`
- `src/components/landing/LandingModals.tsx`
- `src/components/landing/BookCallModal.tsx`
- `src/components/landing/MotionPrimitives.tsx`
- `src/components/landing/SocialIcons.tsx`
- `src/components/landing/TesseractLogo.tsx`

### Static Public Assets (`public/` — 91 files)
- `public/landing/hero-videos/` (videos & poster stills)
- `public/landing/campaigns/` (campaign thumbnails)
- `public/landing/anti-fraud/` and `public/landing/anti-fraud/trust/` (creator avatars, platform icons, trust thumbnails & SVGs)
- `public/landing/*.svg`, `*.png` (brand logos, Sony card, platforms, stat badge, wordmark)

## Isolation Rules for Future Phases
1. **No direct edits** inside `src/app/`, `src/components/landing/`, or `public/landing/` during Phases 02–09 without owner approval and documented impact assessment.
2. Future applications (`apps/brand-dashboard`, `apps/creator-dashboard`, `apps/admin-panel`) and shared libraries (`packages/ui`, `packages/shared`, `packages/validation`, `packages/config`) must live on dedicated feature branches cleanly outside Phase 01 assets until explicit integration.
