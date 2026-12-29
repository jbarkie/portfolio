# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Personal portfolio website built with Next.js (App Router) and React, exported as a static site and deployed to GitHub Pages at josephbarkie.com. It is a single page of resume sections rendered from data models.

## Common Commands

```bash
npm run dev      # Start dev server at http://localhost:3000
npm run build    # Static export to build/
npm start        # Serve build/ locally
npm test         # Browser tests against build/ (run npm run build first)
npm run deploy   # Build and deploy to GitHub Pages (gh-pages branch)
```

## Testing

Playwright tests in `e2e/` cover navigation, the scrollspy and the 404 page, at desktop and mobile sizes, in Chromium, Firefox and WebKit (Safari's engine). `playwright.config.ts` starts `e2e/serve.mjs` to serve `build/`. For one browser, use `npm test -- --project=chromium`. Install the browsers once with `npx playwright install`.

`.github/workflows/test.yml` runs them. `pull-request.yml` calls it on every pull request, and `deploy.yml` calls it again before deploying.

## Architecture

### Entry points
- **src/app/layout.tsx** - Root layout: metadata, fonts (Sofia Sans Extra Condensed, Mulish), Bootstrap and Font Awesome CSS
- **src/app/page.tsx** - Renders `ClientApp` from `src/app/client.tsx`, which loads `src/App.js` with `next/dynamic`. The app is pre-rendered into `index.html` at build time, then hydrated in the browser, so components must not use `window` or `document` while rendering
- **src/app/not-found.tsx** - Renders `NotFound`. The build exports it as `404.html`, which GitHub Pages serves for unknown addresses
- **src/App.js** - Renders the skip link, `Sidebar` and `Page`

### Components (`src/components/`)
- **Sidebar.js** - Nav with the section links. Desktop shows the headshot in a fixed sidebar; mobile uses a sticky top bar with a menu toggle. The menu's open state, Escape to close and closing on link click are all handled in React. No Bootstrap JS is loaded.
  - Scrollspy: the link for the section in view gets a thick underline and `aria-current="true"`. Chrome/Edge 140+ use native CSS (`scroll-target-group: auto` + `:target-current`) and copy the result into `aria-current` on `scrollend`. Other browsers use an `IntersectionObserver` fallback that adds a `.target-current` class, and holds it through nav clicks and menu toggles until the next user scroll. Pattern from Chrome's Modern Web Guidance scrollspy guide.
- **Page.js** - The `<main>` landmark, composing the sections in order: About, Experience, Education, Skills, Interests
- **About.js** - Name heading, the CSS-only typewriter role line (screen readers get the plain text), intro copy and social links
- **Experience.js** - One entry per employer. With several roles, earlier roles and highlights sit in a collapsed `<details>` so each section stays a consistent size for navigation
- **Education.js**, **Skills.js**, **Interests.js**, **NotFound.js**

Each section has `tabIndex={-1}` and `aria-labelledby` so nav links can move focus to it.

### Data Models (`src/models/`)
Content is separated from components. To update resume content, edit the model, not the component.
- **jobs.js** - `{ company, summary?, roles: [{ title, date }], highlights: [] }`. `roles[0]` is the current role. `summary` shows only for employers with more than one role; otherwise `highlights[0]` is shown.
- **schools.js** - `{ school, degree, date, gpa, honor }`
- **SocialIcons.js** - `{ name, icon, href }`
- Skills groups are defined at the top of `src/components/Skills.js`.

### Styling
- `src/static/css/styles.css` and `src/app/styles.css` - Start Bootstrap Resume theme styles
- `src/app/portfolio.css` - Site-specific overrides (accent color, focus styles, typewriter, mobile layout). Imported last in `App.js` so it wins over the theme.
- Animations are turned off under `prefers-reduced-motion: reduce`.

### Accessibility
Keep WCAG AA in mind for every change: visible focus styles, text contrast of at least 4.5:1 (the accent `#a4470e` is about 6:1 on white), decorative icons and images marked `aria-hidden` or `alt=""`, and keyboard access for anything interactive.

### Deployment
- `next.config.ts` sets `output: "export"` and `distDir: "build"`
- GitHub Actions (`.github/workflows/deploy.yml`) runs the browser tests, then builds and deploys, on every push to `main` that changes `src/`, `public/`, `package.json`, `package-lock.json`, `yarn.lock` or workflow files
  - Documentation changes (CLAUDE.md, README.md) do NOT trigger deployment
  - Every such push to `main` goes live if the tests pass, so use a branch and PR for anything you want to review first
- `public/CNAME` keeps the custom domain (josephbarkie.com) after each deploy

### Pull request previews
- After the tests pass, `.github/workflows/pull-request.yml` publishes the tested build to a public Cloudflare Workers preview, linked from the pull request as "View deployment". Closing the pull request deletes it. Pull requests from forks and Dependabot get tests but no preview.
- `preview/` holds the Wrangler config, its own lockfile, and `_headers` (`noindex`, added to previews only). Production stays on GitHub Pages and doesn't use any of it.
- The preview jobs hold `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`, from the `preview` GitHub environment. Never install or run the site's code in those jobs.
