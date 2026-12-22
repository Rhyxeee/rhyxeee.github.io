# Rhyxeee Portfolio — Mark Anthony Nene

A static portfolio site built with [Astro](https://astro.build) 7. Exact dependency versions are in `package.json` and `package-lock.json`.

## What the site contains

- **Home** (`/`): hero, featured projects (with a preview dialog), work experience, about and capabilities, and contact.
- **Work experience pages**: `/experience/data-manager/` and `/experience/data-processor/`.
- **Five project case studies**, each with a demonstration page (`/projects/<project>/` and `/projects/<project>/demonstration/`):
  - CRM Workflow Management & Improvement
  - Probate Record Collection & Automation
  - Foreclosure Record Collection & Automation
  - KPI Tracking & Reporting Improvements
  - Personal Daily Workflow Tracker
- **Notice pages for retired URLs**: the earlier site's `/about/`, `/contact/`, `/projects/`, `/proof/` and seven retired project URLs now show a short notice. They are marked `noindex` and are left out of the sitemap.
- A custom `404` page.

The build writes 25 HTML files: 13 indexable pages and 12 `noindex` pages (the notice pages and the 404 page). The demonstrations are interactive illustrations that use fictional or synthetic sample data; each page says so. The site publishes no PDF documents and no resume download.

## Develop

```bash
npm ci
npm run dev      # local dev server
npm run build    # production build into dist/
npm run preview  # preview the production build
```

Any file added under `public/` is published as it is, so review it for identity, accuracy and privacy first.

## Deployment

`.github/workflows/deploy.yml` verifies the site (`npm ci`, `npx --no-install tsc --noEmit`, `npm run build`) with Node 22.24.0 on pushes to `main` or manual runs on `main`. Publication is explicit: select GitHub Actions as the Pages source, dispatch the workflow on `main`, and set `publish` to true. The workflow checks the release payload, uploads only `dist/`, and deploys it to GitHub Pages after a successful build. Ordinary pushes do not publish.

## Implemented behaviour

- Light and dark themes with a header toggle. The saved choice is used first, then the system preference, then dark. The theme is applied before first paint.
- A skip-to-content link, and a mobile navigation menu that reports its state with `aria-expanded` and closes with Escape.
- Motion follows `prefers-reduced-motion`.
- The page scripts in `src/scripts/` are progressive enhancements: page content is in the HTML, and the stylesheets include `html:not(.js)` fallbacks.
- Viewport link prefetching is configured in `astro.config.mjs`.
- A sitemap (`@astrojs/sitemap`, with the retired routes filtered out) and a `robots.txt` that points to it.

## Typography

Manrope, Plus Jakarta Sans and Source Sans 3 are self-hosted from `public/fonts/` and declared in `src/styles/fonts.css`. All three are licensed under the SIL Open Font License 1.1; the licence texts and provenance notes are in `public/fonts/`. The pages do not load fonts from an external service.

## Structure

```
src/
  pages/           routes: home, experience pages, the five project pages and their demonstrations, notice pages, 404
  layouts/         HomeLayout.astro and CaseStudyLayout.astro
  components/      home/, experience/, case-study/, demonstrations/, compat/
  data/            homepage.ts, case-studies/, experience/, compat.ts, compat-routes.ts
  scripts/         home.ts, case-study.ts, p05-checklist.ts
  styles/          home/, case-study/, experience/, fonts.css
  demonstrations/  standalone HTML versions of the five demonstrations (reference copies; not imported or served)
public/            favicons, robots.txt, fonts/, images/
```

## Source in this package

Every file under `src/` is imported by a route (directly or through other modules), except the five reference copies in `src/demonstrations/`, which are not imported or served. Modules from earlier versions of the site are not part of this package.
