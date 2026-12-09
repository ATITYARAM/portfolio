# ATITYA — Static Engineering Portfolio

A responsive personal portfolio built with **HTML, CSS and Vanilla JavaScript**. Open `index.html` directly in a browser — no React, Astro, Vue, Angular, Node.js, Python, backend, npm packages, build tools or local server.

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

## Open locally

Double-click `index.html` and open it in Chrome or Firefox. Navigation, responsive mobile menu, active-section indication, project category filters, known project links and footer year are implemented with vanilla JavaScript.

## CSV and file:// compatibility

The CSV files are separate, editable reference data. The page renders from static HTML and embedded JavaScript data. It deliberately does **not** use `fetch()` to read local CSV files because browsers restrict that under the `file://` protocol. When content changes, update the matching CSV and embedded/page content together.

## Project status and links

The project index includes software, AI, robotics, design, research and coursework entries. Status labels distinguish development, prototype, research, exploration, planning, concepts, academic work and UI prototypes. A project link is shown only where a known destination is available. No street address, phone number or unverified email is published.

## Customize

- Page structure and copy: `index.html`
- Visual design: `assets/css/style.css`
- Interactions and embedded project index: `assets/js/main.js`
- Separate editable reference data: `data/*.csv`

Optional Google Fonts are imported by the stylesheet, with system-font fallbacks. The layout and interactions work without that external font connection.
