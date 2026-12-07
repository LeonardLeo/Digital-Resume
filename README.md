# Digital Resume

A configurable professional website built with Astro and TypeScript. It combines a personal introduction, career history, project case summaries, skill-to-evidence filtering, education and research with a print-friendly CV view.

## Run locally

```bash
npm install
npm run dev
```

Edit `src/data/profile.json` to customise the professional profile. The build validates the content schema, including unique entry IDs and HTTPS links. An independent invented example profile is provided in `src/data/example.json`; run `PUBLIC_PROFILE=example npm run build` to build it on a Unix-like shell (use `$env:PUBLIC_PROFILE='example'` first in PowerShell). No database or account is required.

```bash
npm run build
npx playwright install chromium
npm run test:browser
```

The browser checks exercise the skill filter, responsive widths and print preview. The print layout includes all experience and project entries even when a skill filter is active. The initial professional content is intentionally selective pending a review of the complete CV; it is not a final employment history. The original Streamlit source remains available in the repository.

## Product scope

The first implementation uses a static site and a typed content file, with client-side filtering and browser print-to-PDF. Dedicated project case-study pages, a tailored CV builder, profile editing and publishing options are future milestones, not features of this initial version.
