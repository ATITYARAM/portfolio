# Static Portfolio

A responsive, wireframe-style personal portfolio built with **plain HTML, CSS and JavaScript**. No React, Astro, build tools, or package installation required.

## Structure

```
.
├── index.html
├── assets/
│   ├── css/
│   │   └── style.css
│   └── js/
│       └── main.js
└── data/
    ├── profile.csv
    ├── skills.csv
    ├── projects.csv
    ├── experience.csv
    └── socials.csv
```

## Run locally

CSV files are loaded using the browser Fetch API, so open the project through a local web server rather than double-clicking `index.html`.

For example, from the repository root:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Edit your portfolio

Update the CSV files inside `data/`:

- `profile.csv` — name, introduction, location, focus and email.
- `skills.csv` — skill categories and tools. Separate items with `|`.
- `projects.csv` — project title, category, description, technologies and URL. Separate technologies with `|`.
- `experience.csv` — education, work, internships and milestones.
- `socials.csv` — social profile labels and URLs.

Keep the first row (CSV headers) unchanged. Quote any value containing a comma.

The initial content is placeholder text; replace it with your own details, project links, and profile image. The hero image is intentionally a placeholder in this wireframe.

## Customize the design

- Layout and colors: `assets/css/style.css`
- Interactions and CSV rendering: `assets/js/main.js`
- Page structure: `index.html`

The site is static and can be hosted using GitHub Pages.
