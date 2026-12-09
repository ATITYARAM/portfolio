/* Independent project record. Edit this file to update its card and detail page. */
window.PORTFOLIO_DATA = window.PORTFOLIO_DATA || {};
window.PORTFOLIO_DATA.projectRecords = window.PORTFOLIO_DATA.projectRecords || Object.create(null);
window.PORTFOLIO_DATA.projectRecords["sonic-studio"] = {
  "slug": "sonic-studio",
  "title": "Sonic Studio",
  "category": "Software",
  "label": "DESKTOP AUDIO · THREE-TRACK WORKFLOW",
  "preview": "SONIC / THREE TRACKS",
  "theme": "six",
  "overview": {
    "description": "Desktop video/audio workflow intended to separate a source into original audio, vocal-only audio and background/theme audio. Track interface and interaction work has been carried out; the speaker-separation backend still has unresolved runtime and dependency issues, so a stable end-to-end release is not claimed.",
    "technologies": [
      "JavaScript",
      "Vite",
      "Audio processing",
      "Speaker separation"
    ],
    "progress": 35,
    "status": "Active development",
    "repositoryUrl": ""
  },
  "details": {
    "introduction": "Sonic Studio is a desktop-oriented audio workspace designed around a video-to-multitrack workflow. The central idea is to import a video and work with aligned versions of its audio rather than treating the result as a single flattened file.",
    "sections": [
      {
        "title": "Intended workflow",
        "items": [
          "Import a video source.",
          "Extract or prepare the original audio track.",
          "Generate a vocal-focused track.",
          "Generate a background or theme-focused track.",
          "Display all three tracks together for comparison and editing."
        ]
      },
      {
        "title": "Interface work",
        "paragraphs": [
          "The interface work has focused on three tracks with equal visual importance, track zoom, scrolling and touchpad gesture behavior. The intended interaction keeps the original, vocal-only and background-only versions aligned for inspection."
        ]
      },
      {
        "title": "Technical implementation",
        "items": [
          "Desktop-only application direction.",
          "JavaScript frontend using Vite.",
          "Audio processing and speaker-separation pipeline integration.",
          "Three-track presentation: original, vocals and background/theme."
        ]
      },
      {
        "title": "Current limitations",
        "paragraphs": [
          "The speaker-separation backend has had runtime and dependency issues, including GPU/CUDA library setup problems. A stable, reproducible end-to-end separation result is not verified, so the interface and backend should be treated as separate maturity areas."
        ]
      },
      {
        "title": "Next development stages",
        "items": [
          "Stabilize backend environment and dependency loading.",
          "Validate separation quality on representative media.",
          "Connect backend job state and output paths to the track interface.",
          "Test long files, failure handling and memory use.",
          "Package and verify the desktop workflow."
        ]
      }
    ]
  }
};
