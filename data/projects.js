/* Curated featured projects only. Edit this file and refresh index.html.
   Keep statuses precise; an idea or prototype is not presented as a finished product. */
window.PORTFOLIO_DATA = window.PORTFOLIO_DATA || {};
window.PORTFOLIO_DATA.projects = [
  {
    title: "J-BOT Rover",
    category: "Robotics & Embedded",
    label: "AUTONOMOUS ROBOTICS · HARDWARE",
    description: "Raspberry Pi 5 autonomous rover built around a rocker-bogie suspension concept. The design includes a servo-actuated tilting LiDAR for environmental scanning, with ROS 2 SLAM over uneven terrain as the goal. Current repository work covers environment setup, ESP32-S3 bring-up and firmware foundations; full autonomous SLAM is still a development objective.",
    technologies: ["Raspberry Pi 5", "ROS 2", "LiDAR", "ESP32-S3", "Rust"],
    status: "In development",
    preview: "J-BOT / ROVER SYSTEM",
    theme: "one",
    url: "https://github.com/ATITYARAM/J-Bot-RoVer"
  },
  {
    title: "Coastal Erosion Monitoring",
    category: "Research & Data",
    label: "GEOSPATIAL · REMOTE SENSING",
    description: "Research into satellite-based coastal change analysis across southern India. Work includes Landsat Collection 2 Level-2 and Sentinel-2 imagery exploration, STAC catalogues, GeoTIFF processing and GDAL-based preparation for repeatable shoreline studies across a 2015–2025 study window. This is a research pipeline, not a validated erosion-prediction product.",
    technologies: ["Landsat", "Sentinel-2", "STAC", "GeoTIFF", "GDAL"],
    status: "Research",
    preview: "COASTAL / EARTH DATA",
    theme: "two",
    url: ""
  },
  {
    title: "Micro_Maas",
    category: "Software",
    label: "CAMPUS PLATFORM · PRODUCT ENGINEERING",
    description: "A campus Mobility-as-a-Service and student-services platform concept. The work brings together printing and food pre-orders, vendor workflows and a walking-focused campus map with gate-aware pedestrian routing and a constrained map view. It is being developed as a practical campus platform, not presented as a completed public service.",
    technologies: ["Astro", "JavaScript", "Maps", "Pedestrian routing", "Product design"],
    status: "Development",
    preview: "CAMPUS / MOBILITY",
    theme: "four",
    url: ""
  },
  {
    title: "Foveated 2.5D LiDAR Mapping",
    category: "Robotics & Embedded",
    label: "OPEN-SOURCE · MAPPING ALGORITHM",
    description: "Contributed a substantial rewrite of a 2.5D LiDAR pipeline: 128-ring synthetic LiDAR generation, foveated 3D-to-2.5D grid conversion, multi-resolution cell bands, elevation and occupancy layers, raw-point source mapping, validation and tests. Prediction, semantic and confidence layers were explicitly left for future work.",
    technologies: ["LiDAR", "Python", "2.5D grids", "Algorithm design", "Validation"],
    status: "Core contribution merged",
    preview: "FOVEATED / 2.5D GRID",
    theme: "three",
    url: "https://github.com/jipsy-danger/2.5D"
  },
  {
    title: "Green Lab Attendance",
    category: "Software",
    label: "SYSTEMS · ATTENDANCE AUTOMATION",
    description: "Attendance and time-tracking system with browser registration, entry/exit records and a server-side two-hour session limit. My fork work includes a secondary Supabase schema and a separate Cloudflare Worker path. Automatic expiry is designed to be enforced by backend scheduling and API checks, not by a student’s device timer.",
    technologies: ["JavaScript", "Supabase", "Cloudflare Workers", "PostgreSQL"],
    status: "Fork improvements",
    preview: "ATTENDANCE / TIME SYSTEM",
    theme: "six",
    url: "https://github.com/ATITYARAM/green-lab-attendance"
  },
  {
    title: "Sonic Studio",
    category: "Software",
    label: "DESKTOP SOFTWARE · AUDIO",
    description: "Desktop audio workflow for importing video and working with three aligned tracks: original audio, vocal-only audio and background/theme audio. Work has focused on the track interface, interaction model and speaker-separation pipeline; it remains under development.",
    technologies: ["JavaScript", "Vite", "Audio processing", "Speaker separation"],
    status: "Development",
    preview: "SONIC / THREE TRACKS",
    theme: "five",
    url: "https://github.com/jipsy-danger/sonic-studio"
  },
  {
    title: "Intelligent Land Record Digitization & Validation",
    category: "AI & Vision",
    label: "DOCUMENT INTELLIGENCE · SIH26018",
    description: "Academic challenge project focused on extracting and structuring information from land-record documents for validation. Work discussed in the project history includes PDF/OCR extraction stages and a Rust-oriented PDF-to-JSON pipeline. The repository is private, so no public code link is shown.",
    technologies: ["OCR", "PDF processing", "Rust", "JSON validation"],
    status: "Development · private",
    preview: "LAND RECORD / OCR",
    theme: "seven",
    url: ""
  }
];