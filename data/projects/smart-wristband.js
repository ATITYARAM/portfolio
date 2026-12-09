/* Independent project record. Edit this file to update its card and detail page. */
window.PORTFOLIO_DATA = window.PORTFOLIO_DATA || {};
window.PORTFOLIO_DATA.projectRecords = window.PORTFOLIO_DATA.projectRecords || Object.create(null);
window.PORTFOLIO_DATA.projectRecords["smart-wristband"] = {
  "slug": "smart-wristband",
  "title": "Smart WristBand",
  "category": "Robotics & Embedded",
  "label": "WEARABLE · GPS & LONG-RANGE IOT",
  "preview": "WRISTBAND / NAVIGATION",
  "theme": "three",
  "overview": {
    "description": "Wearable safety and navigation system using GPS modules, geofencing, LoRa communication and emergency alerts. The repository documents the architecture and component stack; end-to-end device operation and field-tested long-range communication are not verified as complete.",
    "technologies": [
      "ESP32",
      "NEO-6M / NEO-7M GPS",
      "LoRa",
      "Geofencing",
      "IoT"
    ],
    "progress": 25,
    "status": "Architecture & prototype",
    "repositoryUrl": "https://github.com/ATITYARAM/Smart-WristBand"
  },
  "details": {
    "introduction": "The Smart WristBand concept is intended for safety and location awareness in outdoor or remote environments. A wearable unit gathers location information, checks whether the user remains within a configured safe zone and provides an alert path when assistance is needed.",
    "sections": [
      {
        "title": "Purpose",
        "paragraphs": [
          "Provide a wearable safety device with location tracking, geofence alerts and an emergency SOS action. The project has been described for forest, hill-station and remote-area contexts."
        ]
      },
      {
        "title": "Documented components",
        "items": [
          "ESP32 or Arduino-class embedded controller.",
          "NEO-6M / NEO-7M GPS modules for location acquisition.",
          "LoRa / LoRaWAN communication for long-range telemetry.",
          "LED indicators and an SOS push button.",
          "An oxygen-sensor concept and satellite communication as documented extension ideas.",
          "A web dashboard concept for location and alert monitoring."
        ]
      },
      {
        "title": "Proposed operating flow",
        "items": [
          "Acquire the wearable's position from GPS.",
          "Compare the position with a configured geofence or safe-zone boundary.",
          "Provide a local alert when the user leaves the allowed area.",
          "Send location or SOS information through the selected communication path.",
          "Display received status in a monitoring interface."
        ]
      },
      {
        "title": "Current boundary",
        "paragraphs": [
          "The repository records the system architecture and component choices. A complete field-tested wristband, reliable long-range deployment and fully verified dashboard workflow are not claimed as complete."
        ]
      },
      {
        "title": "Next stages",
        "items": [
          "Confirm hardware revision and power requirements.",
          "Validate GPS accuracy and update intervals outdoors.",
          "Test LoRa range and message reliability.",
          "Implement and test geofence and SOS behavior end to end.",
          "Validate the dashboard using actual device messages."
        ]
      }
    ]
  }
};
