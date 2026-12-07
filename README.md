# Julian Gomez — personal portfolio

A responsive, buildless portfolio for UCLA Stats 140XP, built with semantic HTML and CSS. No packages, JavaScript, external fonts, or build step are required.

## Preview

From a fresh clone, enter the repository directory and run:

```sh
python3 -m http.server 8000
```

Open http://localhost:8000. You can also open index.html directly.

## Update

- Edit index.html for introduction, education, experience, and contact links.
- Edit styles.css for layout, colors, and typography.
- Replace assets/Julian_Gomez_Resume.pdf with an approved public resume using the same filename.
- The owner approved the supplied resume, its contact details, and its metrics for public release.
- A LinkedIn portrait was not accessible. The introduction uses a text layout until an approved image is supplied.
- No Stats 140XP project materials were supplied, so the experience section fulfills the experience/project requirement.

## GitHub Pages

The site uses relative asset URLs and supports repository-subpath hosting. To reproduce the publishing configuration, select **Settings → Pages → Deploy from a branch → main → /(root)** and Save. The .nojekyll file disables Jekyll processing. No Actions workflow is required.

Repository: https://github.com/julijuann/julian-gomez-portfolio

GitHub Pages is configured to publish main from the repository root.

## Rubric coverage

- Reproducible site: static source, no installation or build required.
- Name and contact: Julian Gomez, LinkedIn, and GitHub.
- Description: UCLA education and three substantive experience entries.
- Resume: view and download links to the attached PDF.

## Verification

Local HTTP checks passed for the page, stylesheet, and PDF. All local links and section anchors resolve, and the PDF matches the approved source byte-for-byte. LinkedIn and GitHub destinations match the supplied URL and connected account. Automated mobile/desktop rendering and keyboard testing could not complete because Chrome failed to launch in the execution environment.

Live site (verified): https://julijuann.github.io/julian-gomez-portfolio/

The live site and resume returned HTTP 200, and the hosted resume matches the approved PDF byte-for-byte.
