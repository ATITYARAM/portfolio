# ATITYA — Static Engineering Portfolio

A curated portfolio built with **HTML, CSS and Vanilla JavaScript**. Open `index.html` directly in a browser. It uses no application framework, backend, package manager, build step or local server.

## Structure

```text
portfolio/
├── index.html
├── project.html
├── README.md
├── assets/
│   ├── css/style.css
│   └── js/
│       ├── main.js
│       └── project-detail.js
└── data/
    ├── content.js
    ├── profile.js
    ├── skills.js
    ├── opensource.js
    ├── experience.js
    ├── socials.js
    └── projects/
        ├── manifest.js
        ├── j-bot-rover.js
        ├── foveated-lidar.js
        ├── smart-wristband.js
        ├── student-marketplace.js
        ├── coastal-erosion.js
        ├── sonic-studio.js
        ├── micro-maas.js
        ├── j-scanner.js
        ├── land-record-ocr.js
        ├── green-lab-attendance.js
        └── esp32-ultrasonic-car.js
```

## Project data architecture

Each project owns its overview and full detail information in one file under `data/projects/`.

- `overview` provides the homepage card description, technology tags, progress, status and optional repository URL.
- `details` contains the introduction and ordered detail sections used by the dedicated project page.
- `manifest.js` lists project slugs and filenames in the order they should appear on the homepage.

The homepage loads the manifest and then loads each registered project file. Selecting a card opens `project.html?project=<slug>`; the detail page uses the same manifest to load only the selected project's file.

### Add a new project

1. Create a new file in `data/projects/`, for example `my-project.js`.
2. Register its record using its slug:

```js
window.PORTFOLIO_DATA = window.PORTFOLIO_DATA || {};
window.PORTFOLIO_DATA.projectRecords = window.PORTFOLIO_DATA.projectRecords || Object.create(null);
window.PORTFOLIO_DATA.projectRecords["my-project"] = {
  slug: "my-project",
  title: "My Project",
  category: "Software",
  label: "PROJECT CATEGORY",
  preview: "MY / PROJECT",
  theme: "one",
  overview: {
    description: "A short card overview.",
    technologies: ["JavaScript", "HTML", "CSS"],
    progress: 10,
    status: "In development",
    repositoryUrl: ""
  },
  details: {
    introduction: "A longer introduction for the detail page.",
    sections: [
      {
        title: "Purpose",
        paragraphs: ["Explain the purpose of the project."],
        items: ["Add a specific objective."]
      }
    ]
  }
};
```

3. Add one entry to `data/projects/manifest.js`:

```js
{ slug: "my-project", file: "my-project.js" }
```

4. Refresh `index.html`. The project card and its detail page are generated automatically.

No changes to `index.html`, `main.js` or `project-detail.js` are required when adding an ordinary project.

## Content architecture

- `index.html` — homepage structure and placeholders only.
- `project.html` — shared project detail structure and placeholders only.
- `data/content.js` — page title, navigation, headings, labels and UI copy.
- `data/profile.js` — personal profile and introduction.
- `data/skills.js` — technologies and working areas.
- `data/opensource.js` — selected open-source activity and PR links.
- `data/experience.js` — education and experience timeline.
- `data/socials.js` — verified public links.
- `assets/css/style.css` — visual design and responsive layout.
- `assets/js/main.js` — homepage rendering and interactions.
- `assets/js/project-detail.js` — selected project detail renderer.

Data files use `window.PORTFOLIO_DATA` and ordinary script elements. There are no CSV files, `fetch()` calls, module imports or directory-scanning APIs. This preserves direct `file://` use.

## Accuracy and visual effects

Progress values are estimates based on documented milestones, not measured completion percentages. The background is a CSS starfield with violet accents and subtle movement; scroll reveals use vanilla JavaScript `IntersectionObserver` and respect reduced-motion preferences.

The open-source section distinguishes merged upstream contributions from the Gurukulams Design System fork. A merged PR evidences that specific contribution; it does not imply ownership of the entire upstream project.
