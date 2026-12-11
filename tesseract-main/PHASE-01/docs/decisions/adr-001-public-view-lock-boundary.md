# ADR-001: Retain Working Root Layout for Phase 01 Lock Boundary & Document Monorepo Path

**Date:** 2026-12-08
**Status:** Accepted

## Context
TESSARACT Phase 01 (Public View) builds and statically prerenders `/` and `/_not-found` from the root Next.js 16 project (`src/`, `public/`, `next.config.ts`, `tsconfig.json`). Moving these files into `apps/public-view/` requires updating TypeScript paths, Next.js public asset resolution, lockfiles, and verifying all interactive sections in a live browser. At the time of this checkpoint:
- Live Chromium execution via the host `webview_browser` tool is blocked (`conversation is not open in any Hub window`).
- `npm run lint` fails because `eslint` is not installed in `package.json`.

## Decision
1. **Retain the existing working root project layout** for `PHASE 01 — Public View` rather than speculatively relocating files into `apps/public-view/` without live post-move verification.
2. **Enforce a strict boundary policy** (`docs/architecture/public-view-boundary.md`) treating `src/`, `public/`, and root build configs as locked.
3. **Defer ESLint package installation** until the owner approves adding `eslint` and `eslint-config-next` to `devDependencies`, rather than modifying `package.json` or `package-lock.json` silently during a code freeze.
4. **Target future phases** into isolated directories (`apps/brand-dashboard/`, `apps/creator-dashboard/`, `apps/admin-panel/`, `packages/*`) only when each phase is explicitly authorized.

## Consequences
- Zero risk of broken imports, static media URLs (`/landing/...`), or Tailwind v4 styling regressions on Phase 01.
- Clean production build (`next build` exit `0`) and TypeScript strict check (`tsc --noEmit` exit `0`) remain preserved immediately.
