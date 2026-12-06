"""Singleton model loading and inference service reusing the exact test_model.py setup."""

import gc
import io
import json
import time
from pathlib import Path
from typing import Any

import timm
import torch
from PIL import Image, ImageOps, UnidentifiedImageError
from safetensors.torch import load_file

DEFAULT_MODELS_DIR = Path(__file__).resolve().parent.parent / "models"


class CashewDiseaseClassifier:
    """Loads the local ConvNeXt-Small safetensors model once and runs inference."""

    def __init__(self, models_dir: Path = DEFAULT_MODELS_DIR) -> None:
        self.models_dir = models_dir
        self.device: torch.device = self._select_device()
        self.device_name: str = (
            torch.cuda.get_device_name(0)
            if self.device.type == "cuda"
            else "CPU"
        )
        self.architecture: str = ""
        self.num_classes: int = 0
        self.label_names: list[str] = []
        self.input_size: list[int] = [3, 224, 224]
        self.model: torch.nn.Module | None = None
        self.transform = None

    @staticmethod
    def _select_device() -> torch.device:
        """Select CUDA GPU if available, otherwise CPU."""
        return torch.device("cuda" if torch.cuda.is_available() else "cpu")

    def load(self) -> None:
        """Load config.json, instantiate ConvNeXt-Small, and load model.safetensors."""
        config_path = self.models_dir / "config.json"
        weights_path = self.models_dir / "model.safetensors"

        if not config_path.is_file():
            raise FileNotFoundError(f"Missing model config at '{config_path}'.")
        if not weights_path.is_file():
            raise FileNotFoundError(f"Missing model weights at '{weights_path}'.")

        with config_path.open("r", encoding="utf-8") as f:
            config: dict[str, Any] = json.load(f)

        self.architecture = str(config["architecture"])
        self.num_classes = int(config["num_classes"])
        self.label_names = list(config["label_names"])
        pretrained_cfg = config.get("pretrained_cfg", {})
        self.input_size = list(pretrained_cfg.get("input_size", [3, 224, 224]))

        if len(self.label_names) != self.num_classes:
            raise ValueError(
                f"Label count mismatch: {len(self.label_names)} != {self.num_classes}."
            )

        if self.device.type == "cpu":
            torch.set_num_threads(1)
            try:
                torch.set_num_interop_threads(1)
            except RuntimeError:
                pass

        model = timm.create_model(
            self.architecture,
            pretrained=False,
            num_classes=self.num_classes,
        )
        state_dict = load_file(str(weights_path), device="cpu")
        model.load_state_dict(state_dict, strict=True)
        del state_dict
        gc.collect()

        for param in model.parameters():
            param.requires_grad_(False)

        model.to(self.device)
        model.eval()

        data_config = timm.data.resolve_data_config(
            args={},
            pretrained_cfg=pretrained_cfg,
            model=model,
        )
        self.transform = timm.data.create_transform(**data_config, is_training=False)
        self.model = model

    @property
    def is_loaded(self) -> bool:
        """Return True when the model and transform are initialized."""
        return self.model is not None and self.transform is not None

    def predict_bytes(self, image_bytes: bytes) -> dict[str, Any]:
        """Run inference on raw image bytes and return ranked class predictions."""
        if not self.is_loaded:
            raise RuntimeError("Model is not loaded.")

        try:
            with Image.open(io.BytesIO(image_bytes)) as raw_img:
                image = ImageOps.exif_transpose(raw_img).convert("RGB")
        except (UnidentifiedImageError, OSError) as exc:
            raise ValueError(f"Invalid or unreadable image file: {exc}") from exc

        del image_bytes
        start_time = time.perf_counter()
        input_tensor = self.transform(image).unsqueeze(0)
        del image
        input_tensor = input_tensor.to(self.device)

        with torch.inference_mode():
            logits = self.model(input_tensor)
            probabilities = torch.softmax(logits, dim=-1)[0]

        if self.device.type == "cuda":
            torch.cuda.synchronize()
        elapsed_ms = (time.perf_counter() - start_time) * 1000.0

        sorted_indices = probabilities.argsort(descending=True).tolist()
        all_predictions = [
            {
                "label": self.label_names[idx],
                "confidence": round(float(probabilities[idx]) * 100.0, 2),
            }
            for idx in sorted_indices
        ]
        del input_tensor, logits, probabilities

        return {
            "predicted_class": all_predictions[0]["label"],
            "confidence": all_predictions[0]["confidence"],
            "top_3": all_predictions[:3],
            "all_predictions": all_predictions,
            "device": self.device_name,
            "inference_time_ms": round(elapsed_ms, 2),
        }
