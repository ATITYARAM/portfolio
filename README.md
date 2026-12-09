# ATITYA — Static Engineering Portfolio

A responsive portfolio built with **HTML, CSS and Vanilla JavaScript**. It is designed to work by opening `index.html` directly in a browser — no React, Astro, Vue, Angular, Node.js, Python, backend, npm packages, build tools or local server.

## Structure

```text
portfolio/
├── index.html
├── README.md
├── assets/
│   ├── css/style.css
│   └── js/main.js
└── data/
    ├── profile.csv
    ├── skills.csv
    ├── projects.csv
    ├── experience.csv
    └── socials.csv
```

## Open

Double-click `index.html` and open in Chrome or Firefox. Navigation, responsive menu, section highlighting, project filters and footer year are implemented in vanilla JavaScript.

## Data files and file:// compatibility

The CSV files are separate, editable reference data. The website content is kept in static HTML/JavaScript so direct `file://` operation does not depend on browser fetch permissions. **Do not use fetch() to load the CSV files locally.** When editing portfolio content, update the corresponding page content and its CSV reference together.

## Content accuracy

Project statuses distinguish development, prototype, research, exploration, planning, concepts and academic work. Links are only included where a known destination is available; some generic GitHub profile links are used where a specific project repository URL has not been confirmed. Personal email and street address are not published because no verified public values were provided.

## Customize

- Content and page structure: `index.html`
- Visual design: `assets/css/style.css`
- Interactions: `assets/js/main.js`
- Separate editable reference data: `data/*.csv`

The stylesheet imports optional Google Fonts; system fallbacks preserve layout when offline.
