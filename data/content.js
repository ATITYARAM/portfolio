/* All editable interface copy, labels, navigation and accessibility text. */
window.PORTFOLIO_DATA = window.PORTFOLIO_DATA || {};
window.PORTFOLIO_DATA.content = {
  pageTitle: "ATITYA — Engineer",
  pageDescription: "ATITYA — Computer Science Engineering student working across software, systems, robotics and research.",
  menuLabel: "Menu",
  navigation: [
    { label: "About", href: "#about" },
    { label: "Stack", href: "#skills" },
    { label: "Work", href: "#projects" },
    { label: "Open source", href: "#opensource" },
    { label: "Journey", href: "#journey" },
    { label: "Contact ↗", href: "#contact", className: "nav-contact" }
  ],
  accessibility: {
    homeLink: "ATITYA home",
    menuToggle: "Toggle navigation",
    navigation: "Main navigation",
    abstractVisual: "Abstract engineering visual",
    skills: "Technical skills",
    projectFilters: "Filter projects",
    projects: "Featured projects",
    openSource: "Open-source activity",
    experience: "Education and experience",
    socialLinks: "Social links",
    progress: "Development progress for",
    openProject: "Open project:"
  },
  hero: {
    actions: {
      work: "Selected work",
      openSource: "Open-source contributions"
    },
    meta: {
      locationLabel: "BASED IN",
      institutionLabel: "CURRENTLY"
    },
    visual: {
      topLeft: "FIELD NOTES / 01",
      topRight: "SOFTWARE × HARDWARE",
      lineOne: "IDEAS",
      lineTwo: "INTO",
      lineThree: "SYSTEMS",
      subline: "BUILD · TEST · REFINE",
      bottomLeft: "ENGINEERING IN PROGRESS",
      bottomRight: "◌ 01 — 04"
    },
    scrollCue: "SCROLL TO EXPLORE"
  },
  about: {
    sectionLabel: "01 / ABOUT",
    headingLead: "Build across",
    headingAccent: "boundaries.",
    facts: [
      { title: "Systems thinking", detail: "Understand the whole stack" },
      { title: "Hands-on engineering", detail: "Prototype and validate" },
      { title: "Open collaboration", detail: "Contribute beyond my repos" }
    ]
  },
  skills: {
    sectionLabel: "02 / TOOLKIT",
    headingLead: "Stack &",
    headingAccent: "working areas."
  },
  projects: {
    sectionLabel: "03 / FEATURED WORK",
    headingLead: "Selected systems",
    headingAccent: "& research.",
    countLabel: "FEATURED /",
    filters: [
      { label: "All work", value: "all" },
      { label: "Software", value: "Software" },
      { label: "AI & Vision", value: "AI & Vision" },
      { label: "Robotics", value: "Robotics & Embedded" },
      { label: "Research", value: "Research & Data" }
    ],
    note: "Progress percentages are estimates based on documented milestones. Untested integrations and unvalidated prediction models are not counted as complete."
  },
  openSource: {
    sectionLabel: "04 / COMMUNITY WORK",
    headingLead: "Open source,",
    headingAccent: "community contributions.",
    intro: "Selected open-source activity: merged upstream pull requests alongside work maintained in a forked design-system repository."
  },
  journey: {
    sectionLabel: "05 / JOURNEY",
    headingLead: "Learning by",
    headingAccent: "building."
  },
  contact: {
    sectionLabel: "06 / CONTACT",
    headingLead: "Ideas start",
    headingAccent: "with a conversation."
  },
  footer: {
    technologyLine: "BUILT WITH HTML · CSS · JAVASCRIPT",
    backToTop: "BACK TO TOP ↑",
    copyright: "©"
  },
  projectPage: {
    defaultTitle: "Project details | ATITYA — Engineer",
    defaultDescription: "Detailed project notes and implementation overview.",
    backLink: "← Back to all projects",
    bottomBackLink: "← Back to all projects",
    loading: "Loading project details…",
    cardAction: "VIEW DETAILS ↗",
    overviewEyebrow: "PROJECT OVERVIEW",
    overviewHeading: "Overview",
    technologyHeading: "Technologies",
    repositoryLink: "Open repository ↗",
    detailsEyebrow: "PROJECT NOTES",
    detailsHeading: "Project details",
    missingSlug: "No project was selected. Return to the portfolio and choose a project.",
    notFound: "This project is not registered in the project manifest.",
    notFoundTitle: "Project not found | ATITYA — Engineer",
    loadError: "Unable to load this project's details. Check the project file and its manifest entry."
  },
  projectProgressLabel: "DEVELOPMENT PROGRESS",
  fallbacks: {
    skillCategory: "Skills",
    projectPreview: "PROJECT",
    projectTitle: "Untitled project",
    projectLabel: "PROJECT",
    openSourceArea: "OPEN SOURCE",
    openSourceResult: "CONTRIBUTION"
  }
};
