/* Independent project record. Edit this file to update its card and detail page. */
window.PORTFOLIO_DATA = window.PORTFOLIO_DATA || {};
window.PORTFOLIO_DATA.projectRecords = window.PORTFOLIO_DATA.projectRecords || Object.create(null);
window.PORTFOLIO_DATA.projectRecords["foveated-lidar"] = {
  "slug": "foveated-lidar",
  "title": "Foveated LiDAR View — Software",
  "category": "AI & Vision",
  "label": "SOFTWARE PROTOTYPE · 2.5D MAPPING",
  "preview": "FOVEATED / 2.5D",
  "theme": "two",
  "overview": {
    "description": "Software prototype for foveated 3D-to-2.5D LiDAR mapping. Implemented work includes synthetic ray generation, multi-resolution 5/10/20/40 cm grids, elevation and occupancy aggregation, source-point mapping, validation and tests. Semantic layers, confidence modelling and prediction/ranking are not part of the completed prototype.",
    "technologies": [
      "Python",
      "LiDAR",
      "2.5D grids",
      "Occupancy mapping",
      "Multi-resolution"
    ],
    "progress": 65,
    "status": "Prototype stage",
    "repositoryUrl": "https://github.com/jipsy-danger/2.5D"
  },
  "details": {
    "introduction": "This project explores a foveated mapping representation: a 3D LiDAR scene is converted into a 2.5D grid with multiple spatial resolutions. The prototype focuses on data generation, grid construction, elevation and occupancy aggregation, and traceability to source points.",
    "sections": [
      {
        "title": "Purpose",
        "paragraphs": [
          "Represent LiDAR scenes in a compact 2.5D form while allocating finer spatial resolution to selected regions and coarser resolution elsewhere.",
          "This is an algorithm and data-structure foundation, not a finished perception or prediction product."
        ]
      },
      {
        "title": "Implemented pipeline",
        "items": [
          "Generate synthetic LiDAR rays using a 128-ring scenario.",
          "Convert 3D input into a foveated 2.5D grid.",
          "Support 5, 10, 20 and 40 cm resolution bands.",
          "Aggregate elevation and occupancy information into grid cells.",
          "Preserve mapping from grid outputs to exact source points.",
          "Provide validation checks, a test runner and algorithm documentation."
        ]
      },
      {
        "title": "Representation",
        "paragraphs": [
          "The prototype uses multiple grid resolutions to represent spatial information at different levels of detail. Elevation and occupancy are stored as distinct information, while source-point mapping supports inspection and validation."
        ]
      },
      {
        "title": "Current boundaries",
        "items": [
          "Semantic classification layers are not included.",
          "Confidence modelling is not included.",
          "Prediction, ranking and decision logic are not included.",
          "Synthetic scenarios and tests do not establish real-world performance."
        ]
      },
      {
        "title": "Next stages",
        "items": [
          "Validate with recorded real LiDAR datasets.",
          "Measure mapping quality and runtime across representative scenes.",
          "Define whether semantic or confidence layers are required.",
          "Document limitations and repeatable evaluation results."
        ]
      }
    ]
  }
};
