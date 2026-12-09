(() => {
  "use strict";
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#site-nav");
  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      menuButton.setAttribute("aria-expanded", String(open));
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      menuButton.setAttribute("aria-expanded", "false");
    }));
    document.addEventListener("keydown", event => {
      if (event.key === "Escape") {
        nav.classList.remove("is-open");
        menuButton.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Embedded data makes the index work without loading CSV files through file://.
  // Keep this array aligned with data/projects.csv when editing project information.
  const projects = [
    ["J — Personal AI Assistant","Software","SOFTWARE · SYSTEMS","Local-first terminal-oriented personal assistant designed to combine local utilities with optional internet capabilities.",["Rust","Linux","Systems"],"Development","PERSONAL AI / SYSTEMS","one",""],
    ["Coastal Erosion Monitoring","Research & Data","RESEARCH · GEO DATA","Research platform exploring historical satellite imagery and geospatial datasets for coastal change analysis along southern India.",["Landsat","GIS","Remote sensing"],"Research","GEOSPATIAL / SATELLITE","two","https://github.com/ATITYARAM/satellite-imagery"],
    ["Foveated LiDAR Mapping","Robotics & Embedded","ROBOTICS · VISUALIZATION","Explorations in 2.5D and 3D LiDAR mapping, GPU visualization and real-time sensor data workflows.",["LiDAR","ROS 2","GPU"],"Prototype","ROBOTICS / MAPPING","three",""],
    ["Micro_Maas","Software","SOFTWARE · PRODUCT","Campus-focused marketplace concept connecting students with printing, food pre-orders and campus navigation.",["Astro","Maps","Product design"],"Development","PLATFORM / CAMPUS","four","https://github.com/ATITYARAM/Micro_Maas"],
    ["Sonic Studio","Software","SOFTWARE · AUDIO","Desktop audio workflow exploring video import and separation into original, vocal and backing tracks.",["JavaScript","Vite","Audio AI"],"Development","AUDIO / DESKTOP","five","https://github.com/jipsy-danger/sonic-studio"],
    ["AI-Based Smart Blind Stick","AI & Vision","AI · EMBEDDED","Assistive-device prototype combining Raspberry Pi, camera, ultrasonic sensing and GPS. Camera and GPS tests were carried out; ultrasonic troubleshooting remained incomplete in the last recorded update.",["Raspberry Pi","Computer Vision","GPS"],"Prototype","ASSISTIVE TECHNOLOGY","six",""],
    ["J — Android System Scanner","Software","ANDROID · SYSTEMS","Android device-information scanner exploration for a Samsung tablet running LineageOS 18 / Android 11.",["Java","Android","AIDE"],"Project","ANDROID / UTILITIES","seven",""],
    ["EasyUP","Design & Product","DESIGN · MOBILE","Mental wellness mobile-app UI/UX prototype covering welcome, onboarding, mood check-in, calm preparation and progress.",["Figma","UI/UX","Prototype"],"UI prototype","UI / WELLNESS","eight",""],
    ["Remote Task Manager","Software","ANDROID · REMOTE CONTROL","Custom Android application concept to monitor and manage processes on an ASUS TUF F15 from a Samsung tablet.",["Android","Java"],"Project","REMOTE SYSTEMS","four",""],
    ["Encrypted USB Vault","Software","SECURITY · STORAGE","Portable encrypted-storage concept for secure file organization and encryption.",["Encryption","Storage"],"Concept","SECURITY / STORAGE","three",""],
    ["Intelligent Land Record OCR","AI & Vision","AI · DOCUMENTS","Land-record digitization and validation system exploring extraction and structuring of document information.",["OCR","Rust","PDF"],"Development","DOCUMENT INTELLIGENCE","two",""],
    ["Scholarship Finder","Software","SOFTWARE · EDUCATION","Web project designed to help students discover scholarship opportunities.",["Web","React"],"Project","EDUCATION / WEB","five","https://scholaro-15ez.vercel.app/"],
    ["Green Lab Attendance","Software","SOFTWARE · AUTOMATION","Automated attendance-management workflow with a time-window rule and managed data backend.",["Supabase","Web"],"Development","ATTENDANCE / AUTOMATION","six",""],
    ["Tamil Nadu Mathematics to Hugo","Software","SOFTWARE · PUBLISHING","Convert Tamil Nadu State Board 12th Mathematics PDF content into Hugo-compatible Markdown.",["Hugo","Goldmark","KaTeX","Git"],"Project","PUBLISHING / CONTENT","seven",""],
    ["CCTV Surveillance Dashboard","Design & Product","DESIGN · DASHBOARD","Surveillance-monitoring dashboard interface and wireframe exploration.",["UI/UX","Dashboard"],"Exploration","MONITORING / DASHBOARD","eight",""],
    ["Robotics & Autonomous Systems","Robotics & Embedded","ROBOTICS · AUTONOMY","Robotics and embedded-systems experiments including autonomous navigation and sensor integration.",["Raspberry Pi","ROS 2","Sensors"],"Exploration","ROBOTICS / AUTONOMY","one",""],
    ["J-BOT Rover","Robotics & Embedded","ROBOTICS · EMBEDDED","Personal rover project direction emphasizing Rust application logic and C microcontroller libraries.",["Rust","C","Robotics"],"Planning","ROVER / EMBEDDED","four",""],
    ["WristBand Navigation","Robotics & Embedded","EMBEDDED · WEARABLE","GPS and LoRa-based navigation wristband concept with a mobile dashboard.",["GPS","LoRa","Blynk"],"Concept","WEARABLE / NAVIGATION","six",""],
    ["Luminous Entry","Robotics & Embedded","EMBEDDED · ARDUINO","Arduino-based entry-system project.",["Arduino","Embedded C"],"Project","EMBEDDED / ENTRY","seven",""],
    ["Spider Robot","Robotics & Embedded","ROBOTICS · WALKING","Spider-like walking-robot concept developed as a robotics project idea.",["Robotics","Embedded systems"],"Concept","ROBOTICS / WALKING","three",""],
    ["Patent Research System","Software","SOFTWARE · RESEARCH","Tooling concept to search patent sources and organize relevant patent records for review.",["Web research","AI","Ollama"],"Planning","RESEARCH / IP","two",""],
    ["Student Project Marketplace","Software","SOFTWARE · MARKETPLACE","Multi-vendor marketplace concept for project components and student fabrication services.",["Marketplace","Payments","Product design"],"Planning","STUDENT / MARKETPLACE","five",""],
    ["Computer Networks Coursework","Research & Data","ACADEMIC · NETWORKING","Academic work covering TCP/IP, routing, ARP, SDN and computer-network protocols.",["TCP/IP","Routing","SDN"],"Academic","NETWORKS / COURSEWORK","eight",""],
    ["Satellite Imagery Research","Research & Data","RESEARCH · EARTH OBSERVATION","Exploration of Landsat and Sentinel satellite imagery acquisition and preparation for regional geospatial analysis.",["Landsat","Sentinel-2","STAC","GeoTIFF"],"Research","SATELLITE / DATA","two",""],
    ["ESP32 Ultrasonic Monitoring Car","Robotics & Embedded","EMBEDDED · SENSOR SYSTEMS","Four-wheel-drive car prototype with five ultrasonic sensors arranged for front and rear distance monitoring, with live readings planned through Blynk.",["ESP32","HC-SR04","Blynk"],"Prototype","SENSORS / MOBILITY","six",""],
    ["Smart To-Do Planner","Software","SOFTWARE · PRODUCTIVITY","Offline-first Rust planner concept using task cards, reminders, message capture and searchable history.",["Rust","Offline-first","Desktop UI"],"Planning","TASKS / OFFLINE","five",""]
  ];

  const list = document.querySelector("#projects-list");
  const count = document.querySelector("#project-count");
  const el = (tag, className, value) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    node.textContent = value;
    return node;
  };

  if (list) {
    const fragment = document.createDocumentFragment();
    projects.forEach((project, index) => {
      const [title, category, label, description, technologies, status, previewText, theme, url] = project;
      const card = document.createElement("article");
      card.className = "project-card";
      card.dataset.category = category;
      card.append(el("div","project-number",String(index + 1).padStart(2,"0")));
      const preview = el("div","project-preview preview-" + theme,previewText);
      card.append(preview);
      const info = el("div","project-info","");
      info.append(el("p","eyebrow",label),el("h3","",title),el("p","",description));
      const tags = el("div","tag-list","");
      technologies.forEach(item => tags.append(el("span","",item)));
      info.append(tags);
      card.append(info,el("span","project-status",status.toUpperCase()));
      if (url) {
        const link = el("a","project-arrow","↗");
        link.href = url;
        link.target = "_blank";
        link.rel = "noreferrer";
        link.setAttribute("aria-label","Open " + title);
        card.append(link);
      } else {
        card.append(el("span","project-arrow project-arrow-muted","—"));
      }
      fragment.append(card);
    });
    list.replaceChildren(fragment);
  }
  if (count) count.textContent = String(projects.length).padStart(2,"0");

  const filterButtons = document.querySelectorAll("[data-filter]");
  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;
      filterButtons.forEach(item => {
        const active = item === button;
        item.classList.toggle("is-active",active);
        item.setAttribute("aria-pressed",String(active));
      });
      let visible = 0;
      list?.querySelectorAll(".project-card").forEach(card => {
        const show = filter === "all" || card.dataset.category === filter;
        card.hidden = !show;
        if (show) visible += 1;
      });
      if (count) count.textContent = String(visible).padStart(2,"0");
    });
    button.setAttribute("aria-pressed",String(button.classList.contains("is-active")));
  });

  const navLinks = [...document.querySelectorAll(".site-nav a")];
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        navLinks.forEach(link => {
          const active = link.getAttribute("href") === "#" + entry.target.id;
          if (active) link.setAttribute("aria-current","location");
          else link.removeAttribute("aria-current");
        });
      });
    },{rootMargin:"-35% 0px -55% 0px"});
    document.querySelectorAll("main section[id]").forEach(section => observer.observe(section));
  }

  const year = document.querySelector("#year");
  if (year) year.textContent = new Date().getFullYear();
})();