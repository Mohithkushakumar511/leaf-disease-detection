export interface ClassPrediction {
  label: string;
  confidence: number;
}

export interface HealthResponse {
  status: string;
  model_loaded: boolean;
  cuda_available: boolean;
  device: string;
  device_name: string;
}

export interface ModelInfoResponse {
  architecture: string;
  num_classes: number;
  classes: string[];
  input_size: number[];
}

export interface PredictionResponse {
  filename: string;
  predicted_class: string;
  confidence: number;
  top_3: ClassPrediction[];
  all_predictions: ClassPrediction[];
  device: string;
  inference_time_ms: number;
}

export interface HistoryItem {
  id: string;
  timestamp: string;
  thumbnail: string;
  result: PredictionResponse;
}
