# TESSARACT

Enterprise phase-isolated monorepo for the **TESSARACT** creator campaign and rewards platform.

## Repository Structure

```text
TESSARACT/
├── PHASE-01/               # Released & locked Public View application (Next.js 16)
│   ├── src/
│   ├── public/
│   ├── docs/               # Phase 01 architecture, QA, security, and release docs
│   ├── package.json
│   ├── package-lock.json
│   ├── next.config.ts
│   ├── next-env.d.ts
│   ├── tsconfig.json
│   ├── postcss.config.mjs
│   └── eslint.config.mjs
├── PHASE-02/               # Future Brand Dashboard phase (not started)
│   └── README.md
├── .github/workflows/      # Automated CI verification workflows
├── .gitignore
├── AGENTS.md
└── README.md
```

## Phase Governance

| Phase | Scope | Status | Tag / Reference |
| :--- | :--- | :--- | :--- |
| **PHASE-01** | Public View (Landing page, interactive showcases, Book a Call modal) | **APPROVED / LOCKED** | `public-view-v1.0.0` (`release/public-view-v1`) |
| **PHASE-02** | Brand Dashboard | **NOT STARTED** | Awaiting explicit owner authorization |

## Running Phase 01 (Public View)

All Phase 01 commands execute independently from inside `PHASE-01/`:

```bash
cd PHASE-01
npm ci
npm run lint
npx tsc --noEmit
npm run build
npm run start
```

For local development with hot reload:

```bash
cd PHASE-01
npm run dev
```
