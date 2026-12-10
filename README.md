# Professional Odyssey — ZK

A focused, recruiter-first Astro portfolio for Mohammed Zaid Khan.

## Main pages
- Home
- About
- Experience
- Skills
- Projects

The header's single **Let's connect** action opens the contact page. The footer is intentionally limited to copyright information.

## Stack
- Astro 7
- React integration retained
- TypeScript
- Static output for GitHub Pages

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:4321/`.

## Production build

```bash
npm run build
npm run preview
```

The generated static website is written to `dist/`.

## Project structure
- `src/content/site.ts` — shared site metadata and positioning
- `src/content/career.ts` — employment, promotions, education and combined timeline data
- `src/content/projects.ts` — seven public-facing case studies
- `src/components/SiteHeader.astro` — shared responsive navigation and the single contact CTA
- `src/layouts/SiteLayout.astro` — metadata, shared layout and minimal footer
- `src/pages/` — Home, About, Experience, Skills, Projects and the header-linked contact destination
- `src/styles/global.css` — design system and responsive styles
- `public/images/hero-background.webp` — full-width hero background composed from the supplied original portrait
- `public/images/zaid-profile.webp` — original portrait for the About page

## Content and privacy
- Employer names and approved designations are shown; internal project/product names and client identities are omitted.
- Performance figures remain labelled as reported outcomes in project context.
- AI agent interaction and diagnostics work is identified as proof-of-concept / evaluation work where appropriate.
- Azure is labelled as familiarity rather than equivalent hands-on depth to AWS.
- No source resume or project profile is included in the public site package.

See `CHANGELOG_IMPLEMENTED.md` for the file-level implementation record and verification limitation.
