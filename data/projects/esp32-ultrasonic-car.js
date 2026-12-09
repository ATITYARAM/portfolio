/* Independent project record. Edit this file to update its card and detail page. */
window.PORTFOLIO_DATA = window.PORTFOLIO_DATA || {};
window.PORTFOLIO_DATA.projectRecords = window.PORTFOLIO_DATA.projectRecords || Object.create(null);
window.PORTFOLIO_DATA.projectRecords["esp32-ultrasonic-car"] = {
  "slug": "esp32-ultrasonic-car",
  "title": "ESP32 Ultrasonic Monitoring Car",
  "category": "Robotics & Embedded",
  "label": "EMBEDDED SYSTEMS · FIVE-SENSOR CAR",
  "preview": "ESP32 / SENSOR CAR",
  "theme": "four",
  "overview": {
    "description": "Four-wheel-drive car concept using five HC-SR04 ultrasonic sensors to monitor the front and rear surroundings. Sensor placement, ESP32 pin mapping and the telemetry plan are documented; firmware integration and verified live monitoring are not yet complete.",
    "technologies": [
      "ESP32",
      "HC-SR04",
      "Embedded C/C++",
      "Five-sensor layout",
      "Telemetry"
    ],
    "progress": 40,
    "status": "Integration in progress",
    "repositoryUrl": ""
  },
  "details": {
    "introduction": "This embedded project uses a five-sensor ultrasonic layout on a four-wheel-drive car to monitor obstacles around the vehicle. The recorded design separates front-left, front-centre, front-right, back-left and back-right sensing directions.",
    "sections": [
      {
        "title": "Sensor layout",
        "items": [
          "Front-left (FL): angled toward the front-left side.",
          "Front-centre (FC): forward-facing.",
          "Front-right (FR): angled toward the front-right side.",
          "Back-left (BL): rear-left coverage.",
          "Back-right (BR): rear-right coverage."
        ]
      },
      {
        "title": "ESP32 pin mapping recorded",
        "items": [
          "FL: TRIG 23, ECHO 22.",
          "FC: TRIG 21, ECHO 19.",
          "FR: TRIG 18, ECHO 5.",
          "BL: TRIG 17, ECHO 16.",
          "BR: TRIG 4, ECHO 2."
        ]
      },
      {
        "title": "Telemetry direction",
        "paragraphs": [
          "The project plan includes sending sensor readings to a Blynk dashboard. A 2.4 GHz hotspot was selected during connectivity setup."
        ]
      },
      {
        "title": "Current status",
        "paragraphs": [
          "Sensor positions and pin assignments were documented, and Blynk integration was attempted. A compile issue involving the ESP32 Blynk header was encountered, so a successful, stable live telemetry build is not claimed."
        ]
      },
      {
        "title": "Next development stages",
        "items": [
          "Validate each HC-SR04 sensor individually and check timing constraints.",
          "Confirm echo voltage compatibility and protect ESP32 GPIO inputs as needed.",
          "Resolve the Blynk library and template configuration.",
          "Test all five sensors together and handle invalid/no-echo readings.",
          "Verify live updates and obstacle responses on the assembled car."
        ]
      }
    ]
  }
};
