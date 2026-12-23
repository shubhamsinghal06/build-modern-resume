# Resume Builder

A single-page resume editor built with plain HTML, CSS, and JavaScript. No Node.js dependencies or build step are required.

Resume content lives in `js/resume-data.js`. The page renders the resume as two A4 sheets, lets you edit every section, and exports PDF, PPTX, and JSON.

## Quick start

### Option 1: Run from VS Code

1. Clone the repository and open the project folder in VS Code.
2. Open **Run and Debug** and select **Resume Builder: Chrome** (or simply press **F5**).
3. VS Code starts the local web server and opens the resume builder in Chrome at [http://localhost:8000](http://localhost:8000).

The run configuration is already included in `.vscode/launch.json` and `.vscode/tasks.json`. You need Python 3 and Google Chrome installed. No VS Code extension or package installation is required when using the built-in JavaScript debugger.

### Option 2: Run from IntelliJ IDEA

1. Open the project folder in IntelliJ IDEA.
2. Select **Resume Builder: IntelliJ** from the run-configuration dropdown.
3. Click **Run**. IntelliJ starts the Python HTTP server, waits until it is ready, and opens [http://localhost:8000](http://localhost:8000) in your default browser.
4. Keep the run configuration running while editing. Click **Stop** in IntelliJ to stop the server.

The shared configuration is stored in `.run/Resume_Builder.run.xml` and runs `scripts/serve-and-open.sh`. It requires Python 3, `curl`, and macOS's `open` command. If port 8000 is already serving this project, the script reuses that server and opens the page without starting a second one.

### Option 3: Open in any browser

From the project root, run:

```bash
bash scripts/serve.sh
```

Then open [http://localhost:8000](http://localhost:8000) in your browser. Keep the terminal running while using the editor. Press `Ctrl+C` to stop the server.

> You can also use any static HTTP server. The project does not need a build or install command.

## Update your resume

The resume footer's **Last Updated** date automatically reflects the current local date whenever the builder is opened. Saving to GitHub also stamps the date before committing the resume data.

1. **Edit in the browser:** Use the left panel to update the resume. Changes autosave in that browser's local storage.
2. **Update the source data:** Edit `js/resume-data.js` when you want to make changes directly in the repository. This is the source file loaded by the page.
3. **Save to GitHub from the editor:** The **Save to GitHub** action commits `js/resume-data.js` directly to the configured repository. On first use, configure the owner, repository, branch, file path, and a fine-grained personal access token with **Contents: Read and write** access. The token is stored in that browser's local storage.
4. **Keep versions in sync:** After a GitHub save, refresh the page to load the latest committed data. If the repository version changes while you have local edits, the editor asks which version to keep. **Reset** discards local edits and reloads the repository version.
5. **Back up when needed:** Use **Download JSON** and **Import JSON** for a manual backup or transfer between browsers.

## Export

- **PDF:** Choose **Export PDF** to open the print dialog. Select **Save as PDF**, paper size **A4**, margins **None**, and enable **Background graphics**. A red badge on a sheet indicates that its content overflows the A4 page.
- **PPTX:** **Export PPTX** generates an editable PowerPoint file. The layout is best-effort; you may want to polish it in PowerPoint.
- **JSON:** Download or import resume data for backup and transfer.

## Supported markup

The editor supports `**bold**` and `[text](https://url)` in the summary, achievements, project points, and awards.

## Deploy on GitHub Pages

In the repository's **Settings → Pages**, set the source to **GitHub Actions**. Pushes to `main` publish the site through the Pages workflow. The published URL appears in the Pages settings.

> **Privacy:** The page contains personal contact details and is public when deployed to GitHub Pages. Only publish information you intend to make public.
