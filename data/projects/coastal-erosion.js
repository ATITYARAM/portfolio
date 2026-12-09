/* Independent project record. Edit this file to update its card and detail page. */
window.PORTFOLIO_DATA = window.PORTFOLIO_DATA || {};
window.PORTFOLIO_DATA.projectRecords = window.PORTFOLIO_DATA.projectRecords || Object.create(null);
window.PORTFOLIO_DATA.projectRecords["coastal-erosion"] = {
  "slug": "coastal-erosion",
  "title": "Satellite Imagery Research — Coastal Erosion",
  "category": "Research & Data",
  "label": "REMOTE SENSING · COASTAL CHANGE",
  "preview": "COASTAL / EARTH DATA",
  "theme": "five",
  "overview": {
    "description": "Research into satellite-based coastal change analysis across southern India. Work includes Landsat Collection 2 Level-2 and Sentinel-2 exploration, STAC catalogues, area-of-interest configuration, metadata and GeoTIFF/GDAL processing for a 2015–2025 study window. A validated erosion-prediction model is not yet complete.",
    "technologies": [
      "Landsat",
      "Sentinel-2",
      "STAC",
      "GeoTIFF",
      "GDAL"
    ],
    "progress": 35,
    "status": "Data pipeline research",
    "repositoryUrl": "https://github.com/ATITYARAM/satellite-imagery"
  },
  "details": {
    "introduction": "This research investigates how multi-year satellite imagery can support coastal change monitoring. The original focus included Shanghumugham, Valiyathura and Poonthura in Thiruvananthapuram, with later exploration widened to the southern coastal zone of India.",
    "sections": [
      {
        "title": "Research objective",
        "paragraphs": [
          "Build a repeatable workflow for acquiring, preparing and analysing historical satellite observations so coastal movement and erosion-related change can be studied over time.",
          "The current study window in the research notes is 2015–2025."
        ]
      },
      {
        "title": "Data sources and preparation",
        "items": [
          "Landsat Collection 2 Level-2 imagery explored through Microsoft Planetary Computer and USGS sources.",
          "Sentinel-2 imagery considered for additional spatial and temporal observations.",
          "STAC API/catalogue exploration for searching scene metadata.",
          "GeoTIFF handling and GDAL processing for area-of-interest extraction and raster inspection.",
          "Metadata/catalogue records to track downloaded scenes and sampling."
        ]
      },
      {
        "title": "Study geography",
        "paragraphs": [
          "The initial study area covered selected coastal locations in Thiruvananthapuram, Kerala. The research scope was later expanded to investigate satellite imagery across southern India. Area-of-interest configuration and dataset coverage need to remain explicit in each analysis."
        ]
      },
      {
        "title": "Current status",
        "paragraphs": [
          "Work recorded so far centres on source exploration, area configuration, downloading, catalogue generation and raster preparation. A scientifically validated shoreline-change estimate or erosion-prediction model is not claimed as complete."
        ]
      },
      {
        "title": "Next research stages",
        "items": [
          "Complete quality-controlled scene selection and cloud/shadow handling.",
          "Derive consistent shoreline or coastal-edge observations using a documented method.",
          "Validate extracted change against suitable reference data.",
          "Quantify uncertainty and distinguish observed change from prediction.",
          "Evaluate any prediction model independently before presenting forecasts."
        ]
      }
    ]
  }
};
