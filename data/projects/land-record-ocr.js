/* Independent project record. Edit this file to update its card and detail page. */
window.PORTFOLIO_DATA = window.PORTFOLIO_DATA || {};
window.PORTFOLIO_DATA.projectRecords = window.PORTFOLIO_DATA.projectRecords || Object.create(null);
window.PORTFOLIO_DATA.projectRecords["land-record-ocr"] = {
  "slug": "land-record-ocr",
  "title": "Intelligent Land Record OCR",
  "category": "AI & Vision",
  "label": "SIH26018 · DOCUMENT DIGITISATION",
  "preview": "LAND RECORD / OCR",
  "theme": "two",
  "overview": {
    "description": "Land-record digitisation and validation workstream focused on extracting information from document scans and structuring it for downstream checks. Current notes show a Rust/pdf-json direction and OCR/document-processing exploration; complete field extraction, validation accuracy and end-to-end acceptance are not verified.",
    "technologies": [
      "OCR",
      "Rust",
      "PDF processing",
      "JSON",
      "Document validation"
    ],
    "progress": 20,
    "status": "Early prototype",
    "repositoryUrl": ""
  },
  "details": {
    "introduction": "The SIH26018 problem statement is an Intelligent Land Record Digitization and Validation System. The project direction is to process land-record documents, extract relevant information and prepare structured data for validation.",
    "sections": [
      {
        "title": "Purpose",
        "paragraphs": [
          "Reduce manual effort in digitising land-record documents and support downstream validation of extracted information."
        ]
      },
      {
        "title": "Documented technical direction",
        "items": [
          "PDF and scanned-document input handling.",
          "OCR and document text extraction exploration.",
          "Structured JSON output as an intermediate representation.",
          "A Rust-oriented project direction, including work on a pdf-json branch."
        ]
      },
      {
        "title": "Pipeline concept",
        "items": [
          "Accept a land-record document.",
          "Prepare pages or images for OCR.",
          "Extract text and relevant fields.",
          "Normalize extracted values into structured records.",
          "Run validation checks and identify missing or inconsistent information."
        ]
      },
      {
        "title": "Current status and limitations",
        "paragraphs": [
          "The available notes establish the problem area and technical direction, but do not verify a complete extraction pipeline, field-level accuracy, validated rules engine or end-to-end acceptance. Those results must be measured rather than assumed."
        ]
      },
      {
        "title": "Next development stages",
        "items": [
          "Define document types and field schema.",
          "Build representative labelled test samples.",
          "Implement OCR extraction and structured output.",
          "Specify validation rules with domain input.",
          "Measure field-level precision/recall and document-level failure cases."
        ]
      }
    ]
  }
};
