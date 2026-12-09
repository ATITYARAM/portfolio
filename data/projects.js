/* Curated project list in the exact order requested.
   Progress percentages are estimates based on documented implementation milestones. */
window.PORTFOLIO_DATA = window.PORTFOLIO_DATA || {};
window.PORTFOLIO_DATA.projects = [
  {
    title: "J-BOT Rover — Hardware Foveated LiDAR",
    category: "Robotics & Embedded",
    label: "HARDWARE ROBOTICS · J-BOT ROVER",
    description: "Raspberry Pi 5 and ESP32-S3 rover platform planned around rocker-bogie mobility and a servo-actuated LiDAR head. Current milestones cover the development environment, Rust workspace, ESP32 detection and firmware scaffolding. Physical assembly, motor control, sensor integration and autonomous mapping are not yet verified as complete.",
    technologies: ["Raspberry Pi 5", "ESP32-S3", "Rust", "ROS 2", "LiDAR"],
    progress: 15,
    status: "Hardware foundation",
    preview: "J-BOT / HARDWARE",
    theme: "one",
    url: "https://github.com/ATITYARAM/J-Bot-RoVer"
  },
  {
    title: "Foveated LiDAR View — Software",
    category: "AI & Vision",
    label: "SOFTWARE PROTOTYPE · 2.5D MAPPING",
    description: "Software prototype for foveated 3D-to-2.5D LiDAR mapping. Implemented work includes synthetic ray generation, multi-resolution 5/10/20/40 cm grids, elevation and occupancy aggregation, source-point mapping, validation and tests. Semantic layers, confidence modelling and prediction/ranking are not part of the completed prototype.",
    technologies: ["Python", "LiDAR", "2.5D grids", "Occupancy mapping", "Multi-resolution"],
    progress: 65,
    status: "Prototype stage",
    preview: "FOVEATED / 2.5D",
    theme: "two",
    url: "https://github.com/jipsy-danger/2.5D"
  },
  {
    title: "Smart WristBand",
    category: "Robotics & Embedded",
    label: "WEARABLE · GPS & LONG-RANGE IOT",
    description: "Wearable safety and navigation system using GPS modules, geofencing, LoRa communication and emergency alerts. The repository documents the architecture and component stack; end-to-end device operation and field-tested long-range communication are not verified as complete.",
    technologies: ["ESP32", "NEO-6M / NEO-7M GPS", "LoRa", "Geofencing", "IoT"],
    progress: 25,
    status: "Architecture & prototype",
    preview: "WRISTBAND / NAVIGATION",
    theme: "three",
    url: "https://github.com/ATITYARAM/Smart-WristBand"
  },
  {
    title: "Student Project Marketplace",
    category: "Software",
    label: "MARKETPLACE · STUDENT PROJECT ECOSYSTEM",
    description: "Student-focused multi-vendor hub for project components and support services such as PCB fabrication and 3D printing. Vendor evaluation, fulfilment options, India Post/self-pickup concepts and the platform-to-vendor payment model have been researched. A working marketplace implementation is not yet verified.",
    technologies: ["Marketplace architecture", "Vendor workflows", "Fulfilment", "Payment model", "IP research"],
    progress: 15,
    status: "Concept & planning",
    preview: "STUDENT / MARKETPLACE",
    theme: "four",
    url: ""
  },
  {
    title: "Satellite Imagery Research — Coastal Erosion",
    category: "Research & Data",
    label: "REMOTE SENSING · COASTAL CHANGE",
    description: "Research into satellite-based coastal change analysis across southern India. Work includes Landsat Collection 2 Level-2 and Sentinel-2 exploration, STAC catalogues, area-of-interest configuration, metadata and GeoTIFF/GDAL processing for a 2015–2025 study window. A validated erosion-prediction model is not yet complete.",
    technologies: ["Landsat", "Sentinel-2", "STAC", "GeoTIFF", "GDAL"],
    progress: 35,
    status: "Data pipeline research",
    preview: "COASTAL / EARTH DATA",
    theme: "five",
    url: "https://github.com/ATITYARAM/satellite-imagery"
  },
  {
    title: "Sonic Studio",
    category: "Software",
    label: "DESKTOP AUDIO · THREE-TRACK WORKFLOW",
    description: "Desktop video/audio workflow intended to separate a source into original audio, vocal-only audio and background/theme audio. Track interface and interaction work has been carried out; the speaker-separation backend still has unresolved runtime and dependency issues, so a stable end-to-end release is not claimed.",
    technologies: ["JavaScript", "Vite", "Audio processing", "Speaker separation"],
    progress: 35,
    status: "Active development",
    preview: "SONIC / THREE TRACKS",
    theme: "six",
    url: ""
  },
  {
    title: "Micro_Maas",
    category: "Software",
    label: "CAMPUS MAAS · STUDENT SERVICES",
    description: "Campus Mobility-as-a-Service platform with a campus map, pedestrian routing, gate-aware access rules and student service workflows for printing and food orders. The map and user-routing foundation are documented in the repository; broader service and vendor flows remain under development.",
    technologies: ["Astro", "JavaScript", "Campus maps", "Pedestrian routing", "Vendor workflows"],
    progress: 55,
    status: "Active development",
    preview: "CAMPUS / MOBILITY",
    theme: "seven",
    url: ""
  },
  {
    title: "J Scanner",
    category: "Software",
    label: "PROJECT ENTRY · SCOPE TO BE VERIFIED",
    description: "Included in the portfolio as requested. I do not have verified implementation milestones or a reliable feature description for J Scanner in the project history available to me, so its progress is shown as 0% rather than guessed.",
    technologies: ["Scope not yet verified"],
    progress: 0,
    status: "Milestones not recorded",
    preview: "J SCANNER",
    theme: "eight",
    url: ""
  },
  {
    title: "Intelligent Land Record OCR",
    category: "AI & Vision",
    label: "SIH26018 · DOCUMENT DIGITISATION",
    description: "Land-record digitisation and validation workstream focused on extracting information from document scans and structuring it for downstream checks. Current notes show a Rust/pdf-json direction and OCR/document-processing exploration; complete field extraction, validation accuracy and end-to-end acceptance are not verified.",
    technologies: ["OCR", "Rust", "PDF processing", "JSON", "Document validation"],
    progress: 20,
    status: "Early prototype",
    preview: "LAND RECORD / OCR",
    theme: "two",
    url: ""
  },
  {
    title: "Green Lab Attendance",
    category: "Software",
    label: "ATTENDANCE · SUPABASE & CLOUDFLARE",
    description: "Attendance workflow with browser registration, QR entry/exit, session history and a server-side two-hour expiry through Supabase and a Cloudflare Worker. The core attendance flow is documented in the repository; administrative reporting and additional management features remain open.",
    technologies: ["JavaScript", "Supabase", "Cloudflare Workers", "PostgreSQL", "QR workflow"],
    progress: 75,
    status: "Core workflow implemented",
    preview: "ATTENDANCE / TIME SYSTEM",
    theme: "three",
    url: "https://github.com/ATITYARAM/green-lab-attendance"
  },
  {
    title: "ESP32 Ultrasonic Monitoring Car",
    category: "Robotics & Embedded",
    label: "EMBEDDED SYSTEMS · FIVE-SENSOR CAR",
    description: "Four-wheel-drive car concept using five HC-SR04 ultrasonic sensors to monitor the front and rear surroundings. Sensor placement, ESP32 pin mapping and the telemetry plan are documented; firmware integration and verified live monitoring are not yet complete.",
    technologies: ["ESP32", "HC-SR04", "Embedded C/C++", "Five-sensor layout", "Telemetry"],
    progress: 40,
    status: "Integration in progress",
    preview: "ESP32 / SENSOR CAR",
    theme: "four",
    url: ""
  }
];
