# Personal Portfolio Website

This project is built with [Next.js](https://nextjs.org/) and is [hosted using GitHub Pages](https://josephbarkie.com).

The purpose of this project is to highlight my resume and to help further my knowledge in web design & development.

## Development

```bash
npm run dev     # Start dev server at http://localhost:3000
```

## Testing

```bash
npx playwright install  # First time only: download the test browsers
npm run build
npm test                # Run the browser tests against build/
```

They also run on every pull request, and before each deploy.

## Pull request previews

When a pull request's tests pass, its build is published to a temporary public address on Cloudflare Workers. Use the "View deployment" link on the pull request. The preview is deleted when the pull request closes.

This needs a Cloudflare Worker named `portfolio-preview`, with its main `workers.dev` address off and Preview URLs on. It also needs two secrets in the repository's `preview` environment (Settings → Environments):

- `CLOUDFLARE_API_TOKEN`: an account API token with the Workers Editor role on that Worker only, so it can't reach other Workers in the account
- `CLOUDFLARE_ACCOUNT_ID`

## Building & Deployment

```bash
npm run build   # Create production build in build/
npm run deploy  # Build and deploy to GitHub Pages
```

Deployment also runs automatically via GitHub Actions on every push to `main` that includes changes to `src/`, `public/`, `package.json`, the lockfiles, or workflow files.

Copyright (c) 2023-2026 Joseph Barkie.
