# ATITYA — Static Engineering Portfolio

A responsive portfolio built with **HTML, CSS and Vanilla JavaScript**. Open `index.html` directly in a browser — no React, Astro, Vue, Angular, Node.js, Python, backend, npm packages, build tools or local server.

## Structure

```text
portfolio/
├── index.html
├── README.md
├── assets/
│   ├── css/style.css
│   └── js/main.js
└── data/
    ├── profile.js
    ├── skills.js
    ├── projects.js
    ├── experience.js
    └── socials.js
```

## Update your portfolio data

Edit a JavaScript file inside `data/`, save it, and refresh `index.html`. The browser loads these ordinary local scripts in order, so this works with the `file://` protocol too.

- `data/profile.js` — name, introduction, location and about text
- `data/skills.js` — skill categories and technologies
- `data/projects.js` — project title, category, description, technologies, status and link
- `data/experience.js` — education, experience and timeline
- `data/socials.js` — public contact and social links

Each file adds its data to `window.PORTFOLIO_DATA`. The HTML loads all data files before `assets/js/main.js`. No CSV, `fetch()`, backend, server or build step is used.

## Project status and links

Statuses distinguish development, prototype, research, exploration, planning, concepts, academic work and UI prototypes. A project link is displayed only when a destination is known. No unverified email, phone number or street address is published.

## Customize

- Page structure: `index.html`
- Visual design: `assets/css/style.css`
- Rendering and interactions: `assets/js/main.js`
- Editable content: `data/*.js`

Optional Google Fonts are imported by the stylesheet, with system-font fallbacks.
