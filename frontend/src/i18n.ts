export type Language = "en" | "kn";

export interface UiStrings {
  brandName: string;
  brandSub: string;
  navHome: string;
  navDetect: string;
  navHistory: string;
  navAnalytics: string;
  modelReady: string;
  backendOffline: string;
  gpuActive: string;
  cpuMode: string;
  heroEyebrow: string;
  heroTitle: string;
  heroDesc: string;
  startDetection: string;
  viewHistory: string;
  metricCategories: string;
  metricCategoriesSub: string;
  metricInput: string;
  metricInputSub: string;
  metricEngineSub: string;
  supportedTitle: string;
  supportedSub: string;
  analyzeLeafBtn: string;
  uploadSectionTitle: string;
  uploadFromGallery: string;
  takePhoto: string;
  dropzoneTitle: string;
  dropzoneSub: string;
  cameraCaptureTitle: string;
  captureBtn: string;
  cancelCameraBtn: string;
  retakeBtn: string;
  clearBtn: string;
  analyzingText: string;
  resultsTitle: string;
  showAll5: string;
  showTop3: string;
  emptyResultText: string;
  primaryPrediction: string;
  modelScoreLabel: string;
  scoreNotCalibratedNote: string;
  lowConfidenceWarn: string;
  unsupportedClassifierNote: string;
  top3Heading: string;
  all5Heading: string;
  symptomsHeading: string;
  preventionHeading: string;
  managementHeading: string;
  expertHeading: string;
  disclaimerTitle: string;
  disclaimerBody: string;
  downloadPdfBtn: string;
  deviceLabel: string;
  inferenceLabel: string;
  historyTitle: string;
  historySubPrefix: string;
  clearHistoryBtn: string;
  confirmClearText: string;
  confirmYesBtn: string;
  confirmCancelBtn: string;
  noHistoryText: string;
  runFirstBtn: string;
  colImage: string;
  colFilename: string;
  colClass: string;
  colScore: string;
  colDate: string;
  colActions: string;
  viewBtn: string;
  deleteBtn: string;
  analyticsTitle: string;
  analyticsSub: string;
  statTotalScans: string;
  statHealthyScans: string;
  statDiseaseScans: string;
  statMostFrequent: string;
  analyticsDistTitle: string;
  analyticsRecentTitle: string;
  analyticsDisclaimer: string;
  noAnalyticsData: string;
  footerNote: string;
  invalidFileType: string;
  invalidImageDimensions: string;
  cameraPermissionDenied: string;
  cameraUnavailable: string;
  learnMoreBtn: string;
  closeModalBtn: string;
}

