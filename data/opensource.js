/* Selected merged open-source contributions. PR links point to the upstream repositories. */
window.PORTFOLIO_DATA = window.PORTFOLIO_DATA || {};
window.PORTFOLIO_DATA.openSource = [
  {
    project: "Foveated 2.5D LiDAR Mapping",
    repository: "jipsy-danger / 2.5D",
    area: "ROBOTICS · ALGORITHM ENGINEERING",
    contribution: "Rewrote the 2.5D core pipeline: synthetic 128-ring LiDAR frames, foveated 3D-to-2.5D grids, 5/10/20/40 cm resolution bands, elevation and occupancy data, exact source-point mapping, validation, test runner and algorithm documentation. Prediction and semantic/confidence layers were deliberately left out of that contribution.",
    result: "Merged core rewrite",
    links: [
      { label: "Merged PR #1", url: "https://github.com/jipsy-danger/2.5D/pull/1" },
      { label: "Repository", url: "https://github.com/jipsy-danger/2.5D" }
    ]
  },
  {
    project: "TNEBooks · Tamil Nadu learning content",
    repository: "tnebooks / 12th-maths · 10th-science",
    area: "EDUCATION · DOCUMENTATION · MATH RENDERING",
    contribution: "Contributed Tamil and English Class 12 Mathematics chapter content split into section-wise Markdown, improved Goldmark passthrough configuration for KaTeX math delimiters, added chapter summary metadata, and added curated Manarkeni video and PhET simulation references to science learning content.",
    result: "Multiple merged PRs",
    links: [
      { label: "Maths PR #11", url: "https://github.com/tnebooks/12th-maths/pull/11" },
      { label: "Maths PR #42", url: "https://github.com/tnebooks/12th-maths/pull/42" },
      { label: "Science PR #149", url: "https://github.com/tnebooks/10th-science/pull/149" }
    ]
  },
  {
    project: "CompUINS · Products catalogue",
    repository: "ramprakashrmd / compuins",
    area: "WEB ENGINEERING · PRODUCT CATALOGUE",
    contribution: "Added the Products catalogue workflow, including product archive/file handling and thumbnail metadata, then corrected homepage routing so the Products destination resolves under the custom domain path.",
    result: "Merged PRs #11 and #13",
    links: [
      { label: "Products PR #11", url: "https://github.com/ramprakashrmd/compuins/pull/11" },
      { label: "Routing PR #13", url: "https://github.com/ramprakashrmd/compuins/pull/13" }
    ]
  },
  {
    project: "CampusMaaS · Campus workflows",
    repository: "RakhulJM / Micro_Maas",
    area: "PRODUCT ENGINEERING · DOCUMENT CONVERSION",
    contribution: "Contributed to campus access and map/UI workflows, alongside server-side Office-document-to-PDF conversion improvements. A later change selected the appropriate PDF export filter for presentations, spreadsheets and word-processing files.",
    result: "Merged collaboration PRs",
    links: [
      { label: "Document conversion PR #24", url: "https://github.com/RakhulJM/Micro_Maas/pull/24" },
      { label: "Format-specific PDF export PR #26", url: "https://github.com/RakhulJM/Micro_Maas/pull/26" }
    ]
  }
];