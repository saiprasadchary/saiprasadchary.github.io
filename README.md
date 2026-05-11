# Sai Prasad Komuroju Portfolio

A premium single-page engineering portfolio built with React, Vite, MUI, and Framer Motion. The site is positioned around enterprise full-stack delivery, applied AI/RAG systems, authentication, cloud deployment, and measurable production impact.

## Overview

- Premium recruiter-facing portfolio for software, backend, platform, and applied AI roles.
- Structured as a single-page React/Vite app, so refresh-safe hosting is straightforward on both Netlify and GitHub Pages.
- Content emphasizes FedEx airline operations work, enterprise authentication, RAG systems, production troubleshooting, and strong academic foundations.

## Local Setup

```bash
npm install
npm run dev
```

The app will start in local development mode with the default Vite base path of `/`.

## Build Commands

```bash
npm run build
npm run preview
```

- `npm run build` creates a production build for Netlify or any root-path deployment.
- `npm run preview` serves the production build locally for verification.

## Netlify Deployment

This repo includes a `netlify.toml` with the expected settings.

- Build command: `npm run build`
- Publish directory: `dist`

Manual Netlify setup:

1. Import the repository into Netlify.
2. Confirm the build command is `npm run build`.
3. Confirm the publish directory is `dist`.
4. Deploy.

## GitHub Pages Deployment

This portfolio is now intended to publish as a GitHub Pages user site under:

```text
https://saiprasadchary.github.io/
```

That means the GitHub Pages build uses the normal root base path.

```bash
npm run build:gh
npm run deploy:gh
```

Notes:

- The cleanest setup is a repository named `saiprasadchary.github.io`.
- If you ever switch back to a project-style Pages repo such as `my-portfolio`, update `build:gh` in `package.json` to:

```json
"build:gh": "vite build --base=/my-portfolio/"
```

- Because the site is a single-page anchored layout without client-side route segments, refreshes will not break on GitHub Pages or Netlify.

## Resume Setup

The portfolio now includes a downloadable general resume PDF.

Public path:

```text
public/resume/Sai-Prasad-Komuroju-Resume.pdf
```

The hero and resume-section download buttons are already wired to this file.

## Content / Branding Notes

- GitHub profile currently linked: `https://github.com/saiprasadchary`
- LinkedIn profile currently linked: `https://www.linkedin.com/in/saiprasadkomuroju/`
- Contact email currently linked: `saiprasadkomuroju@gmail.com`

## TODOs

- If the GitHub Pages repo name changes, update the `build:gh` base path in `package.json`.
- If you want project-specific public links for additional featured work, add them to the project cards later.
