# Professional Odyssey — Phase 1 Starter

Static-first Astro + TypeScript foundation with React islands for interactive features.

## Requirements
- Node.js 20.3+ (use the current supported LTS release)
- npm

## Run locally
```bash
npm install
npm run dev
```

## Build
```bash
npm run check
npm run build
```

The `build:quick` and `build:cinematic` scripts reserve separate build commands while sharing the same content foundation. The cinematic presentation is not implemented in Phase 1.

## Project structure
- `src/content/` — approved, structured professional content
- `src/components/` — reusable UI and interactive components
- `src/layouts/` — shared page shell
- `src/pages/` — routes
- `src/styles/` — design tokens and global styles
- `public/` — public assets only; never place source resumes, confidential files or secrets here

## Privacy rule
Treat every file in `public/` and every value delivered to the browser as public. Only add reviewed, sanitised content. Do not commit secrets, internal project/client names, source resumes, real customer/patient data or private infrastructure details.

## Brand assets
Place only reviewed logo exports in `public/brand/`. Verify PNG alpha transparency before using a file as a transparent logo. Keep editable source artwork in a private working location until approved.

## Phase 1 scope
This starter is a foundation, not a finished portfolio. Implement and review one milestone at a time. Do not deploy publicly until the release gate is approved.

## Responsive hero refinement
The homepage uses a fluid wide-screen editorial split: controlled text width on the left and a handcrafted CSS/SVG systems illustration on the right. At narrower widths it stacks into a single column. The illustration is conceptual, not a representation of any employer's internal architecture.

## Phase 1 page set
- `/` — Home
- `/about/` — About & Engineering Philosophy
- `/career/` — Career Journey
- `/projects/` — Selected Projects
- `/architecture-rd/` — Architecture & R&D
- `/ai-agentic/` — AI & Agentic Engineering
- `/technology-lab/` — Technology Universe & Engineering Lab
- `/contact/` — Professional Connect

## Local verification checklist
```powershell
npm install
npm run check
npm run build
npm run preview
```
Then inspect each route at desktop, tablet and mobile widths. The contact route is intentionally a non-submitting placeholder until a secure provider is selected. No personal contact details are fabricated.
