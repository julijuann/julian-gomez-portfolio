# Julian Gomez — personal portfolio

A portfolio for UCLA STATS 140XP featuring education, experience, six projects, a portrait, contact links, and a downloadable resume.

- **Website:** https://julijuann.github.io/julian-gomez-portfolio/
- **Repository:** https://github.com/julijuann/julian-gomez-portfolio

Built with static HTML, CSS, and optional vanilla JavaScript. No package installation, external fonts, backend, or build step is required.

## Run locally

Install Python 3, then:

```sh
git clone https://github.com/julijuann/julian-gomez-portfolio.git
cd julian-gomez-portfolio
python3 -m http.server 8000
```

Open http://localhost:8000. Stop the server with Ctrl+C.

## Files and editing

| File | Purpose |
| --- | --- |
| `index.html` | Introduction, portrait, education, page previews, and contact |
| `experience.html` | Three experience entries with expandable details |
| `project.html` | Six projects and the AI sentiment report links |
| `styles.css` | Responsive layouts, dark/light palettes, and motion |
| `theme.js` | Restores the saved theme before rendering |
| `interactions.js` | Theme toggle, entrance animations, and pointer glows |
| `assets/Julian_Gomez_Resume.pdf` | Owner-supplied original resume |
| `assets/Public_Sentiment_Towards_AI.pdf` | Approved original team report |
| `assets/julian-gomez.png` | Owner-supplied portrait |
| `assets/favicon.svg` | Browser icon |
| `.nojekyll` | Disables Jekyll processing on GitHub Pages |

Keep local links relative so they work under the repository URL. Replace the resume at the same filename, and update its `?v=` value in HTML links to avoid serving an older browser-cached copy. Keep meaningful image alt text and dimensions when replacing the portrait.

## Hosting and deployment

GitHub Pages publishes **main → /(root)** with HTTPS enforced. Settings → Pages → Build and deployment uses **Deploy from a branch**. GitHub runs the Pages deployment after a push to main; no separate server, hosting purchase, or custom workflow is required.

Make focused commits for actual changes, then push to main. Check the Pages deployment in GitHub before verifying the live pages. If an update is delayed, wait for deployment completion and refresh the browser.

## Content and privacy

Website descriptions intentionally stay high-level and omit employer metrics. The resume is the exact original PDF the owner requested on December 10, 2026; its contents differ from the abbreviated website descriptions. The AI sentiment report is published unchanged with explicit owner approval.

Projects use the supplied resume, team materials, and LinkedIn text pasted by the owner. LinkedIn itself could not be retrieved. Detect to Protect credits Team 7 and Julian’s poster creation and research contribution; its full documents are not published. Adaptive Assessment uses the year 2025 because the resume and LinkedIn disagree on its starting month.

## Interaction and accessibility

Dark blue is the default. The optional theme toggle remembers the visitor’s choice locally; storage failures are handled. Content, navigation, and native expandable sections work without JavaScript. Motion respects reduced-motion preferences. The site includes semantic landmarks, a skip link, visible keyboard focus, descriptive links, and active-page labels. No analytics or external scripts are loaded.

## Assignment coverage

| Rubric item | Implementation |
| --- | --- |
| Working, reproducible website | Public repository, static files, local preview steps, GitHub Pages |
| Name and contact | Julian Gomez and LinkedIn contact links |
| Personal description and education/experience | UCLA degree, Data Science Engineering minor, three experience entries, six projects |
| Attached CV/resume | View and download links to the supplied PDF |

## Verification and final review

Verified deployment and enforced HTTPS. Checked local assets, cross-page links, anchors, unique IDs, active navigation, and disclosure markup. Tested theme switching with storage available and blocked. The live resume was compared byte-for-byte with the owner’s original PDF.

Automated visual and keyboard browser testing could not complete because Chrome failed to launch in the execution environment. Before submission, review on a phone and desktop, tab through links, toggle themes, expand details, and open both PDFs. These manual checks remain the final review step.