export const UI_STRINGS: Record<Language, UiStrings> = {
  en: {
    brandName: "CashewGuard AI",
    brandSub: "Plant Pathology Diagnostics",
    navHome: "Home",
    navDetect: "Detection",
    navHistory: "History",
    navAnalytics: "Analytics",
    modelReady: "Model Ready",
    backendOffline: "Backend Offline",
    gpuActive: "GPU Active",
    cpuMode: "CPU",
    heroEyebrow: "Pretrained ConvNeXt-Small • 5-Class Classifier",
    heroTitle: "AI-Powered Cashew Plant Disease Detection",
    heroDesc:
      "Upload or capture field photos of cashew leaves for rapid screening across five validated categories. Includes top-3 model scores, symptom guides, scan history, and downloadable PDF reports.",
    startDetection: "Start Detection",
    viewHistory: "View Scan History",
    metricCategories: "5 Categories",
    metricCategoriesSub: "4 Diseases + Healthy",
    metricInput: "224 × 224 px",
    metricInputSub: "Standardized RGB Input",
    metricEngineSub: "Local Inference Engine",
    supportedTitle: "Supported Disease Categories",
    supportedSub:
      "This AI model only identifies the five categories below. Click any card for symptoms, prevention, and management guidance.",
    analyzeLeafBtn: "Analyze Leaf",
    uploadSectionTitle: "Upload or Capture Leaf Image",
    uploadFromGallery: "Upload from Gallery",
    takePhoto: "Take Photo",
    dropzoneTitle: "Drop a cashew leaf photo here",
    dropzoneSub: "or use Upload from Gallery / Take Photo above (JPG, PNG, WEBP, BMP, max 15 MB)",
    cameraCaptureTitle: "Camera Preview (Rear Camera Preferred)",
    captureBtn: "Capture Photo",
    cancelCameraBtn: "Cancel Camera",
    retakeBtn: "Retake",
    clearBtn: "Clear",
    analyzingText: "Running ConvNeXt-Small inference...",
    resultsTitle: "Diagnostic Results",
    showAll5: "Show All 5",
    showTop3: "Show Top 3",
    emptyResultText:
      "Upload or capture a clear, focused photo of a single cashew leaf and click Analyze Leaf to view the prediction and top-3 scores.",
    primaryPrediction: "Predicted Category",
    modelScoreLabel: "Model Score",
    scoreNotCalibratedNote: "Raw softmax model score (not a calibrated clinical probability).",
    lowConfidenceWarn:
      "Low model confidence. Lighting, blur, background clutter, or an unsupported leaf condition may affect accuracy—try capturing a sharper single-leaf photo.",
    unsupportedClassifierNote:
      "Note: This classifier only recognizes 5 categories (Anthracnose, Gummosis, Healthy, Leaf Miner, Red Rust). Uploading unrelated objects or unsupported diseases may still produce a misleading prediction.",
    top3Heading: "Top-3 Predictions",
    all5Heading: "All 5 Class Scores",
    symptomsHeading: "Common Visible Symptoms",
    preventionHeading: "General Prevention Methods",
    managementHeading: "Recommended Management Practices",
    expertHeading: "When to Contact an Agricultural Expert",
    disclaimerTitle: "Diagnostic Disclaimer:",
    disclaimerBody:
      "AI predictions provide general decision-support only and do not constitute a confirmed plant pathology diagnosis. Consult a qualified agricultural officer or plant pathologist before applying treatments.",
    downloadPdfBtn: "Download PDF Report",
    deviceLabel: "Device",
    inferenceLabel: "Inference",
    historyTitle: "Scan History",
    historySubPrefix: "Saved locally in your browser",
    clearHistoryBtn: "Clear History",
    confirmClearText: "Delete all saved scan records? This cannot be undone.",
    confirmYesBtn: "Yes, Clear All",
    confirmCancelBtn: "Cancel",
    noHistoryText: "No scans recorded yet. Analyzed leaves will appear here.",
    runFirstBtn: "Run First Scan",
    colImage: "Preview",
    colFilename: "Filename",
    colClass: "Predicted Category",
    colScore: "Model Score",
    colDate: "Scan Date & Time",
    colActions: "Actions",
    viewBtn: "View",
    deleteBtn: "Delete",
    analyticsTitle: "Scan History Analytics",
    analyticsSub:
      "Summary metrics calculated solely from your browser's local scan history.",
    statTotalScans: "Total Scans",
    statHealthyScans: "Healthy Predictions",
    statDiseaseScans: "Disease Predictions",
    statMostFrequent: "Most Frequent Category",
    analyticsDistTitle: "Category Distribution (Local Scans)",
    analyticsRecentTitle: "Recent Scan Activity",
    analyticsDisclaimer:
      "Note: These figures reflect only the images you scanned in this browser and do not represent actual disease prevalence in farms or agricultural regions.",
    noAnalyticsData: "Run at least one leaf scan to view analytics.",
    footerNote:
      "CashewGuard AI • Pretrained ConvNeXt-Small (Anthracnose, Gummosis, Healthy, Leaf Miner, Red Rust)",
    invalidFileType: "Please select a valid image file (JPG, JPEG, PNG, WEBP, or BMP).",
    invalidImageDimensions:
      "Image appears corrupted or too small (minimum 64 × 64 px required).",
    cameraPermissionDenied:
      "Camera permission was denied. Please allow camera access in browser settings or use Upload from Gallery.",
    cameraUnavailable:
      "Live camera stream is unavailable on this device/browser. Opening standard file/camera picker instead.",
    learnMoreBtn: "View Guidance",
    closeModalBtn: "Close",
  },
  kn: {
    brandName: "ಕ್ಯಾಶ್ಯೂಗಾರ್ಡ್ AI",
    brandSub: "ಗೇರು ಸಸ್ಯ ರೋಗ ಪತ್ತೆ ವ್ಯವಸ್ಥೆ",
    navHome: "ಮುಖಪುಟ",
    navDetect: "ರೋಗ ಪತ್ತೆ",
    navHistory: "ಇತಿಹಾಸ",
    navAnalytics: "ವಿಶ್ಲೇಷಣೆ",
    modelReady: "ಮಾದರಿ ಸಿದ್ಧವಾಗಿದೆ",
    backendOffline: "ಸರ್ವರ್ ಆಫ್‌ಲೈನ್",
    gpuActive: "GPU ಸಕ್ರಿಯ",
    cpuMode: "CPU",
    heroEyebrow: "ಪೂರ್ವ-ತರಬೇತಿ ಪಡೆದ ConvNeXt-Small • 5-ವರ್ಗದ ಮಾದರಿ",
    heroTitle: "AI ಆಧಾರಿತ ಗೇರು ಸಸ್ಯ ರೋಗ ಪತ್ತೆ",
    heroDesc:
      "ಐದು ಮಾನ್ಯತೆ ಪಡೆದ ವರ್ಗಗಳಲ್ಲಿ ತ್ವರಿತ ತಪಾಸಣೆಗಾಗಿ ಗೇರು ಎಲೆಗಳ ಫೋಟೋಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ ಅಥವಾ ಕ್ಯಾಮೆರಾದಿಂದ ಸೆರೆಹಿಡಿಯಿರಿ. ಟಾಪ್-3 ಅಂಕಗಳು, ರೋಗಲಕ್ಷಣ ಮಾಹಿತಿ, ಸ್ಕ್ಯಾನ್ ಇತಿಹಾಸ ಮತ್ತು PDF ವರದಿಯನ್ನು ಪಡೆಯಿರಿ.",
    startDetection: "ಪತ್ತೆ ಪ್ರಾರಂಭಿಸಿ",
    viewHistory: "ಸ್ಕ್ಯಾನ್ ಇತಿಹಾಸ ನೋಡಿ",
    metricCategories: "5 ವರ್ಗಗಳು",
    metricCategoriesSub: "4 ರೋಗಗಳು + ಆರೋಗ್ಯಕರ",
    metricInput: "224 × 224 px",
    metricInputSub: "ಪ್ರಮಾಣೀಕೃತ RGB ಇನ್‌ಪುಟ್",
    metricEngineSub: "ಸ್ಥಳೀಯ ಇನ್ಫರೆನ್ಸ್ ಎಂಜಿನ್",
    supportedTitle: "ಬೆಂಬಲಿತ ರೋಗ ವರ್ಗಗಳು",
    supportedSub:
      "ಈ AI ಮಾದರಿಯು ಕೆಳಗಿನ ಐದು ವರ್ಗಗಳನ್ನು ಮಾತ್ರ ಗುರುತಿಸುತ್ತದೆ. ಲಕ್ಷಣಗಳು ಮತ್ತು ನಿರ್ವಹಣಾ ಮಾರ್ಗದರ್ಶನಕ್ಕಾಗಿ ಯಾವುದೇ ಕಾರ್ಡ್ ಕ್ಲಿಕ್ ಮಾಡಿ.",
    analyzeLeafBtn: "ಎಲೆಯನ್ನು ವಿಶ್ಲೇಷಿಸಿ",
    uploadSectionTitle: "ಎಲೆಯ ಚಿತ್ರ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ ಅಥವಾ ಫೋಟೋ ತೆಗೆಯಿರಿ",
    uploadFromGallery: "ಗ್ಯಾಲರಿಯಿಂದ ಅಪ್‌ಲೋಡ್",
    takePhoto: "ಫೋಟೋ ತೆಗೆಯಿರಿ",
    dropzoneTitle: "ಗೇರು ಎಲೆಯ ಫೋಟೋವನ್ನು ಇಲ್ಲಿ ಬಿಡಿ",
    dropzoneSub: "ಅಥವಾ ಮೇಲಿನ ಗ್ಯಾಲರಿ / ಕ್ಯಾಮೆರಾ ಬಟನ್ ಬಳಸಿ (JPG, PNG, WEBP, BMP, ಗರಿಷ್ಠ 15 MB)",
    cameraCaptureTitle: "ಕ್ಯಾಮೆರಾ ಪೂರ್ವವೀಕ್ಷಣೆ (ಹಿಂಬದಿಯ ಕ್ಯಾಮೆರಾ)",
    captureBtn: "ಫೋಟೋ ಸೆರೆಹಿಡಿಯಿರಿ",
    cancelCameraBtn: "ಕ್ಯಾಮೆರಾ ರದ್ದುಮಾಡಿ",
    retakeBtn: "ಮತ್ತೆ ತೆಗೆಯಿರಿ",
    clearBtn: "ತೆರವುಗೊಳಿಸಿ",
    analyzingText: "ConvNeXt-Small ಮಾದರಿಯಿಂದ ವಿಶ್ಲೇಷಣೆ ನಡೆಯುತ್ತಿದೆ...",
    resultsTitle: "ಪತ್ತೆ ಫಲಿತಾಂಶಗಳು",
    showAll5: "ಎಲ್ಲಾ 5 ತೋರಿಸಿ",
    showTop3: "ಟಾಪ್ 3 ತೋರಿಸಿ",
    emptyResultText:
      "ಒಂದೇ ಗೇರು ಎಲೆಯ ಸ್ಪಷ್ಟ ಫೋಟೋವನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ ಅಥವಾ ಸೆರೆಹಿಡಿದು 'ಎಲೆಯನ್ನು ವಿಶ್ಲೇಷಿಸಿ' ಕ್ಲಿಕ್ ಮಾಡಿ.",
    primaryPrediction: "ಅಂದಾಜಿಸಿದ ವರ್ಗ",
    modelScoreLabel: "ಮಾದರಿ ಅಂಕ",
    scoreNotCalibratedNote: "ಇದು ಮಾದರಿಯ ಕಚ್ಚಾ ಅಂಕವಾಗಿದೆ (ವೈಜ್ಞಾನಿಕವಾಗಿ ಪ್ರಮಾಣೀಕರಿಸಿದ ಸಂಭವನೀಯತೆಯಲ್ಲ).",
    lowConfidenceWarn:
      "ಕಡಿಮೆ ವಿಶ್ವಾಸಾರ್ಹತೆಯ ಅಂಕ. ಮಸುಕಾದ ಚಿತ್ರ, ಬೆಳಕಿನ ಕೊರತೆ ಅಥವಾ ಬೆಂಬಲವಿಲ್ಲದ ರೋಗವು ನಿಖರತೆಯ ಮೇಲೆ ಪರಿಣಾಮ ಬೀರಬಹುದು—ಸ್ಪಷ್ಟವಾದ ಒಂದೇ ಎಲೆಯ ಫೋಟೋ ಪ್ರಯತ್ನಿಸಿ.",
    unsupportedClassifierNote:
      "ಸೂಚನೆ: ಈ ಮಾದರಿಯು ಕೇವಲ 5 ವರ್ಗಗಳನ್ನು ಮಾತ್ರ ಗುರುತಿಸುತ್ತದೆ (Anthracnose, Gummosis, Healthy, Leaf Miner, Red Rust). ಸಂಬಂಧವಿಲ್ಲದ ಚಿತ್ರಗಳು ತಪ್ಪಾದ ಫಲಿತಾಂಶ ನೀಡಬಹುದು.",
    top3Heading: "ಟಾಪ್-3 ಅಂದಾಜುಗಳು",
    all5Heading: "ಎಲ್ಲಾ 5 ವರ್ಗಗಳ ಅಂಕಗಳು",
    symptomsHeading: "ಸಾಮಾನ್ಯವಾಗಿ ಕಾಣಿಸುವ ಲಕ್ಷಣಗಳು",
    preventionHeading: "ಸಾಮಾನ್ಯ ತಡೆಗಟ್ಟುವ ವಿಧಾನಗಳು",
    managementHeading: "ಶಿಫಾರಸು ಮಾಡಲಾದ ನಿರ್ವಹಣಾ ಕ್ರಮಗಳು",
    expertHeading: "ಕೃಷಿ ತಜ್ಞರನ್ನು ಯಾವಾಗ ಸಂಪರ್ಕಿಸಬೇಕು",
    disclaimerTitle: "ಮಹತ್ವದ ಸೂಚನೆ:",
    disclaimerBody:
      "AI ಫಲಿತಾಂಶಗಳು ಕೇವಲ ಪ್ರಾಥಮಿಕ ಮಾರ್ಗದರ್ಶನಕ್ಕಾಗಿ ಮಾತ್ರ. ಯಾವುದೇ ಚಿಕಿತ್ಸೆ ಅಥವಾ ಸಿಂಪಡಣೆ ಮಾಡುವ ಮೊದಲು ಅರ್ಹ ಕೃಷಿ ತಜ್ಞರಿಂದ ದೃಢೀಕರಿಸಿಕೊಳ್ಳಿ.",
    downloadPdfBtn: "PDF ವರದಿ ಡೌನ್‌ಲೋಡ್",
    deviceLabel: "ಸಾಧನ",
    inferenceLabel: "ಸಮಯ",
    historyTitle: "ಸ್ಕ್ಯಾನ್ ಇತಿಹಾಸ",
    historySubPrefix: "ನಿಮ್ಮ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಸ್ಥಳೀಯವಾಗಿ ಉಳಿಸಲಾಗಿದೆ",
    clearHistoryBtn: "ಇತಿಹಾಸ ತೆರವುಗೊಳಿಸಿ",
    confirmClearText: "ಎಲ್ಲಾ ಉಳಿಸಿದ ಸ್ಕ್ಯಾನ್ ದಾಖಲೆಗಳನ್ನು ಅಳಿಸಬೇಕೇ? ಇದನ್ನು ಹಿಂತಿರುಗಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ.",
    confirmYesBtn: "ಹೌದು, ಎಲ್ಲಾ ಅಳಿಸಿ",
    confirmCancelBtn: "ರದ್ದುಮಾಡಿ",
    noHistoryText: "ಇನ್ನೂ ಯಾವುದೇ ಸ್ಕ್ಯಾನ್ ದಾಖಲಾಗಿಲ್ಲ.",
    runFirstBtn: "ಮೊದಲ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ",
    colImage: "ಚಿತ್ರ",
    colFilename: "ಫೈಲ್ ಹೆಸರು",
    colClass: "ಅಂದಾಜಿಸಿದ ವರ್ಗ",
    colScore: "ಮಾದರಿ ಅಂಕ",
    colDate: "ದಿನಾಂಕ ಮತ್ತು ಸಮಯ",
    colActions: "ಕ್ರಿಯೆಗಳು",
    viewBtn: "ನೋಡಿ",
    deleteBtn: "ಅಳಿಸಿ",
    analyticsTitle: "ಸ್ಕ್ಯಾನ್ ಇತಿಹಾಸ ವಿಶ್ಲೇಷಣೆ",
    analyticsSub: "ನಿಮ್ಮ ಬ್ರೌಸರ್‌ನ ಸ್ಥಳೀಯ ಸ್ಕ್ಯಾನ್ ಇತಿಹಾಸದಿಂದ ಮಾತ್ರ ಲೆಕ್ಕಹಾಕಿದ ಅಂಕಿಅಂಶಗಳು.",
    statTotalScans: "ಒಟ್ಟು ಸ್ಕ್ಯಾನ್‌ಗಳು",
    statHealthyScans: "ಆರೋಗ್ಯಕರ ಎಲೆಗಳು",
    statDiseaseScans: "ರೋಗ ಅಂದಾಜುಗಳು",
    statMostFrequent: "ಹೆಚ್ಚಾಗಿ ಕಂಡುಬಂದ ವರ್ಗ",
    analyticsDistTitle: "ವರ್ಗಗಳ ವಿತರಣೆ (ಸ್ಥಳೀಯ ಸ್ಕ್ಯಾನ್‌ಗಳು)",
    analyticsRecentTitle: "ಇತ್ತೀಚಿನ ಸ್ಕ್ಯಾನ್ ಚಟುವಟಿಕೆ",
    analyticsDisclaimer:
      "ಸೂಚನೆ: ಈ ಅಂಕಿಅಂಶಗಳು ನಿಮ್ಮ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಸ್ಕ್ಯಾನ್ ಮಾಡಿದ ಚಿತ್ರಗಳನ್ನು ಮಾತ್ರ ಪ್ರತಿಬಿಂಬಿಸುತ್ತವೆ; ಇವು ತೋಟಗಳು ಅಥವಾ ಪ್ರದೇಶಗಳಲ್ಲಿನ ನಿಜವಾದ ರೋಗ ಹರಡುವಿಕೆಯನ್ನು ಸೂಚಿಸುವುದಿಲ್ಲ.",
    noAnalyticsData: "ವಿಶ್ಲೇಷಣೆಯನ್ನು ನೋಡಲು ಕನಿಷ್ಠ ಒಂದು ಎಲೆಯ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ.",
    footerNote:
      "ಕ್ಯಾಶ್ಯೂಗಾರ್ಡ್ AI • ಪೂರ್ವ-ತರಬೇತಿ ಪಡೆದ ConvNeXt-Small (Anthracnose, Gummosis, Healthy, Leaf Miner, Red Rust)",
    invalidFileType: "ದಯವಿಟ್ಟು ಮಾನ್ಯವಾದ ಚಿತ್ರ ಫೈಲ್ ಆಯ್ಕೆಮಾಡಿ (JPG, JPEG, PNG, WEBP, ಅಥವಾ BMP).",
    invalidImageDimensions: "ಚಿತ್ರವು ಹಾನಿಗೊಳಗಾಗಿದೆ ಅಥವಾ ತುಂಬಾ ಚಿಕ್ಕದಾಗಿದೆ (ಕನಿಷ್ಠ 64 × 64 px ಅಗತ್ಯವಿದೆ).",
    cameraPermissionDenied:
      "ಕ್ಯಾಮೆರಾ ಅನುಮತಿ ನಿರಾಕರಿಸಲಾಗಿದೆ. ದಯವಿಟ್ಟು ಬ್ರೌಸರ್ ಸೆಟ್ಟಿಂಗ್‌ಗಳಲ್ಲಿ ಅನುಮತಿ ನೀಡಿ ಅಥವಾ ಗ್ಯಾಲರಿಯಿಂದ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ.",
    cameraUnavailable:
      "ಈ ಸಾಧನದಲ್ಲಿ ಲೈವ್ ಕ್ಯಾಮೆರಾ ಲಭ್ಯವಿಲ್ಲ. ಸಾಮಾನ್ಯ ಫೈಲ್/ಕ್ಯಾಮೆರಾ ಆಯ್ಕೆಯನ್ನು ತೆರೆಯಲಾಗುತ್ತಿದೆ.",
    learnMoreBtn: "ಮಾರ್ಗದರ್ಶನ ನೋಡಿ",
    closeModalBtn: "ಮುಚ್ಚಿ",
  },
};
