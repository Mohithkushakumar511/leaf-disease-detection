import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  BarChart3,
  Camera,
  CheckCircle2,
  Cpu,
  Download,
  Eye,
  History,
  Home,
  ImagePlus,
  Info,
  Leaf,
  Loader2,
  Menu,
  RotateCcw,
  ScanSearch,
  ShieldCheck,
  Trash2,
  UploadCloud,
  X,
} from "lucide-react";
import { fetchHealth, fetchModelInfo, predictLeafImage } from "./api";
import {
  DISEASE_INFO,
  SUPPORTED_CLASSES,
  getDiseaseContent,
} from "./diseaseInfo";
import { UI_STRINGS, type Language } from "./i18n";
import { generateDiagnosisPdf } from "./pdfReport";
import type {
  HealthResponse,
  HistoryItem,
  ModelInfoResponse,
  PredictionResponse,
} from "./types";

type PageTab = "home" | "detect" | "history" | "analytics";

const HISTORY_STORAGE_KEY = "cashew_detection_history_v1";
const LANG_STORAGE_KEY = "cashew_ui_lang_v1";
const MAX_HISTORY_ITEMS = 25;
const ALLOWED_MIME_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/bmp",
]);

function loadHistory(): HistoryItem[] {
  try {
    const raw = localStorage.getItem(HISTORY_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function loadLanguage(): Language {
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    return saved === "kn" ? "kn" : "en";
  } catch {
    return "en";
  }
}

async function validateImageFile(
  file: File
): Promise<{ valid: boolean; reason?: "type" | "dimensions" }> {
  const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
  const validExt = ["jpg", "jpeg", "png", "webp", "bmp"].includes(ext);
  if (!ALLOWED_MIME_TYPES.has(file.type) && !validExt) {
    return { valid: false, reason: "type" };
  }

  return new Promise((resolve) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      URL.revokeObjectURL(url);
      if (img.width < 64 || img.height < 64) {
        resolve({ valid: false, reason: "dimensions" });
      } else {
        resolve({ valid: true });
      }
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      resolve({ valid: false, reason: "dimensions" });
    };
    img.src = url;
  });
}

async function createThumbnail(file: File): Promise<string> {
  return new Promise((resolve) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      const size = 140;
      const canvas = document.createElement("canvas");
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        const scale = Math.max(size / img.width, size / img.height);
        const w = img.width * scale;
        const h = img.height * scale;
        ctx.drawImage(img, (size - w) / 2, (size - h) / 2, w, h);
      }
      URL.revokeObjectURL(url);
      resolve(canvas.toDataURL("image/jpeg", 0.78));
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      resolve("");
    };
    img.src = url;
  });
}

