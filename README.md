# Digital Resume

A configurable professional website built with Astro and TypeScript. It combines a personal introduction, career history, project case studies, searchable skill-to-evidence filtering, paginated experience and projects, education, recognition and a local tailored CV workspace.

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

The browser checks exercise the skill filter, responsive widths and print preview. The print layout includes all experience and project entries even when a skill filter is active. The professional profile is a selected technical career history; review the contents before publishing. 

## Product scope

The static site includes a dedicated case-study page for each project, a CV builder at `/builder/` with role targeting, selectable entries, derived skills, plain-text and standalone HTML export, optional sections, section ordering and browser print-to-PDF, and a local profile editor at `/editor/` with JSON import, schema validation, preview and export. The editor does not upload or publish personal data. A direct transfer uses temporary session storage in the same browser tab. Send a validated profile directly to the CV builder through temporary tab-local session storage, or import its JSON file. The transfer is removed from session storage when consumed. Replace the configuration file and rebuild to publish changes. PDF export uses the browser print dialog; automated checks generate a PDF preview. A separate live deployment and final content and accessibility review remain future work.

## Validation and configuration

The [browser validation](https://github.com/LeonardLeo/Digital-Resume/actions/runs/47792331633) exercised the skill explorer, case-study navigation, tailored CV selection and text export, JSON validation and profile export. Automated axe checks reported no violations on the four tested pages. This is not a comprehensive manual accessibility certification. The profile editor provides labelled forms for professional details, links, experience, projects, education, recognition and research alongside an advanced JSON configuration. Apply changes to validate the complete profile before export. The CV builder also imports an exported profile directly into the current browser session, with no rebuild or storage required; invalid imports leave the existing CV unchanged. The CV preview hides empty experience and project sections. No personal data is transmitted by these local editing features.

The [review artifacts](https://github.com/LeonardLeo/Digital-Resume/actions/runs/47792331633/artifacts/16047076796) contain screenshots and a PDF preview. The site is not yet deployed, and the selected professional history should be reviewed before publication.
