"""Pydantic response schemas for the Cashew Disease Detection API."""

from pydantic import BaseModel, Field


class ClassPrediction(BaseModel):
    """Single class prediction with confidence percentage."""

    label: str = Field(..., description="Predicted class name.")
    confidence: float = Field(..., description="Confidence percentage (0-100).")


class HealthResponse(BaseModel):
    """Backend health and compute device status."""

    status: str
    model_loaded: bool
    cuda_available: bool
    device: str
    device_name: str


class ModelInfoResponse(BaseModel):
    """Metadata for the loaded pretrained model."""

    architecture: str
    num_classes: int
    classes: list[str]
    input_size: list[int]


class PredictionResponse(BaseModel):
    """Inference result for an uploaded cashew leaf image."""

    filename: str
    predicted_class: str
    confidence: float
    top_3: list[ClassPrediction]
    all_predictions: list[ClassPrediction]
    device: str
    inference_time_ms: float
