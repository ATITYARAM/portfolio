/* Independent project record. Edit this file to update its card and detail page. */
window.PORTFOLIO_DATA = window.PORTFOLIO_DATA || {};
window.PORTFOLIO_DATA.projectRecords = window.PORTFOLIO_DATA.projectRecords || Object.create(null);
window.PORTFOLIO_DATA.projectRecords["green-lab-attendance"] = {
  "slug": "green-lab-attendance",
  "title": "Green Lab Attendance",
  "category": "Software",
  "label": "ATTENDANCE · SUPABASE & CLOUDFLARE",
  "preview": "ATTENDANCE / TIME SYSTEM",
  "theme": "three",
  "overview": {
    "description": "Attendance workflow with browser registration, QR entry/exit, session history and a server-side two-hour expiry through Supabase and a Cloudflare Worker. The core attendance flow is documented in the repository; administrative reporting and additional management features remain open.",
    "technologies": [
      "JavaScript",
      "Supabase",
      "Cloudflare Workers",
      "PostgreSQL",
      "QR workflow"
    ],
    "progress": 75,
    "status": "Core workflow implemented",
    "repositoryUrl": "https://github.com/ATITYARAM/green-lab-attendance"
  },
  "details": {
    "introduction": "Green Lab Attendance is a lightweight web application for recording student entry, exit and time spent in the Green Lab. Its design keeps attendance state on the backend so a student device is not responsible for enforcing the time limit.",
    "sections": [
      {
        "title": "Core attendance workflow",
        "items": [
          "Student registers a browser using their Student ID and name.",
          "A random browser identifier is stored locally for that browser.",
          "The home page checks the current attendance session through the backend.",
          "Entry is available when the student is outside the lab; Exit is available while a session is active.",
          "Attendance history displays recent sessions with India Standard Time formatting."
        ]
      },
      {
        "title": "QR entry and exit",
        "paragraphs": [
          "Separate entry and exit pages support QR-based actions. The QR code opens the corresponding page; attendance state and recording are handled by the application and Worker API."
        ]
      },
      {
        "title": "Two-hour session rule",
        "items": [
          "Each entry has a server-side two-hour validity window.",
          "A manual exit closes the active session and records the duration.",
          "Supabase Cron checks for expired sessions every minute and records automatic exits at 120 minutes.",
          "The API also checks expiry synchronously, so avoiding a page refresh does not keep a session valid."
        ]
      },
      {
        "title": "Architecture",
        "items": [
          "Astro frontend deployed as a static site through GitHub Pages.",
          "Supabase Auth for browser authentication.",
          "Cloudflare Worker for authenticated attendance API requests.",
          "Supabase PostgreSQL for students, browser registrations and attendance sessions.",
          "Legacy FastAPI backend remains in the repository for reference/local development and is not required by the hosted workflow."
        ]
      },
      {
        "title": "Known boundaries and next stages",
        "paragraphs": [
          "The browser identifier is a locally stored random value, not a physical device identifier. Clearing site data or changing browsers can require registration again.",
          "Administrative reporting and further attendance-management features remain possible extensions."
        ]
      }
    ]
  }
};
