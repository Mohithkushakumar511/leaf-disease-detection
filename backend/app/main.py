"""FastAPI backend for Cashew Disease Detection."""

import os
from contextlib import asynccontextmanager
from pathlib import Path

from fastapi import FastAPI, File, HTTPException, Request, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles

from app.model_service import CashewDiseaseClassifier
from app.schemas import HealthResponse, ModelInfoResponse, PredictionResponse

MAX_UPLOAD_BYTES = 15 * 1024 * 1024  # 15 MB
ALLOWED_EXTENSIONS = {".jpg", ".jpeg", ".png", ".webp", ".bmp"}

FRONTEND_DIST_DIR = Path(__file__).resolve().parent.parent.parent / "frontend" / "dist"


def get_allowed_origins() -> list[str]:
    """Read allowed CORS origins from ALLOWED_ORIGINS env var or use local defaults."""
    raw = os.getenv(
        "ALLOWED_ORIGINS",
        "http://localhost:5173,http://127.0.0.1:5173,http://localhost:4173,http://127.0.0.1:4173",
    )
    return [origin.strip() for origin in raw.split(",") if origin.strip()]


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Load the pretrained ConvNeXt-Small model once at application startup."""
    classifier = CashewDiseaseClassifier()
    classifier.load()
    app.state.classifier = classifier
    yield


app = FastAPI(
    title="Cashew Disease Detection API",
    description="Inference API powered by pretrained ConvNeXt-Small (5 cashew leaf classes).",
    version="1.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=get_allowed_origins(),
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


def _get_classifier(request: Request) -> CashewDiseaseClassifier:
    classifier: CashewDiseaseClassifier | None = getattr(
        request.app.state, "classifier", None
    )
    if classifier is None or not classifier.is_loaded:
        raise HTTPException(status_code=503, detail="Model is not loaded.")
    return classifier


@app.get("/api/health", response_model=HealthResponse)
def health_check(request: Request) -> HealthResponse:
    """Return service health and GPU/CPU device status."""
    classifier = getattr(request.app.state, "classifier", None)
    loaded = bool(classifier and classifier.is_loaded)
    return HealthResponse(
        status="ok" if loaded else "initializing",
        model_loaded=loaded,
        cuda_available=bool(classifier and classifier.device.type == "cuda"),
        device=classifier.device.type if classifier else "unknown",
        device_name=classifier.device_name if classifier else "unknown",
    )


@app.get("/api/model-info", response_model=ModelInfoResponse)
def model_info(request: Request) -> ModelInfoResponse:
    """Return loaded model architecture, input dimensions, and supported classes."""
    classifier = _get_classifier(request)
    return ModelInfoResponse(
        architecture=classifier.architecture,
        num_classes=classifier.num_classes,
        classes=classifier.label_names,
        input_size=classifier.input_size,
    )


@app.post("/api/predict", response_model=PredictionResponse)
async def predict_leaf_disease(
    request: Request, file: UploadFile = File(...)
) -> PredictionResponse:
    """Classify an uploaded cashew leaf image into the 5 supported classes."""
    classifier = _get_classifier(request)

    filename = file.filename or "uploaded_image"
    ext = Path(filename).suffix.lower()
    if ext and ext not in ALLOWED_EXTENSIONS:
        raise HTTPException(
            status_code=400,
            detail=(
                f"Unsupported file extension '{ext}'. "
                f"Allowed formats: {', '.join(sorted(ALLOWED_EXTENSIONS))}."
            ),
        )

    contents = await file.read()
    if not contents:
        raise HTTPException(status_code=400, detail="Uploaded file is empty.")
    if len(contents) > MAX_UPLOAD_BYTES:
        raise HTTPException(
            status_code=413,
            detail="Uploaded file exceeds the 15 MB size limit.",
        )

    try:
        result = classifier.predict_bytes(contents)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc

    return PredictionResponse(filename=filename, **result)


if FRONTEND_DIST_DIR.is_dir():
    assets_dir = FRONTEND_DIST_DIR / "assets"
    if assets_dir.is_dir():
        app.mount("/assets", StaticFiles(directory=assets_dir), name="assets")

    @app.get("/{full_path:path}", include_in_schema=False)
    def serve_frontend(full_path: str):
        """Serve built React SPA for non-API routes in production."""
        if full_path.startswith("api/"):
            raise HTTPException(status_code=404, detail="API endpoint not found.")
        candidate = FRONTEND_DIST_DIR / full_path
        if full_path and candidate.is_file():
            return FileResponse(candidate)
        return FileResponse(FRONTEND_DIST_DIR / "index.html")
