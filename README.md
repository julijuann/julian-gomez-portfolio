# Julian Gomez — personal portfolio

A responsive, buildless portfolio for UCLA Stats 140XP, built with semantic HTML and CSS. No packages, external fonts, or build step are required. Optional vanilla JavaScript adds a persistent theme toggle, entrance animations, and pointer glows; all content and links work without it.

## Preview

From a fresh clone, enter the repository directory and run:

```sh
python3 -m http.server 8000
```

Open http://localhost:8000. You can also open index.html directly.

## Update

- Edit index.html for introduction, education, contact, and page previews.
- Edit experience.html for roles and expandable work summaries.
- Edit project.html for project summaries, section anchors, and expandable research notes.
- Edit styles.css for layout, colors, and typography.
- Replace assets/Julian_Gomez_Resume.pdf with an approved public resume using the same filename.
- The resume PDF is the exact file supplied by the owner on December 10, 2026, replacing the shortened version at their explicit request. Keep website summaries high-level; do not automatically copy resume metrics into the pages.
- The home-page portrait is the owner-supplied assets/julian-gomez.png. Keep its square framing; update the HTML dimensions and alt text if replacing it.
- Detect to Protect is summarized from the supplied Team 7 report, poster, and presentation. Findings are credited to the team. Julian created the poster and contributed research, as confirmed by him. Full project documents are not published.

## GitHub Pages

The site uses relative asset URLs and supports repository-subpath hosting. To reproduce the publishing configuration, select **Settings → Pages → Deploy from a branch → main → /(root)** and Save. The .nojekyll file disables Jekyll processing. No Actions workflow is required.

Repository: https://github.com/julijuann/julian-gomez-portfolio

GitHub Pages is configured to publish main from the repository root.

## Rubric coverage

- Reproducible site: static source, no installation or build required.
- Name and contact: Julian Gomez, LinkedIn, and GitHub.
- Description: UCLA education, three experience entries, and a STATS 140XP team project.
- Resume: view and download links to the attached PDF.

## Verification

Local HTTP checks passed for the page, stylesheet, and PDF. All local links and section anchors resolve, and the public PDF was rendered and visually reviewed. LinkedIn and GitHub destinations match the supplied URL and connected account. Automated mobile/desktop rendering and keyboard testing could not complete because Chrome failed to launch in the execution environment.

Live site (verified): https://julijuann.github.io/julian-gomez-portfolio/

The live site and resume returned HTTP 200, and the hosted resume is checked against the current public PDF.

## Development

Make small commits for actual changes: content, styling, accessibility, or documentation. Use current dates and descriptive messages. Do not fabricate or backdate development history. The design uses an original blue minimalist layout, without copied reference-site code or UCLA logos.

## Multi-page navigation

Home, Experience, and Projects are standalone HTML pages with shared styling. All links are relative for GitHub Pages subpath support. Native details/summary elements provide keyboard-accessible disclosures without JavaScript. Cross-page links, assets, unique IDs, active-page labels, and disclosure markup are checked across all three pages. Browser-based rendering remains unverified in this environment.

## Theme and motion

Dark blue is the default. theme.js restores a saved light/dark preference before rendering; interactions.js manages the toggle and decorative effects. Storage failures are handled. Reduced-motion preferences disable animations and pointer effects. No analytics or external scripts are loaded. Theme toggling was tested with storage enabled and blocked; cross-page assets and links passed checks. Browser visual testing remains unverified.

The public LinkedIn profile could not be retrieved; project updates use the LinkedIn text pasted by the owner.

## Project sources and publication

CORSAIR Sentiment Analytics and Adaptive Assessment Modeling are summarized from the owner’s resume, without client metrics. Public Sentiment Towards AI is summarized from the team report listing Julian as an author. Detect to Protect retains Team 7 attribution and Julian’s confirmed contribution. The owner supplied LinkedIn project text for Ziggma stock analysis, CORSAIR, adaptive assessment, café recommendations, and AI sentiment research. The original Public Sentiment Towards AI report is published unchanged with explicit owner approval. The adaptive assessment start month differs between the resume (October) and LinkedIn (September), so the website uses the undisputed year, 2025.

Hosting verified December 9, 2026: GitHub Pages serves the main branch at the repository root, HTTPS is enforced, and the deployment is successful. Pushing to main triggers the next Pages build; no separate server or paid hosting is needed for this static site.
