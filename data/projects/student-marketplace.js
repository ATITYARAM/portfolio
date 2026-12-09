/* Independent project record. Edit this file to update its card and detail page. */
window.PORTFOLIO_DATA = window.PORTFOLIO_DATA || {};
window.PORTFOLIO_DATA.projectRecords = window.PORTFOLIO_DATA.projectRecords || Object.create(null);
window.PORTFOLIO_DATA.projectRecords["student-marketplace"] = {
  "slug": "student-marketplace",
  "title": "Student Project Marketplace",
  "category": "Software",
  "label": "MARKETPLACE · STUDENT PROJECT ECOSYSTEM",
  "preview": "STUDENT / MARKETPLACE",
  "theme": "four",
  "overview": {
    "description": "Student-focused multi-vendor hub for project components and support services such as PCB fabrication and 3D printing. Vendor evaluation, fulfilment options, India Post/self-pickup concepts and the platform-to-vendor payment model have been researched. A working marketplace implementation is not yet verified.",
    "technologies": [
      "Marketplace architecture",
      "Vendor workflows",
      "Fulfilment",
      "Payment model",
      "IP research"
    ],
    "progress": 15,
    "status": "Concept & planning",
    "repositoryUrl": ""
  },
  "details": {
    "introduction": "The Student Project Marketplace is a planned multi-vendor platform focused on helping students find components and services needed for academic and personal projects. Its intended catalogue includes project components and specialist services such as PCB fabrication and 3D printing.",
    "sections": [
      {
        "title": "Problem and purpose",
        "paragraphs": [
          "Students often source different components and fabrication services from multiple vendors. The platform concept brings these offerings into one student-oriented discovery and ordering flow."
        ]
      },
      {
        "title": "Planned platform roles",
        "items": [
          "Students — browse items and services, place orders and select fulfilment options.",
          "Vendors — list eligible components or services, manage availability and fulfil orders.",
          "Platform operator — review vendors, coordinate orders and handle customer-to-vendor settlement."
        ]
      },
      {
        "title": "Vendor and fulfilment planning",
        "items": [
          "Vendor selection and evaluation before onboarding.",
          "India Post considered for shipment.",
          "Self-pickup as an alternative fulfilment option.",
          "OTP-based pickup confirmation concept for self-pickup orders."
        ]
      },
      {
        "title": "Payment and business model research",
        "paragraphs": [
          "The selected concept is that the customer pays the platform, the platform retains its commission and the remaining amount is settled with the vendor.",
          "GST, TDS/TCS responsibilities, marketplace operator obligations and payment-provider architecture have been subjects of research. The final legal and tax implementation has not been verified or launched."
        ]
      },
      {
        "title": "Current status and next stages",
        "paragraphs": [
          "Recorded work is in concept, business-model and operating-process research. No production marketplace, live vendor network or completed payment settlement system is claimed.",
          "Next stages are to finalize the order lifecycle, vendor onboarding rules, compliance review, payment provider selection and a small working prototype."
        ]
      }
    ]
  }
};
