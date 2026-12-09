# ATITYA — Static Engineering Portfolio

A curated engineering portfolio built with **HTML, CSS and Vanilla JavaScript**. Open `index.html` directly in a browser — no React, Astro, Vue, Angular, Node.js, Python, backend, npm packages, build tools or local server.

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
    ├── opensource.js
    ├── experience.js
    └── socials.js
```

## Update portfolio content

Edit a JavaScript file inside `data/`, save it, and refresh `index.html`. These files are loaded with ordinary local script references, so the site works directly under the `file://` protocol.

- `data/profile.js` — introduction and profile details
- `data/skills.js` — technologies and working areas
- `data/projects.js` — curated featured projects and their status
- `data/opensource.js` — selected merged open-source contributions and upstream PR links
- `data/experience.js` — education and experience timeline
- `data/socials.js` — verified public links

All data files define properties on `window.PORTFOLIO_DATA` and load before `assets/js/main.js`. No CSV files or `fetch()` calls are used.

## Project selection and accuracy

The page intentionally shows a small selection of substantial projects rather than a full activity dump. Projects are labelled as development, research, prototype, fork improvements or private work. The open-source section links to selected merged pull requests in their upstream repositories. A merged PR link is evidence of that specific contribution; it does not imply ownership of the entire upstream project.

Private work is described without exposing repository links or confidential details. No unverified phone number, email address or street address is published.

## Customize

- Structure: `index.html`
- Visual design: `assets/css/style.css`
- Rendering and interactions: `assets/js/main.js`
- Editable content: `data/*.js`
