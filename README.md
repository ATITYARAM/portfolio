# ATITYA — Static Engineering Portfolio

A curated portfolio built with **HTML, CSS and Vanilla JavaScript**. Open `index.html` directly in a browser. It uses no application framework, backend, package manager, build step or local server.

## Structure

```text
portfolio/
├── index.html                 # Structural template and empty content slots
├── README.md
├── assets/
│   ├── css/style.css          # Visual design and responsive layout
│   └── js/main.js             # Data rendering and interactions
└── data/
    ├── content.js             # Page title, navigation, headings, labels and UI copy
    ├── profile.js             # Personal profile and introduction
    ├── skills.js              # Technologies and working areas
    ├── projects.js             # Featured projects, status and progress
    ├── opensource.js           # Selected open-source activity and PR links
    ├── experience.js           # Education and experience timeline
    └── socials.js              # Verified public links
```

## Content architecture

`index.html` is the page template: it defines the semantic sections, layout containers and placeholders. It should not hold editable portfolio copy or duplicate fallback text.

All editable text and portfolio data live in separate JavaScript files under `data/`. In particular:

- `data/content.js` controls the browser title and description, navigation, section headings, labels, button text, accessibility labels, About facts and footer copy.
- `data/profile.js` controls the personal profile and introduction.
- `data/skills.js` controls the skills cards.
- `data/projects.js` controls featured project cards, statuses and progress estimates.
- `data/opensource.js` controls open-source cards and their source/PR links.
- `data/experience.js` controls the education and experience timeline.
- `data/socials.js` controls public profile links.

Each data file adds its values to `window.PORTFOLIO_DATA`. The HTML loads every data file before `assets/js/main.js`, which renders the placeholders after parsing. Ordinary relative script references preserve direct `file://` use; there are no CSV files, `fetch()` calls or module imports that require a server.

## Project and contribution accuracy

The portfolio deliberately shows a selected set of projects rather than a complete repository dump. Progress values are estimates based on documented implementation milestones, not measured completion percentages.

The open-source section currently shows three items: TNEBooks (merged upstream PRs), Gurukulams Design System (a forked workspace, explicitly not presented as a merged upstream contribution), and CompUINS (merged upstream PRs). Links point to the relevant upstream pull requests or repositories. A merged PR evidences that specific contribution; it does not imply ownership of the entire upstream project.

Private work is described without exposing private repository links or credentials. No unverified contact details are published.

## Visual effects

The background is generated entirely in CSS: a near-black starfield with subtle violet nebula glows and a slow star drift/twinkle. Scroll reveals use vanilla JavaScript `IntersectionObserver` to add restrained 3D perspective transitions as sections and cards enter view. No image assets or animation libraries are required. Browsers or users requesting reduced motion receive the non-animated layout.

## Updating the portfolio

1. Edit the relevant file under `data/`.
2. Preserve the `window.PORTFOLIO_DATA` object and its existing data keys.
3. Save and refresh `index.html`.

Use `index.html` only when changing page structure or adding/removing a section. Use `assets/css/style.css` for visual changes and `assets/js/main.js` for rendering or interaction behavior.
