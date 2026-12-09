/* Independent project record. Edit this file to update its card and detail page. */
window.PORTFOLIO_DATA = window.PORTFOLIO_DATA || {};
window.PORTFOLIO_DATA.projectRecords = window.PORTFOLIO_DATA.projectRecords || Object.create(null);
window.PORTFOLIO_DATA.projectRecords["j-bot-rover"] = {
  "slug": "j-bot-rover",
  "title": "J-BOT Rover — Hardware Foveated LiDAR",
  "category": "Robotics & Embedded",
  "label": "HARDWARE ROBOTICS · J-BOT ROVER",
  "preview": "J-BOT / HARDWARE",
  "theme": "one",
  "overview": {
    "description": "Raspberry Pi 5 and ESP32-S3 rover platform planned around rocker-bogie mobility and a servo-actuated LiDAR head. Current milestones cover the development environment, Rust workspace, ESP32 detection and firmware scaffolding. Physical assembly, motor control, sensor integration and autonomous mapping are not yet verified as complete.",
    "technologies": [
      "Raspberry Pi 5",
      "ESP32-S3",
      "Rust",
      "ROS 2",
      "LiDAR"
    ],
    "progress": 15,
    "status": "Hardware foundation",
    "repositoryUrl": "https://github.com/ATITYARAM/J-Bot-RoVer"
  },
  "details": {
    "introduction": "J-BOT is a hardware robotics project aimed at building a mobile rover that can sense its surroundings and eventually support autonomous movement. The current stage is foundational: the software environment and firmware structure are being prepared before full mechanical and electrical integration.",
    "sections": [
      {
        "title": "Purpose",
        "paragraphs": [
          "Develop a mobile rover platform combining embedded control, onboard computation and LiDAR-based environmental perception.",
          "The longer-term goal is to support navigation over uneven terrain using a rocker-bogie style mobility concept."
        ]
      },
      {
        "title": "System concept",
        "items": [
          "Raspberry Pi 5 — intended onboard Linux and robotics compute platform.",
          "ESP32-S3 — intended embedded controller for firmware and peripheral interaction.",
          "LiDAR — intended ranging sensor for environmental scanning.",
          "Rocker-bogie chassis and servo-actuated sensor mounting — planned mechanical arrangement."
        ]
      },
      {
        "title": "Current implementation",
        "paragraphs": [
          "Development notes record a Rust workspace, environment setup scripts, ESP32 connection detection and initial firmware project structure. These are setup and scaffolding milestones, not a completed autonomous rover."
        ]
      },
      {
        "title": "Not yet verified as complete",
        "items": [
          "Finished chassis assembly and tested suspension.",
          "Motor-driver integration and repeatable motion tests.",
          "LiDAR acquisition and calibrated sensor mounting.",
          "Closed-loop navigation, SLAM and autonomous obstacle handling."
        ]
      },
      {
        "title": "Next stages",
        "items": [
          "Bring up the ESP32-S3 firmware toolchain and establish a reliable command channel.",
          "Integrate motor drivers and validate motion functions independently.",
          "Mount and validate the LiDAR sensor.",
          "Integrate perception and navigation after hardware tests are stable."
        ]
      }
    ]
  }
};