export default function App() {
  const [activePage, setActivePage] = useState<PageTab>("home");
  const [lang, setLang] = useState<Language>(loadLanguage);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [health, setHealth] = useState<HealthResponse | null>(null);
  const [modelInfo, setModelInfo] = useState<ModelInfoResponse | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>("");
  const [captureSource, setCaptureSource] = useState<"gallery" | "camera" | null>(
    null
  );
  const [isDragging, setIsDragging] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string>("");
  const [prediction, setPrediction] = useState<PredictionResponse | null>(null);
  const [scanTimestamp, setScanTimestamp] = useState<string>("");
  const [showAllClasses, setShowAllClasses] = useState(false);
  const [history, setHistory] = useState<HistoryItem[]>(loadHistory);
  const [confirmClearHistory, setConfirmClearHistory] = useState(false);
  const [modalClass, setModalClass] = useState<string | null>(null);

  // Camera state
  const [cameraActive, setCameraActive] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const galleryInputRef = useRef<HTMLInputElement | null>(null);
  const fallbackCameraInputRef = useRef<HTMLInputElement | null>(null);

  const t = UI_STRINGS[lang];

  useEffect(() => {
    fetchHealth()
      .then(setHealth)
      .catch(() => setHealth(null));
    fetchModelInfo()
      .then(setModelInfo)
      .catch(() => setModelInfo(null));
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // ignore
    }
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(history));
    } catch {
      // ignore storage quota errors
    }
  }, [history]);

  const stopCameraStream = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setCameraActive(false);
  }, []);

  useEffect(() => {
    return () => {
      stopCameraStream();
      if (previewUrl.startsWith("blob:")) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl, stopCameraStream]);

  useEffect(() => {
    if (cameraActive && videoRef.current && streamRef.current) {
      videoRef.current.srcObject = streamRef.current;
    }
  }, [cameraActive]);

  const navigateTo = (tab: PageTab) => {
    if (tab !== "detect") {
      stopCameraStream();
    }
    setActivePage(tab);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSelectFile = useCallback(
    async (file: File | undefined, source: "gallery" | "camera" = "gallery") => {
      if (!file) return;
      setError("");
      setPrediction(null);

      const validation = await validateImageFile(file);
      if (!validation.valid) {
        setError(
          validation.reason === "type"
            ? t.invalidFileType
            : t.invalidImageDimensions
        );
        return;
      }

      setCaptureSource(source);
      setSelectedFile(file);
      setPreviewUrl((prev) => {
        if (prev.startsWith("blob:")) URL.revokeObjectURL(prev);
        return URL.createObjectURL(file);
      });
    },
    [t.invalidFileType, t.invalidImageDimensions]
  );

  const handleOpenCamera = async () => {
    setError("");
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setError(t.cameraUnavailable);
      fallbackCameraInputRef.current?.click();
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: { ideal: "environment" },
          width: { ideal: 1280 },
          height: { ideal: 960 },
        },
        audio: false,
      });
      streamRef.current = stream;
      setPrediction(null);
      setCameraActive(true);
    } catch (err) {
      const name = err instanceof DOMException ? err.name : "";
      if (name === "NotAllowedError" || name === "PermissionDeniedError") {
        setError(t.cameraPermissionDenied);
      } else {
        setError(t.cameraUnavailable);
        fallbackCameraInputRef.current?.click();
      }
    }
  };

  const handleCapturePhoto = () => {
    const video = videoRef.current;
    if (!video || !video.videoWidth || !video.videoHeight) return;

    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    canvas.toBlob(
      (blob) => {
        if (!blob) return;
        const capturedFile = new File(
          [blob],
          `cashew_capture_${Date.now()}.jpg`,
          { type: "image/jpeg" }
        );
        stopCameraStream();
        handleSelectFile(capturedFile, "camera");
      },
      "image/jpeg",
      0.92
    );
  };

  const handleClear = () => {
    stopCameraStream();
    setSelectedFile(null);
    setCaptureSource(null);
    setPrediction(null);
    setError("");
    setScanTimestamp("");
    setPreviewUrl((prev) => {
      if (prev.startsWith("blob:")) URL.revokeObjectURL(prev);
      return "";
    });
    if (galleryInputRef.current) galleryInputRef.current.value = "";
    if (fallbackCameraInputRef.current) fallbackCameraInputRef.current.value = "";
  };

  const handleRetake = () => {
    handleClear();
    handleOpenCamera();
  };

  const handleAnalyze = async () => {
    if (!selectedFile) return;
    setIsLoading(true);
    setError("");
    try {
      const result = await predictLeafImage(selectedFile);
      const nowStr = new Date().toLocaleString();
      setPrediction(result);
      setScanTimestamp(nowStr);
      const thumbnail = await createThumbnail(selectedFile);
      const newEntry: HistoryItem = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        timestamp: nowStr,
        thumbnail,
        result,
      };
      setHistory((prev) => [newEntry, ...prev].slice(0, MAX_HISTORY_ITEMS));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to analyze image.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleInspectHistoryItem = (item: HistoryItem) => {
    stopCameraStream();
    setSelectedFile(null);
    setCaptureSource(null);
    setError("");
    setPrediction(item.result);
    setScanTimestamp(item.timestamp);
    setPreviewUrl(item.thumbnail);
    navigateTo("detect");
  };

  const handleDeleteHistoryItem = (id: string) => {
    setHistory((prev) => prev.filter((item) => item.id !== id));
  };

  const handleConfirmClearHistory = () => {
    setHistory([]);
    setConfirmClearHistory(false);
    localStorage.removeItem(HISTORY_STORAGE_KEY);
  };

  // Analytics computed strictly from local scan history
  const analytics = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const cls of SUPPORTED_CLASSES) {
      counts[cls] = 0;
    }
    let healthyCount = 0;
    let diseaseCount = 0;

    for (const item of history) {
      const label = item.result.predicted_class;
      if (label in counts) {
        counts[label] += 1;
      }
      if (label === "Healthy") {
        healthyCount += 1;
      } else {
        diseaseCount += 1;
      }
    }

    let topCategory = "—";
    let maxCount = 0;
    for (const cls of SUPPORTED_CLASSES) {
      if (counts[cls] > maxCount) {
        maxCount = counts[cls];
        topCategory = cls;
      }
    }

    return {
      total: history.length,
      healthyCount,
      diseaseCount,
      topCategory,
      counts,
    };
  }, [history]);

  const diseaseMeta = prediction
    ? DISEASE_INFO[prediction.predicted_class]
    : undefined;
  const localizedDisease = prediction
    ? getDiseaseContent(prediction.predicted_class, lang)
    : undefined;

  const displayedScores = prediction
    ? showAllClasses
      ? prediction.all_predictions
      : prediction.top_3
    : [];

  const modalContent = modalClass ? getDiseaseContent(modalClass, lang) : undefined;
  const modalEntry = modalClass ? DISEASE_INFO[modalClass] : undefined;

  return (
    <div className="app-root">
      <header className="navbar">
        <div className="navbar-inner">
          <button
            type="button"
            className="brand-btn"
            onClick={() => navigateTo("home")}
          >
            <div className="brand-mark">
              <Leaf size={20} />
            </div>
            <div>
              <span className="brand-name">{t.brandName}</span>
              <span className="brand-sub">{t.brandSub}</span>
            </div>
          </button>

          <nav className="nav-links" aria-label="Primary navigation">
            <button
              type="button"
              className={`nav-link ${activePage === "home" ? "active" : ""}`}
              onClick={() => navigateTo("home")}
            >
              <Home size={15} />
              {t.navHome}
            </button>
            <button
              type="button"
              className={`nav-link ${activePage === "detect" ? "active" : ""}`}
              onClick={() => navigateTo("detect")}
            >
              <ScanSearch size={15} />
              {t.navDetect}
            </button>
            <button
              type="button"
              className={`nav-link ${activePage === "history" ? "active" : ""}`}
              onClick={() => navigateTo("history")}
            >
              <History size={15} />
              {t.navHistory}
              {history.length > 0 && (
                <span className="nav-badge">{history.length}</span>
              )}
            </button>
            <button
              type="button"
              className={`nav-link ${activePage === "analytics" ? "active" : ""}`}
              onClick={() => navigateTo("analytics")}
            >
              <BarChart3 size={15} />
              {t.navAnalytics}
            </button>
          </nav>

          <div className="nav-right">
            <div className="lang-switch" role="group" aria-label="Language selector">
              <button
                type="button"
                className={`lang-btn ${lang === "en" ? "active" : ""}`}
                onClick={() => setLang("en")}
              >
                EN
              </button>
              <button
                type="button"
                className={`lang-btn ${lang === "kn" ? "active" : ""}`}
                onClick={() => setLang("kn")}
              >
                ಕನ್ನಡ
              </button>
            </div>

            <div className="nav-status">
              <span
                className={`status-chip ${health?.model_loaded ? "ready" : "offline"}`}
              >
                <Activity size={13} />
                {health?.model_loaded ? t.modelReady : t.backendOffline}
              </span>
              {health && (
                <span className="status-chip">
                  <Cpu size={13} />
                  {health.cuda_available ? t.gpuActive : t.cpuMode}
                </span>
              )}
            </div>

            <button
              type="button"
              className="mobile-menu-btn"
              aria-label="Toggle navigation menu"
              onClick={() => setMobileMenuOpen((v) => !v)}
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        <div className={`mobile-drawer ${mobileMenuOpen ? "open" : ""}`}>
          <button
            type="button"
            className={`nav-link ${activePage === "home" ? "active" : ""}`}
            onClick={() => navigateTo("home")}
          >
            <Home size={16} /> {t.navHome}
          </button>
          <button
            type="button"
            className={`nav-link ${activePage === "detect" ? "active" : ""}`}
            onClick={() => navigateTo("detect")}
          >
            <ScanSearch size={16} /> {t.navDetect}
          </button>
          <button
            type="button"
            className={`nav-link ${activePage === "history" ? "active" : ""}`}
            onClick={() => navigateTo("history")}
          >
            <History size={16} /> {t.navHistory} ({history.length})
          </button>
          <button
            type="button"
            className={`nav-link ${activePage === "analytics" ? "active" : ""}`}
            onClick={() => navigateTo("analytics")}
          >
            <BarChart3 size={16} /> {t.navAnalytics}
          </button>
        </div>
      </header>

      <main className="page-container">
        {activePage === "home" && (
          <>
            <section className="hero-section">
              <div className="hero-content">
                <div className="hero-eyebrow">
                  <ShieldCheck size={14} />
                  {t.heroEyebrow}
                </div>
                <h1 className="hero-title">{t.heroTitle}</h1>
                <p className="hero-desc">{t.heroDesc}</p>
                <div className="hero-actions">
                  <button
                    type="button"
                    className="btn btn-lime"
                    onClick={() => navigateTo("detect")}
                  >
                    {t.startDetection}
                    <ArrowRight size={17} />
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline-light"
                    onClick={() => navigateTo("history")}
                  >
                    {t.viewHistory}
                  </button>
                </div>

                <div className="hero-metrics">
                  <div className="metric-item">
                    <strong>{t.metricCategories}</strong>
                    <span>{t.metricCategoriesSub}</span>
                  </div>
                  <div className="metric-item">
                    <strong>{t.metricInput}</strong>
                    <span>{t.metricInputSub}</span>
                  </div>
                  <div className="metric-item">
                    <strong>{health?.device_name ?? modelInfo?.architecture ?? "ConvNeXt-Small"}</strong>
                    <span>{t.metricEngineSub}</span>
                  </div>
                </div>
              </div>

              <div className="hero-visual">
                <img
                  src="/hero-cashew.jpg"
                  alt="Healthy green cashew orchard leaves in morning sunlight"
                />
                <div className="hero-visual-overlay" />
              </div>
            </section>

            <section className="section-block">
              <div className="section-header">
                <div>
                  <h2>{t.supportedTitle}</h2>
                  <p>{t.supportedSub}</p>
                </div>
                <button
                  type="button"
                  className="btn btn-forest"
                  onClick={() => navigateTo("detect")}
                >
                  {t.analyzeLeafBtn}
                </button>
              </div>

              <div className="classes-grid">
                {SUPPORTED_CLASSES.map((className) => {
                  const entry = DISEASE_INFO[className];
                  const content = getDiseaseContent(className, lang)!;
                  return (
                    <button
                      key={className}
                      type="button"
                      className="class-card"
                      onClick={() => setModalClass(className)}
                    >
                      <div>
                        <div className="class-card-top">
                          <h3>{content.displayName}</h3>
                          <span className={`severity-pill ${entry.severity}`}>
                            {content.tag}
                          </span>
                        </div>
                        <p style={{ marginTop: 10 }}>{content.summary}</p>
                      </div>
                      <span className="class-card-link">
                        {t.learnMoreBtn} <ArrowRight size={14} />
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
          </>
        )}

        {activePage === "detect" && (
          <section className="detect-grid">
            <div className="panel">
              <div className="panel-header">
                <h2>{t.uploadSectionTitle}</h2>
              </div>

              <input
                ref={galleryInputRef}
                type="file"
                accept=".jpg,.jpeg,.png,.webp,.bmp,image/*"
                hidden
                onChange={(e) =>
                  handleSelectFile(e.target.files?.[0], "gallery")
                }
              />
              <input
                ref={fallbackCameraInputRef}
                type="file"
                accept="image/*"
                capture="environment"
                hidden
                onChange={(e) =>
                  handleSelectFile(e.target.files?.[0], "camera")
                }
              />

              <div className="capture-mode-bar">
                <button
                  type="button"
                  className="btn btn-outline"
                  disabled={isLoading}
                  onClick={() => {
                    stopCameraStream();
                    galleryInputRef.current?.click();
                  }}
                >
                  <ImagePlus size={17} />
                  {t.uploadFromGallery}
                </button>
                <button
                  type="button"
                  className="btn btn-outline"
                  disabled={isLoading}
                  onClick={handleOpenCamera}
                >
                  <Camera size={17} />
                  {t.takePhoto}
                </button>
              </div>

              {cameraActive ? (
                <>
                  <div className="preview-frame">
                    <video ref={videoRef} autoPlay playsInline muted />
                  </div>
                  <div className="file-info-bar">
                    <span>{t.cameraCaptureTitle}</span>
                  </div>
                  <div className="detect-actions">
                    <button
                      type="button"
                      className="btn btn-forest"
                      onClick={handleCapturePhoto}
                    >
                      <Camera size={17} />
                      {t.captureBtn}
                    </button>
                    <button
                      type="button"
                      className="btn btn-outline"
                      onClick={stopCameraStream}
                    >
                      <X size={16} />
                      {t.cancelCameraBtn}
                    </button>
                  </div>
                </>
              ) : !previewUrl ? (
                <div
                  className={`upload-zone ${isDragging ? "dragging" : ""}`}
                  onClick={() => galleryInputRef.current?.click()}
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsDragging(true);
                  }}
                  onDragLeave={() => setIsDragging(false)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setIsDragging(false);
                    handleSelectFile(e.dataTransfer.files?.[0], "gallery");
                  }}
                >
                  <div className="upload-icon-wrap">
                    <UploadCloud size={24} />
                  </div>
                  <h3>{t.dropzoneTitle}</h3>
                  <p>{t.dropzoneSub}</p>
                </div>
              ) : (
                <>
                  <div className="preview-frame">
                    <img src={previewUrl} alt="Selected cashew leaf preview" />
                    {isLoading && (
                      <div className="analyzing-overlay">
                        <Loader2 size={28} className="spin" />
                        <span>{t.analyzingText}</span>
                      </div>
                    )}
                  </div>
                  {selectedFile && (
                    <div className="file-info-bar">
                      <span>{selectedFile.name}</span>
                      <span>{(selectedFile.size / 1024).toFixed(1)} KB</span>
                    </div>
                  )}
                </>
              )}

              {!cameraActive && (
                <div className="detect-actions">
                  <button
                    type="button"
                    className="btn btn-forest"
                    disabled={!selectedFile || isLoading}
                    onClick={handleAnalyze}
                  >
                    {isLoading ? (
                      <>
                        <Loader2 size={17} className="spin" />
                        {t.analyzingText}
                      </>
                    ) : (
                      <>
                        <ScanSearch size={17} />
                        {t.analyzeLeafBtn}
                      </>
                    )}
                  </button>
                  {captureSource === "camera" && (
                    <button
                      type="button"
                      className="btn btn-outline"
                      disabled={isLoading}
                      onClick={handleRetake}
                    >
                      <RotateCcw size={15} />
                      {t.retakeBtn}
                    </button>
                  )}
                  {(previewUrl || selectedFile) && (
                    <button
                      type="button"
                      className="btn btn-outline"
                      disabled={isLoading}
                      onClick={handleClear}
                    >
                      <X size={16} />
                      {t.clearBtn}
                    </button>
                  )}
                </div>
              )}

              {error && (
                <div className="alert-box error" role="alert">
                  <AlertTriangle size={18} style={{ flexShrink: 0 }} />
                  <span>{error}</span>
                </div>
              )}
            </div>

            <div className="panel">
              <div className="panel-header">
                <h2>{t.resultsTitle}</h2>
                {prediction && (
                  <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                    <button
                      type="button"
                      className="btn btn-outline btn-sm"
                      onClick={() => setShowAllClasses((v) => !v)}
                    >
                      {showAllClasses ? t.showTop3 : t.showAll5}
                    </button>
                    <button
                      type="button"
                      className="btn btn-forest btn-sm"
                      onClick={() =>
                        generateDiagnosisPdf(
                          prediction,
                          previewUrl,
                          scanTimestamp || new Date().toLocaleString()
                        )
                      }
                    >
                      <Download size={14} />
                      {t.downloadPdfBtn}
                    </button>
                  </div>
                )}
              </div>

              {!prediction ? (
                <div className="empty-result">
                  <Leaf
                    size={36}
                    style={{ color: "var(--forest-700)", marginBottom: 10 }}
                  />
                  <p style={{ margin: 0 }}>{t.emptyResultText}</p>
                </div>
              ) : (
                <>
                  <div className="result-summary-card">
                    <div>
                      <div className="result-kicker">{t.primaryPrediction}</div>
                      <div className="result-class">
                        {localizedDisease?.displayName ??
                          prediction.predicted_class}
                      </div>
                      {diseaseMeta && localizedDisease && (
                        <span
                          className={`severity-pill ${diseaseMeta.severity}`}
                          style={{ marginTop: 8 }}
                        >
                          {localizedDisease.tag}
                        </span>
                      )}
                    </div>
                    <div className="result-conf">
                      <div className="result-kicker">{t.modelScoreLabel}</div>
                      <div className="result-conf-num">
                        {prediction.confidence.toFixed(2)}%
                      </div>
                    </div>
                  </div>
                  <div className="score-note">{t.scoreNotCalibratedNote}</div>

                  {prediction.confidence < 60 && (
                    <div className="alert-box warn">
                      <AlertTriangle size={18} style={{ flexShrink: 0 }} />
                      <span>{t.lowConfidenceWarn}</span>
                    </div>
                  )}

                  <div className="alert-box info">
                    <Info size={17} style={{ flexShrink: 0 }} />
                    <span>{t.unsupportedClassifierNote}</span>
                  </div>

                  <div className="bars-section">
                    <h3 className="sub-heading">
                      {showAllClasses ? t.all5Heading : t.top3Heading}
                    </h3>
                    {displayedScores.map((item, idx) => {
                      const labelText =
                        getDiseaseContent(item.label, lang)?.displayName ??
                        item.label;
                      return (
                        <div key={item.label} className="conf-row">
                          <div className="conf-row-top">
                            <span>
                              {idx + 1}. <strong>{labelText}</strong>
                            </span>
                            <span>{item.confidence.toFixed(2)}%</span>
                          </div>
                          <div className="conf-track">
                            <div
                              className={`conf-fill ${idx === 0 ? "primary" : ""}`}
                              style={{
                                width: `${Math.min(100, Math.max(0, item.confidence))}%`,
                              }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {localizedDisease && (
                    <div className="guidance-grid">
                      <div className="guidance-card">
                        <h3 className="sub-heading">{t.symptomsHeading}</h3>
                        <p style={{ marginBottom: 8 }}>{localizedDisease.summary}</p>
                        <ul>
                          {localizedDisease.symptoms.map((sym) => (
                            <li key={sym}>{sym}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="guidance-card">
                        <h3 className="sub-heading">{t.preventionHeading}</h3>
                        <ul>
                          {localizedDisease.prevention.map((prev) => (
                            <li key={prev}>{prev}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="guidance-card">
                        <h3 className="sub-heading">{t.managementHeading}</h3>
                        <ul>
                          {localizedDisease.management.map((mgmt) => (
                            <li key={mgmt}>{mgmt}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="guidance-card">
                        <h3 className="sub-heading">{t.expertHeading}</h3>
                        <p>{localizedDisease.whenToConsult}</p>
                      </div>
                    </div>
                  )}

                  <div className="disclaimer-box">
                    <Info size={16} style={{ flexShrink: 0, marginTop: 2 }} />
                    <span>
                      <strong>{t.disclaimerTitle}</strong> {t.disclaimerBody}
                    </span>
                  </div>

                  <div className="result-meta">
                    <span>
                      {t.deviceLabel}: {prediction.device}
                    </span>
                    <span>
                      {t.inferenceLabel}: {prediction.inference_time_ms.toFixed(1)} ms
                    </span>
                  </div>
                </>
              )}
            </div>
          </section>
        )}

        {activePage === "history" && (
          <section className="panel">
            <div className="panel-header">
              <div>
                <h2>{t.historyTitle}</h2>
                <p
                  style={{
                    margin: "2px 0 0",
                    fontSize: "0.84rem",
                    color: "var(--ink-500)",
                  }}
                >
                  {t.historySubPrefix} ({history.length})
                </p>
              </div>
              {history.length > 0 && !confirmClearHistory && (
                <button
                  type="button"
                  className="btn btn-danger-outline btn-sm"
                  onClick={() => setConfirmClearHistory(true)}
                >
                  <Trash2 size={15} />
                  {t.clearHistoryBtn}
                </button>
              )}
            </div>

            {confirmClearHistory && (
              <div className="confirm-bar" role="alert">
                <span>{t.confirmClearText}</span>
                <div className="row-actions">
                  <button
                    type="button"
                    className="btn btn-danger-outline btn-sm"
                    onClick={handleConfirmClearHistory}
                  >
                    {t.confirmYesBtn}
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() => setConfirmClearHistory(false)}
                  >
                    {t.confirmCancelBtn}
                  </button>
                </div>
              </div>
            )}

            {history.length === 0 ? (
              <div className="empty-result">
                <History
                  size={34}
                  style={{ color: "var(--ink-500)", marginBottom: 10 }}
                />
                <p style={{ margin: "0 0 16px" }}>{t.noHistoryText}</p>
                <button
                  type="button"
                  className="btn btn-forest"
                  onClick={() => navigateTo("detect")}
                >
                  {t.runFirstBtn}
                </button>
              </div>
            ) : (
              <div className="history-table-wrap">
                <table className="history-table">
                  <thead>
                    <tr>
                      <th>{t.colImage}</th>
                      <th>{t.colFilename}</th>
                      <th>{t.colClass}</th>
                      <th>{t.colScore}</th>
                      <th>{t.colDate}</th>
                      <th>{t.colActions}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {history.map((item) => {
                      const entry = DISEASE_INFO[item.result.predicted_class];
                      const displayLabel =
                        getDiseaseContent(item.result.predicted_class, lang)
                          ?.displayName ?? item.result.predicted_class;
                      return (
                        <tr key={item.id}>
                          <td>
                            {item.thumbnail ? (
                              <img
                                src={item.thumbnail}
                                alt={item.result.filename}
                                className="history-thumb"
                              />
                            ) : (
                              <div className="history-thumb" />
                            )}
                          </td>
                          <td>{item.result.filename}</td>
                          <td>
                            <span
                              className={`severity-pill ${
                                entry?.severity ?? "moderate"
                              }`}
                            >
                              {displayLabel}
                            </span>
                          </td>
                          <td>
                            <strong>{item.result.confidence.toFixed(2)}%</strong>
                          </td>
                          <td>{item.timestamp}</td>
                          <td>
                            <div className="row-actions">
                              <button
                                type="button"
                                className="btn btn-outline btn-sm"
                                onClick={() => handleInspectHistoryItem(item)}
                              >
                                <Eye size={14} />
                                {t.viewBtn}
                              </button>
                              <button
                                type="button"
                                className="btn btn-danger-outline btn-sm"
                                aria-label={`${t.deleteBtn} ${item.result.filename}`}
                                onClick={() => handleDeleteHistoryItem(item.id)}
                              >
                                <Trash2 size={14} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}

        {activePage === "analytics" && (
          <section>
            <div className="section-header">
              <div>
                <h2>{t.analyticsTitle}</h2>
                <p>{t.analyticsSub}</p>
              </div>
            </div>

            <div className="kpi-grid">
              <div className="kpi-card">
                <div className="kpi-label">{t.statTotalScans}</div>
                <div className="kpi-value">{analytics.total}</div>
              </div>
              <div className="kpi-card">
                <div className="kpi-label">{t.statHealthyScans}</div>
                <div className="kpi-value" style={{ color: "var(--healthy-ink)" }}>
                  {analytics.healthyCount}
                </div>
              </div>
              <div className="kpi-card">
                <div className="kpi-label">{t.statDiseaseScans}</div>
                <div className="kpi-value" style={{ color: "var(--danger-ink)" }}>
                  {analytics.diseaseCount}
                </div>
              </div>
              <div className="kpi-card">
                <div className="kpi-label">{t.statMostFrequent}</div>
                <div className="kpi-value" style={{ fontSize: "1.25rem" }}>
                  {analytics.topCategory === "—"
                    ? "—"
                    : getDiseaseContent(analytics.topCategory, lang)
                        ?.displayName ?? analytics.topCategory}
                </div>
              </div>
            </div>

            {analytics.total === 0 ? (
              <div className="panel empty-result">
                <BarChart3
                  size={34}
                  style={{ color: "var(--ink-500)", marginBottom: 10 }}
                />
                <p style={{ margin: "0 0 16px" }}>{t.noAnalyticsData}</p>
                <button
                  type="button"
                  className="btn btn-forest"
                  onClick={() => navigateTo("detect")}
                >
                  {t.startDetection}
                </button>
              </div>
            ) : (
              <div className="analytics-grid">
                <div className="panel">
                  <div className="panel-header">
                    <h2>{t.analyticsDistTitle}</h2>
                  </div>
                  {SUPPORTED_CLASSES.map((cls) => {
                    const count = analytics.counts[cls] ?? 0;
                    const pct =
                      analytics.total > 0 ? (count / analytics.total) * 100 : 0;
                    const labelText =
                      getDiseaseContent(cls, lang)?.displayName ?? cls;
                    return (
                      <div key={cls} className="conf-row">
                        <div className="conf-row-top">
                          <span>{labelText}</span>
                          <span>
                            <strong>{count}</strong> ({pct.toFixed(1)}%)
                          </span>
                        </div>
                        <div className="conf-track">
                          <div
                            className={`conf-fill ${
                              cls === "Healthy" ? "primary" : ""
                            }`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="panel">
                  <div className="panel-header">
                    <h2>{t.analyticsRecentTitle}</h2>
                  </div>
                  <div className="recent-list">
                    {history.slice(0, 6).map((item) => (
                      <div key={item.id} className="recent-row">
                        <div style={{ minWidth: 0 }}>
                          <div
                            style={{
                              fontWeight: 600,
                              fontSize: "0.86rem",
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                              whiteSpace: "nowrap",
                            }}
                          >
                            {getDiseaseContent(item.result.predicted_class, lang)
                              ?.displayName ?? item.result.predicted_class}
                          </div>
                          <div style={{ fontSize: "0.75rem", color: "var(--ink-500)" }}>
                            {item.result.filename} • {item.timestamp}
                          </div>
                        </div>
                        <strong>{item.result.confidence.toFixed(1)}%</strong>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            <div className="disclaimer-box" style={{ marginTop: 20 }}>
              <Info size={16} style={{ flexShrink: 0, marginTop: 2 }} />
              <span>{t.analyticsDisclaimer}</span>
            </div>
          </section>
        )}
      </main>

      {modalClass && modalContent && modalEntry && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={() => setModalClass(null)}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="panel-header">
              <div>
                <h2>{modalContent.displayName}</h2>
                <span
                  className={`severity-pill ${modalEntry.severity}`}
                  style={{ marginTop: 6 }}
                >
                  {modalContent.tag}
                </span>
              </div>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => setModalClass(null)}
              >
                <X size={15} />
                {t.closeModalBtn}
              </button>
            </div>

            <div className="guidance-grid" style={{ marginTop: 0 }}>
              <div className="guidance-card">
                <p>{modalContent.summary}</p>
              </div>
              <div className="guidance-card">
                <h3 className="sub-heading">{t.symptomsHeading}</h3>
                <ul>
                  {modalContent.symptoms.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
              <div className="guidance-card">
                <h3 className="sub-heading">{t.preventionHeading}</h3>
                <ul>
                  {modalContent.prevention.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
              <div className="guidance-card">
                <h3 className="sub-heading">{t.managementHeading}</h3>
                <ul>
                  {modalContent.management.map((m) => (
                    <li key={m}>{m}</li>
                  ))}
                </ul>
              </div>
              <div className="guidance-card">
                <h3 className="sub-heading">{t.expertHeading}</h3>
                <p>{modalContent.whenToConsult}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      <footer className="footer">
        <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
          <CheckCircle2 size={14} style={{ color: "var(--lime-600)" }} />
          {t.footerNote}
        </span>
      </footer>
    </div>
  );
}
