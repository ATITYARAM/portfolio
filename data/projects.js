/* Project catalogue.
   Add, edit or remove objects here. Changes appear after refreshing index.html.
   Leave url as an empty string when a public project URL is not confirmed. */
window.PORTFOLIO_DATA = window.PORTFOLIO_DATA || {};
window.PORTFOLIO_DATA.projects = [
  {
    title: "J — Personal AI Assistant", category: "Software", label: "SOFTWARE · SYSTEMS",
    description: "Local-first, terminal-oriented personal assistant designed to begin locally and use internet capabilities when needed.",
    technologies: ["Rust", "Linux", "Systems"], status: "Development", preview: "PERSONAL AI / SYSTEMS", theme: "one", url: ""
  },
  {
    title: "Coastal Erosion Monitoring", category: "Research & Data", label: "RESEARCH · GEO DATA",
    description: "Research platform exploring historical satellite imagery and geospatial datasets for coastal change analysis along southern India.",
    technologies: ["Landsat", "Sentinel-2", "GIS", "Remote sensing"], status: "Research", preview: "GEOSPATIAL / SATELLITE", theme: "two", url: "https://github.com/ATITYARAM/satellite-imagery"
  },
  {
    title: "Foveated LiDAR Mapping", category: "Robotics & Embedded", label: "ROBOTICS · VISUALIZATION",
    description: "Explorations in 2.5D and 3D LiDAR mapping, GPU visualization and real-time sensor data workflows.",
    technologies: ["LiDAR", "ROS 2", "GPU"], status: "Prototype", preview: "ROBOTICS / MAPPING", theme: "three", url: "https://github.com/ATITYARAM/3d-model-gpu"
  },
  {
    title: "Micro_Maas", category: "Software", label: "SOFTWARE · PRODUCT",
    description: "Campus-focused marketplace concept connecting students with printing, food pre-orders and campus navigation.",
    technologies: ["Astro", "Maps", "Product design"], status: "Development", preview: "PLATFORM / CAMPUS", theme: "four", url: "https://github.com/ATITYARAM/Micro_Maas"
  },
  {
    title: "Sonic Studio", category: "Software", label: "SOFTWARE · AUDIO",
    description: "Desktop audio workflow exploring video import and separation into original, vocal and backing tracks.",
    technologies: ["JavaScript", "Vite", "Audio AI"], status: "Development", preview: "AUDIO / DESKTOP", theme: "five", url: "https://github.com/jipsy-danger/sonic-studio"
  },
  {
    title: "AI-Based Smart Blind Stick", category: "AI & Vision", label: "AI · EMBEDDED",
    description: "Assistive-device prototype combining Raspberry Pi, camera, ultrasonic sensing and GPS. Camera and GPS tests were carried out; ultrasonic troubleshooting remained incomplete in the last recorded update.",
    technologies: ["Raspberry Pi 4", "Computer Vision", "GPS", "HC-SR04"], status: "Prototype", preview: "ASSISTIVE TECHNOLOGY", theme: "six", url: ""
  },
  {
    title: "J — Android System Scanner", category: "Software", label: "ANDROID · SYSTEMS",
    description: "Android device-information scanner exploration for a Samsung Tab SM-T815 / SM-T815Y running LineageOS 18 and Android 11.",
    technologies: ["Java", "Android", "AIDE"], status: "Project", preview: "ANDROID / UTILITIES", theme: "seven", url: ""
  },
  {
    title: "EasyUP", category: "Design & Product", label: "DESIGN · MOBILE",
    description: "Mental wellness mobile-app UI/UX prototype covering welcome, onboarding, mood check-in, calm preparation and progress.",
    technologies: ["Figma", "UI/UX", "Prototype"], status: "UI prototype", preview: "UI / WELLNESS", theme: "eight", url: ""
  },
  {
    title: "Remote Task Manager", category: "Software", label: "ANDROID · REMOTE CONTROL",
    description: "Custom Android application concept to monitor and manage processes on an ASUS TUF F15 from a Samsung tablet.",
    technologies: ["Android", "Java"], status: "Project", preview: "REMOTE SYSTEMS", theme: "four", url: ""
  },
  {
    title: "Encrypted USB Vault", category: "Software", label: "SECURITY · STORAGE",
    description: "Portable encrypted-storage concept for secure file organization and encryption.",
    technologies: ["Encryption", "Storage"], status: "Concept", preview: "SECURITY / STORAGE", theme: "three", url: ""
  },
  {
    title: "Intelligent Land Record OCR", category: "AI & Vision", label: "AI · DOCUMENTS",
    description: "Land-record digitization and validation system exploring extraction and structuring of document information.",
    technologies: ["OCR", "Rust", "PDF"], status: "Development", preview: "DOCUMENT INTELLIGENCE", theme: "two", url: "https://github.com/ATITYARAM"
  },
  {
    title: "Scholarship Finder", category: "Software", label: "SOFTWARE · EDUCATION",
    description: "Web project designed to help students discover scholarship opportunities.",
    technologies: ["Web", "React"], status: "Project", preview: "EDUCATION / WEB", theme: "five", url: "https://scholaro-15ez.vercel.app/"
  },
  {
    title: "Green Lab Attendance", category: "Software", label: "SOFTWARE · AUTOMATION",
    description: "Automated attendance-management workflow with a time-window rule and managed data backend.",
    technologies: ["Supabase", "Web"], status: "Development", preview: "ATTENDANCE / AUTOMATION", theme: "six", url: "https://github.com/ATITYARAM"
  },
  {
    title: "Tamil Nadu Mathematics to Hugo", category: "Software", label: "SOFTWARE · PUBLISHING",
    description: "Convert Tamil Nadu State Board 12th Mathematics PDF content into Hugo-compatible Markdown.",
    technologies: ["Hugo", "Goldmark", "KaTeX", "Git"], status: "Project", preview: "PUBLISHING / CONTENT", theme: "seven", url: ""
  },
  {
    title: "CCTV Surveillance Dashboard", category: "Design & Product", label: "DESIGN · DASHBOARD",
    description: "Surveillance-monitoring dashboard interface and wireframe exploration.",
    technologies: ["UI/UX", "Dashboard"], status: "Exploration", preview: "MONITORING / DASHBOARD", theme: "eight", url: ""
  },
  {
    title: "Robotics & Autonomous Systems", category: "Robotics & Embedded", label: "ROBOTICS · AUTONOMY",
    description: "Robotics and embedded-systems experiments including autonomous navigation and sensor integration.",
    technologies: ["Raspberry Pi", "ROS 2", "Sensors"], status: "Exploration", preview: "ROBOTICS / AUTONOMY", theme: "one", url: ""
  },
  {
    title: "J-BOT Rover", category: "Robotics & Embedded", label: "ROBOTICS · EMBEDDED",
    description: "Personal rover project direction emphasizing Rust application logic and C microcontroller libraries.",
    technologies: ["Rust", "C", "Robotics"], status: "Planning", preview: "ROVER / EMBEDDED", theme: "four", url: ""
  },
  {
    title: "WristBand Navigation", category: "Robotics & Embedded", label: "EMBEDDED · WEARABLE",
    description: "GPS and LoRa-based navigation wristband concept with a mobile dashboard.",
    technologies: ["GPS", "LoRa", "Blynk"], status: "Concept", preview: "WEARABLE / NAVIGATION", theme: "six", url: ""
  },
  {
    title: "Luminous Entry", category: "Robotics & Embedded", label: "EMBEDDED · ARDUINO",
    description: "Arduino-based entry-system project.",
    technologies: ["Arduino", "Embedded C"], status: "Project", preview: "EMBEDDED / ENTRY", theme: "seven", url: ""
  },
  {
    title: "Spider Robot", category: "Robotics & Embedded", label: "ROBOTICS · WALKING",
    description: "Spider-like walking-robot concept developed as a robotics project idea.",
    technologies: ["Robotics", "Embedded systems"], status: "Concept", preview: "ROBOTICS / WALKING", theme: "three", url: ""
  },
  {
    title: "Patent Research System", category: "Software", label: "SOFTWARE · RESEARCH",
    description: "Tooling concept to search patent sources and organize relevant patent records for review.",
    technologies: ["Web research", "AI", "Ollama"], status: "Planning", preview: "RESEARCH / IP", theme: "two", url: ""
  },
  {
    title: "Student Project Marketplace", category: "Software", label: "SOFTWARE · MARKETPLACE",
    description: "Multi-vendor marketplace concept for project components and student fabrication services.",
    technologies: ["Marketplace", "Payments", "Product design"], status: "Planning", preview: "STUDENT / MARKETPLACE", theme: "five", url: ""
  },
  {
    title: "Computer Networks Coursework", category: "Research & Data", label: "ACADEMIC · NETWORKING",
    description: "Academic work covering TCP/IP, routing, ARP, SDN and computer-network protocols.",
    technologies: ["TCP/IP", "Routing", "SDN"], status: "Academic", preview: "NETWORKS / COURSEWORK", theme: "eight", url: ""
  },
  {
    title: "Satellite Imagery Research", category: "Research & Data", label: "RESEARCH · EARTH OBSERVATION",
    description: "Exploration of Landsat and Sentinel satellite imagery acquisition and preparation for regional geospatial analysis.",
    technologies: ["Landsat", "Sentinel-2", "STAC", "GeoTIFF"], status: "Research", preview: "SATELLITE / DATA", theme: "two", url: "https://github.com/ATITYARAM/satellite-imagery"
  },
  {
    title: "ESP32 Ultrasonic Monitoring Car", category: "Robotics & Embedded", label: "EMBEDDED · SENSOR SYSTEMS",
    description: "Four-wheel-drive car prototype with five ultrasonic sensors arranged for front and rear distance monitoring, with live readings planned through Blynk.",
    technologies: ["ESP32", "HC-SR04", "Blynk"], status: "Prototype", preview: "SENSORS / MOBILITY", theme: "six", url: ""
  },
  {
    title: "Smart To-Do Planner", category: "Software", label: "SOFTWARE · PRODUCTIVITY",
    description: "Offline-first Rust planner concept using task cards, reminders, message capture and searchable history.",
    technologies: ["Rust", "Offline-first", "Desktop UI"], status: "Planning", preview: "TASKS / OFFLINE", theme: "five", url: ""
  }
];