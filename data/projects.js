/* Featured projects ordered to match the connected ATITYARAM GitHub repository list.
   Projects in other workspaces are kept after the account-owned repository sequence.
   Edit this file and refresh index.html to update the cards. */
window.PORTFOLIO_DATA = window.PORTFOLIO_DATA || {};
window.PORTFOLIO_DATA.projects = [
  {
    title: "J-BOT Rover",
    category: "Robotics & Embedded",
    label: "GITHUB REPOSITORY · J-BOT-ROVER",
    description: "Raspberry Pi 5 autonomous rover concept using a rocker-bogie suspension and a servo-actuated tilting LiDAR for environmental scanning. The repository documents ROS 2 SLAM as the goal, plus environment setup, ESP32-S3 bring-up and firmware foundations. Full autonomous SLAM remains a development objective.",
    technologies: ["Raspberry Pi 5", "ROS 2", "LiDAR", "ESP32-S3", "Rust"],
    status: "In development",
    preview: "J-BOT / ROVER SYSTEM",
    theme: "one",
    url: "https://github.com/ATITYARAM/J-Bot-RoVer"
  },
  {
    title: "Coastal Erosion Monitoring",
    category: "Research & Data",
    label: "GITHUB REPOSITORY · SATELLITE-IMAGERY",
    description: "Research into satellite-based coastal change analysis across southern India. Work includes Landsat Collection 2 Level-2 and Sentinel-2 exploration, STAC catalogues, GeoTIFF processing and GDAL-based preparation for a repeatable 2015–2025 study window. This is a research pipeline, not a validated erosion-prediction product.",
    technologies: ["Landsat", "Sentinel-2", "STAC", "GeoTIFF", "GDAL"],
    status: "Research",
    preview: "COASTAL / EARTH DATA",
    theme: "two",
    url: "https://github.com/ATITYARAM/satellite-imagery"
  },
  {
    title: "JARVIS — Local System Companion",
    category: "Software",
    label: "PRIVATE GITHUB REPOSITORY · JARVIS",
    description: "Rust-based local-first assistant with a persistent interactive session, deterministic natural-language intent routing and a capability registry. The repository documents system specifications, GPU status, connected devices, package operations, Windows/WSL connection and Android-control foundations. Context, memory, planning/reasoning and local AI are marked as planned capabilities.",
    technologies: ["Rust", "Linux", "Capability architecture", "Shell integration", "Android"],
    status: "In development · private",
    preview: "JARVIS / LOCAL SYSTEMS",
    theme: "five",
    url: ""
  },
  {
    title: "EXT-TA — Tamil PDF OCR Pipeline",
    category: "AI & Vision",
    label: "PRIVATE GITHUB REPOSITORY · EXT-TA",
    description: "PDF extraction workflow documented for Tamil educational documents. The repository README describes Surya OCR served through llama.cpp and batch execution for a single PDF, selected multiple PDFs or an entire input folder. This is document-processing infrastructure; it is not presented as a completed land-record validation product.",
    technologies: ["OCR", "Surya", "llama.cpp", "Python", "PDF processing"],
    status: "Development · private",
    preview: "DOCUMENT / OCR PIPELINE",
    theme: "seven",
    url: ""
  },
  {
    title: "Green Lab Attendance",
    category: "Software",
    label: "GITHUB REPOSITORY · GREEN-LAB-ATTENDANCE",
    description: "Attendance and time-tracking system with browser registration, QR entry/exit and a server-side two-hour session limit. Your fork includes commits for a secondary Supabase schema and a separate Cloudflare Worker path. Automatic expiry is designed to be enforced by backend scheduling and API checks, not by a student’s device timer.",
    technologies: ["JavaScript", "Supabase", "Cloudflare Workers", "PostgreSQL"],
    status: "Fork improvements",
    preview: "ATTENDANCE / TIME SYSTEM",
    theme: "six",
    url: "https://github.com/ATITYARAM/green-lab-attendance"
  },
  {
    title: "Micro_Maas",
    category: "Software",
    label: "PRIVATE GITHUB REPOSITORY · MICRO_MAAS",
    description: "Campus Mobility-as-a-Service and student-services platform. Work spans printing and food pre-orders, vendor workflows, campus access rules and a walking-focused campus map with gate-aware pedestrian routing. This is an active development project, not a completed public service.",
    technologies: ["Astro", "JavaScript", "Maps", "Pedestrian routing", "Product design"],
    status: "Development · private",
    preview: "CAMPUS / MOBILITY",
    theme: "four",
    url: ""
  },
  {
    title: "Sonic Studio",
    category: "Software",
    label: "OTHER WORKSPACE · SONIC-STUDIO",
    description: "Desktop audio workflow for importing video and working with three aligned tracks: original audio, vocal-only audio and background/theme audio. Work has focused on the track interface, interaction model and speaker-separation pipeline; it remains under development.",
    technologies: ["JavaScript", "Vite", "Audio processing", "Speaker separation"],
    status: "Development · private workspace",
    preview: "SONIC / THREE TRACKS",
    theme: "five",
    url: ""
  }
];