# Static Portfolio

A responsive portfolio built with plain **HTML, CSS and JavaScript**. It works by opening `index.html` directly in a browser — no Python, Node.js, local server, framework, package installation, or build process.

## Structure

```
.
├── index.html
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

## Open the portfolio

Double-click `index.html`, or right-click it and choose your browser. Navigation, responsive menu, section links, and footer year work locally.

## Edit your content

The `data/` folder contains separate CSV reference files for profile, skills, projects, experience, and social links. These are kept separate for easy editing and data management.

**Important:** Browsers block JavaScript from reading local CSV files when an HTML file is opened with the `file://` protocol. To preserve the requirement that the page works by directly opening `index.html`, the page currently uses the static placeholder content in `index.html`; the CSV files are reference data and do not automatically populate the page. Update the corresponding text in `index.html` when changing portfolio content.

## Customize

- Page content: `index.html`
- Visual design: `assets/css/style.css`
- Small interactions: `assets/js/main.js`
- Structured reference data: `data/*.csv`

No external libraries are required. The stylesheet uses a Google Fonts import with system-font fallbacks; the layout and functionality still work without an internet connection.
