# Digital Resume

A professional website and CV workspace built with Astro and TypeScript. Explore experience, research and project evidence, or configure an entirely different professional profile and compose a CV for a particular role.

![Professional website with selected project evidence](docs/screenshots/profile.jpg)

[Mobile profile](docs/screenshots/profile-mobile.jpg) · [Illustrated case study](docs/screenshots/case-study.jpg)

## Explore the profile

The website links skills to relevant roles and projects, with a searchable skill index, paginated collections and dedicated case studies. Each illustrated case study includes a link to the original project evidence.

## Compose a CV

Choose experience and projects, reorder the main sections, select optional education, research, recognition and skills, and choose one of three document styles with standard or compact spacing. The preview updates as you work. Export a standalone HTML document, plain text or an A4 PDF through the browser print dialog.

![CV composition workspace with document styling and selection controls](docs/screenshots/cv-builder.jpg)

The profile editor supports JSON import, structured editing, reordering and validation. Use a validated profile directly in the CV builder, or export it for another session. [View the mobile profile editor](docs/screenshots/editor-mobile.jpg).

Editing and composition run locally in the browser; the application does not upload profile information. A direct transfer uses temporary session storage, removed when consumed.

## Run locally

Requires Node.js 24.

```bash
npm ci
npm run dev
```

Open the [professional profile](http://localhost:4321/), [CV builder](http://localhost:4321/builder/) or [profile editor](http://localhost:4321/editor/) after starting the development server. The editor works locally; it does not administer or publish the hosted website.

Edit `src/data/profile.json` to configure the published profile. The independent example profile is in `src/data/example.json`.

```bash
PUBLIC_PROFILE=example npm run build
npm run preview
```

On PowerShell, set `$env:PUBLIC_PROFILE = 'example'` before the build. The example does not include the personal portfolio evidence in its generated site. Set `BASE_PATH` for hosting under a repository subdirectory. Deploy the generated `dist/` directory to a static host.

## Deploy to GitHub Pages

In repository Settings → Pages, select GitHub Actions as the source. Then run [**Publish Digital Resume**](https://github.com/LeonardLeo/Digital-Resume/actions/workflows/pages.yml) from the Actions tab on the main branch. The workflow builds for the configured repository path and publishes the static output. Review the profile before publishing.

## Validation

```bash
npm run build
npx playwright install chromium
npm run test:browser
python tests/check_pdf.py
```

The final command requires Poppler (`pdfinfo`, `pdftotext`, `pdftoppm`). The [validation workflow](https://github.com/LeonardLeo/Digital-Resume/actions/workflows/validation.yml) checks locked dependencies with npm audit. The browser suite covers shareable skill filters, pagination, case-study evidence, CV selection and formatting, mobile previews, profile import and transfer, entry editing and reordering, and automated accessibility checks. PDF checks verify page counts and selected content.

## Project structure

- `src/data/`: profile configuration, example and evidence references
- `src/lib/`: schema validation and temporary profile transfer
- `src/pages/`: profile, project case studies, editor and CV workspace
- `src/styles/`: website and shared document styles
- `public/evidence/`: original project visuals
- `tests/`: browser and export validation

The personal profile presents a selected technical career history. Review your own information before publication.
