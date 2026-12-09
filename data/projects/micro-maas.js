/* Independent project record. Edit this file to update its card and detail page. */
window.PORTFOLIO_DATA = window.PORTFOLIO_DATA || {};
window.PORTFOLIO_DATA.projectRecords = window.PORTFOLIO_DATA.projectRecords || Object.create(null);
window.PORTFOLIO_DATA.projectRecords["micro-maas"] = {
  "slug": "micro-maas",
  "title": "Micro_Maas",
  "category": "Software",
  "label": "CAMPUS MAAS · STUDENT SERVICES",
  "preview": "CAMPUS / MOBILITY",
  "theme": "seven",
  "overview": {
    "description": "Campus Mobility-as-a-Service platform with a campus map, pedestrian routing, gate-aware access rules and student service workflows for printing and food orders. The map and user-routing foundation are documented in the repository; broader service and vendor flows remain under development.",
    "technologies": [
      "Astro",
      "JavaScript",
      "Campus maps",
      "Pedestrian routing",
      "Vendor workflows"
    ],
    "progress": 55,
    "status": "Active development",
    "repositoryUrl": ""
  },
  "details": {
    "introduction": "Micro_Maas is a campus-focused MaaS and student-services platform. Its map experience is designed around walking inside the campus, while the wider platform includes practical student services such as print ordering and food pre-orders.",
    "sections": [
      {
        "title": "Campus map and routing",
        "items": [
          "Campus map with mapped buildings, gates and pedestrian paths.",
          "Point A and Point B selection in the user map.",
          "Walking route calculation on the active pedestrian network.",
          "Gate-aware route checks using configured campus access rules.",
          "User-facing map separated from developer and map-editing controls."
        ]
      },
      {
        "title": "Student services",
        "paragraphs": [
          "The wider platform work includes pre-printing and food pre-ordering workflows, vendor-facing screens and campus contact/service ideas. These areas are under development and are not presented as fully deployed services."
        ]
      },
      {
        "title": "Access rules",
        "paragraphs": [
          "The documented user map includes access-rule checking for campus gates. Project history also records work on rule-specific routing and user selection needed to evaluate some campus access restrictions."
        ]
      },
      {
        "title": "Technology and structure",
        "items": [
          "Astro-based web application.",
          "JavaScript for application behavior and map interactions.",
          "Geospatial campus data and a pedestrian network.",
          "Separate user and vendor/service workflows."
        ]
      },
      {
        "title": "Next development stages",
        "items": [
          "Complete and validate campus path and gate datasets.",
          "Test route correctness for real campus journeys.",
          "Finish print and food ordering workflows and vendor operations.",
          "Validate access rules with campus policy owners.",
          "Prepare a stable deployable release."
        ]
      }
    ]
  }
};
