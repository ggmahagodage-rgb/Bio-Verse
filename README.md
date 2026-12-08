# BioSphere — University Biology Learning Platform

**An independent learning-platform starter for Rajarata University students**, built around the seven module codes and syllabus headings supplied for this project. It is not an official Rajarata University product and is not affiliated with or endorsed by the university.

## What is included in this release

- Seven modules: BIO 1201, BIO 1202, BIO 1203, BOT 1201, BOT 1202, ZOO 1201 and ZOO 1302.
- A searchable syllabus index with 118 indexed topic/subtopic entries (see `SYLLABUS-COVERAGE.md`).
- Responsive dashboard, module navigation, lesson pages, light/dark theme.
- Local topic completion, bookmarks, recently opened topics, study task list and progress analytics.
- JSON export/import of local progress data.
- A basic module knowledge-check interface, with generic study-strategy prompts.
- PWA manifest and service-worker application-shell/runtime caching for supported browsers.
- Setup and GitHub Pages guidance.

## Important academic-content limitation

This ZIP is a **runnable platform foundation, not a completed university textbook or fully validated assessment system**. The 118 syllabus entries are indexed, and lesson pages use a structured learning template. Many explanations are broad instructional scaffolds rather than fully researched, topic-specific academic chapters. The module quiz questions are generic study-strategy checks; they are not content-valid examination questions, official past papers, or a substitute for lecturer materials.

The following requested advanced components are not complete in this release: comprehensive topic-specific lesson chapters with verified Harvard references; large topic-specific MCQ banks; short-answer/structured/essay exam simulator and marking rubrics; advanced statistical lab with validated calculations; interactive scientific diagrams/3D models; detailed module-specific practical protocols and simulations; flashcard spaced repetition; and full automated test coverage. Do not use generic lesson text as a sole source for assignments or examinations. Check all content against current lecture notes, textbooks and practical manuals.

## Requirements

- Node.js 20.19+ or 22.12+ (LTS recommended)
- npm 10+
- Modern browser (Chrome, Edge, Firefox or Safari)

## Run locally

```bash
npm install
npm run dev
```

Open the local address shown by Vite (usually `http://localhost:5173`).

## Create and preview a production build

```bash
npm run build
npm run preview
```

The static production site is generated in `dist/`. The service worker is registered only in production mode. Offline behaviour requires serving the built app through `localhost` or HTTPS and visiting it once while online. Browser storage is device/browser-specific; export a backup regularly.

## Deploy to GitHub Pages

1. Create a GitHub repository and upload the contents of this project folder.
2. In the repository settings, enable GitHub Pages using GitHub Actions or a workflow that publishes the Vite `dist/` directory.
3. For a project site at `https://USERNAME.github.io/REPOSITORY/`, build using:

   ```bash
   VITE_BASE_PATH=/REPOSITORY/ npm run build
   ```

4. Publish the generated `dist/` directory. For a user/organization site at the domain root, use `VITE_BASE_PATH=/`.
5. Test the deployed URL on desktop and mobile. Confirm assets load, then test offline mode after a first online visit.

Replace `USERNAME` and `REPOSITORY` with the actual GitHub account and repository names. A GitHub Pages deployment workflow is not included because the repository name and deployment preferences are not known.

## Progress backup

Use **Progress analytics → Export progress JSON** before clearing browser data or changing devices. Restore with **Import progress JSON**. This stores learning progress locally; it is not cloud synchronisation.

## Project structure (single folder, no nested folders)

All project files are placed directly inside this one folder. The Vite configuration copies the PWA files into the production output during build.

```text
BioSphere-One-Folder/
├── App.jsx
├── data.js
├── style.css
├── main.jsx
├── index.html
├── package.json
├── vite.config.js
├── sw.js
├── manifest.webmanifest
├── favicon.svg
├── README.md
├── RELEASE-NOTES.md
└── SYLLABUS-COVERAGE.md
```

## Academic integrity and safety

- Treat course outlines and lecturer-issued materials as the authoritative syllabus.
- Verify scientific claims against appropriate textbooks and peer-reviewed sources.
- Record actual practical observations only. Clearly label any simulated dataset as simulated.
- Follow institutional laboratory safety instructions and supervisor guidance.
- The general links in lesson pages are starting points, not topic-specific citations. Cite the exact sources you actually consult in assignments.

## Release verification

The source structure and syllabus data were inspected during packaging, including confirmation of seven modules and 118 indexed entries. Dependency installation timed out in the packaging environment, so a production build could not be completed here. Run `npm install` and `npm run build` locally before deployment. Browser/device-specific PWA behaviour and a live GitHub Pages deployment also need to be tested in the target environment.
