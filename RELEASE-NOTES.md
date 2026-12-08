# BioSphere release notes — v1.0.0

## Package scope
This is the final packaged v1 foundation release for the current project brief. It contains the seven requested module indexes and the first functional learning-platform shell.

## Verified during packaging
- Seven module records are present.
- 118 topic/subtopic records are present.
- Every indexed topic has an ID and title.
- The React entry point was added and service-worker registration is production-gated.
- Progress is stored locally and can be exported/imported as JSON.

## Not verified / not complete
- `npm install` timed out in the packaging environment; therefore the production build was not verified.
- Browser-level testing, accessibility testing, and live GitHub Pages deployment were not performed.
- Topic pages are structured learning scaffolds, not comprehensive researched textbook chapters.
- Quiz prompts are generic and not a validated topic-specific question bank.
- A full essay/structured examination simulator, advanced statistics lab, interactive diagram library, detailed practical simulations, and spaced-repetition flashcards are not implemented in this release.

## Before public deployment
1. Run `npm install`.
2. Run `npm run build` and resolve any local build errors.
3. Run `npm run preview` and test all navigation and progress tools.
4. Test on a phone and desktop browser.
5. Test PWA installation and offline access after first online visit.
6. Expand and academically verify lesson content and assessments with course references.


## Packaging update
All source and PWA files are now located directly in this single project folder; there are no nested directories in the ZIP. The Vite build copies the PWA assets into `dist`.
