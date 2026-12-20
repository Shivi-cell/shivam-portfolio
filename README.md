# Shivam Chaubey — Java Backend Developer Portfolio

A responsive dark portfolio built with React, Vite, Framer Motion and Lucide icons.

## Run locally

```bash
npm install
npm run dev
```

## Customize before publishing

Edit `src/data/profile.js`:
- Add your real email, LinkedIn and GitHub URLs.
- Add the exact resume PDF path (place the PDF in `public/`).
- Review the project descriptions and remove anything confidential.
- Add only verified metrics; do not publish client or company-sensitive information.

## Build

```bash
npm run build
npm run preview
```

## Deploy to GitHub Pages

1. Create a GitHub repository, for example `shivam-portfolio`.
2. If the repository is `shivam-portfolio` (not `username.github.io`), set `base` in `vite.config.js` to `/shivam-portfolio/`.
3. Push this project to the repository.
4. In GitHub: **Settings → Pages → Build and deployment → Source → GitHub Actions**.
5. Add the workflow below as `.github/workflows/deploy.yml`.
6. Push to `main`; GitHub Actions will build and deploy the site.

The portfolio uses placeholder contact URLs until you replace them with your real details.
