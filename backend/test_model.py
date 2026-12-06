"""Local inference test script for the pretrained cashew leaf disease model."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any

import timm
import torch
from PIL import Image, UnidentifiedImageError
from safetensors.torch import load_file

DEFAULT_MODELS_DIR = Path(__file__).resolve().parent / "models"


def get_device() -> torch.device:
    """Return CUDA device if available, otherwise CPU."""
    if torch.cuda.is_available():
        device = torch.device("cuda")
        gpu_name = torch.cuda.get_device_name(0)
        print(f"Using GPU: {gpu_name}")
    else:
        device = torch.device("cpu")
        print("CUDA not available. Using CPU.")
    return device


def load_model_config(config_path: Path) -> dict[str, Any]:
    """Load and validate the local model config.json file."""
    if not config_path.is_file():
        raise FileNotFoundError(
            f"Missing config file at '{config_path}'. "
            "Please paste 'config.json' into backend/models/."
        )
    try:
        with config_path.open("r", encoding="utf-8") as f:
            config = json.load(f)
    except json.JSONDecodeError as exc:
        raise ValueError(f"Invalid JSON in '{config_path}': {exc}") from exc

    required_keys = ("architecture", "num_classes", "label_names")
    missing_keys = [key for key in required_keys if key not in config]
    if missing_keys:
        raise KeyError(
            f"Missing required keys in '{config_path}': {', '.join(missing_keys)}"
        )
    return config


def load_model(
    models_dir: Path, device: torch.device
) -> tuple[torch.nn.Module, dict[str, Any], list[str]]:
    """Instantiate the timm architecture and load local safetensors weights."""
    config_path = models_dir / "config.json"
    weights_path = models_dir / "model.safetensors"

    if not weights_path.is_file():
        raise FileNotFoundError(
            f"Missing model weights at '{weights_path}'. "
            "Please paste 'model.safetensors' into backend/models/."
        )

    config = load_model_config(config_path)
    architecture = config["architecture"]
    num_classes = int(config["num_classes"])
    label_names = list(config["label_names"])
    pretrained_cfg = config.get("pretrained_cfg", {})

    if len(label_names) != num_classes:
        raise ValueError(
            f"Label count mismatch: len(label_names)={len(label_names)} "
            f"!= num_classes={num_classes}."
        )

    try:
        model = timm.create_model(
            architecture,
            pretrained=False,
            num_classes=num_classes,
        )
        state_dict = load_file(str(weights_path), device="cpu")
        model.load_state_dict(state_dict, strict=True)
        model.to(device)
        model.eval()
    except Exception as exc:
        raise RuntimeError(
            f"Failed to load local model '{architecture}' from '{weights_path}': {exc}"
        ) from exc

    return model, pretrained_cfg, label_names


def build_transform(model: torch.nn.Module, pretrained_cfg: dict[str, Any]):
    """Build the exact evaluation preprocessing transform from config.json."""
    data_config = timm.data.resolve_data_config(
        args={},
        pretrained_cfg=pretrained_cfg,
        model=model,
    )
    return timm.data.create_transform(**data_config, is_training=False)


def predict_image(
    image_path: Path,
    model: torch.nn.Module,
    transform,
    label_names: list[str],
    device: torch.device,
    top_k: int = 3,
) -> list[tuple[str, float]]:
    """Run inference on a single cashew leaf image and return top-k predictions."""
    if not image_path.is_file():
        raise FileNotFoundError(f"Image file not found: '{image_path}'")

    try:
        with Image.open(image_path) as img:
            image = img.convert("RGB")
    except (UnidentifiedImageError, OSError) as exc:
        raise ValueError(
            f"Invalid or unreadable image file '{image_path}': {exc}"
        ) from exc

    input_tensor = transform(image).unsqueeze(0).to(device)

    with torch.no_grad():
        logits = model(input_tensor)
        probabilities = torch.softmax(logits, dim=-1)[0]

    top_indices = probabilities.argsort(descending=True)[:top_k].tolist()
    return [(label_names[idx], float(probabilities[idx]) * 100.0) for idx in top_indices]


def parse_args() -> argparse.Namespace:
    """Parse command-line arguments."""
    parser = argparse.ArgumentParser(
        description="Test local cashew leaf disease classification inference."
    )
    parser.add_argument(
        "--image",
        type=Path,
        default=None,
        help="Path to the cashew leaf image file. Omit to only verify model loading.",
    )
    parser.add_argument(
        "--models-dir",
        type=Path,
        default=DEFAULT_MODELS_DIR,
        help="Directory containing model.safetensors and config.json.",
    )
    return parser.parse_args()


def main() -> None:
    """Load the local model, optionally run inference on an image, and print top 3 results."""
    args = parse_args()
    try:
        device = get_device()
        model, pretrained_cfg, label_names = load_model(args.models_dir, device)
        transform = build_transform(model, pretrained_cfg)
        print(
            f"Model loaded successfully ({len(label_names)} classes: "
            f"{', '.join(label_names)})."
        )

        if args.image is None:
            print("No --image provided. Model load verification complete.")
            return

        predictions = predict_image(
            image_path=args.image,
            model=model,
            transform=transform,
            label_names=label_names,
            device=device,
            top_k=3,
        )
    except (FileNotFoundError, ValueError, KeyError, RuntimeError) as exc:
        print(f"Error: {exc}", file=sys.stderr)
        sys.exit(1)

    print(f"\nImage: {args.image}")
    print("\nTop 3 Predictions:")
    for rank, (label, confidence) in enumerate(predictions, start=1):
        print(f"  {rank}. {label}: {confidence:.2f}%")


if __name__ == "__main__":
    main()
