# resume-builder

Single-page resume editor. Resume content lives in `js/resume-data.js`; the page renders it as two A4 sheets, lets you edit every section, and exports PDF, PPTX and JSON. Plain HTML/CSS/JS, no build step.

## Workflow

1. Open the page (`./scripts/serve.sh`, then http://localhost:8000, or the Pages URL).
2. Edit in the left panel. Changes autosave in the browser (localStorage).
3. **Export PDF**: opens the print dialog; choose "Save as PDF", paper A4, margins None, and enable "Background graphics". A red badge on a sheet means the content overflows A4.
4. **Export PPTX**: regenerates an editable PPTX (best-effort single-flow layout; polish in PowerPoint if needed).
5. **Save to GitHub**: commits `js/resume-data.js` to the repo straight from the page, so your edits become the content everyone (and every browser) loads. First click opens GitHub settings: owner, repo, branch, file path and a **fine-grained personal access token** (this repo only, Contents: Read and write, short expiry). The token lives in this browser's localStorage only. Pages redeploys on the push (about a minute); the page shows "Matches the GitHub version" when nothing is unsaved.
6. If the repo version changes while this browser holds unsaved edits, the page asks which to keep. **Reset** drops local edits and reloads the repo version. **Download/Import JSON** remain as a manual backup.

Markup: `**bold**` and `[text](https://url)` are supported in summary, achievements, project points and awards.

## Deploy on GitHub Pages

Settings -> Pages -> Source: **GitHub Actions**. Every push to `main` publishes via `.github/workflows/pages.yml`; the URL appears in the Pages settings and the workflow run.

Note: the page contains personal contact details and is public once deployed.
