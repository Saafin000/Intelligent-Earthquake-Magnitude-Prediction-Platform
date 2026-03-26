from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
import joblib
import numpy as np
import pandas as pd
from typing import List, Dict, Any
import os
from datetime import datetime

app = FastAPI(
    title="Earthquake Magnitude Prediction API",
    description="ML service for predicting earthquake source magnitudes",
    version="1.0.0"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load model and metadata
MODEL_PATH = os.getenv("MODEL_PATH", "../../model/earthquake_rf_model.joblib")
MODEL_INFO_PATH = os.getenv("MODEL_INFO_PATH", "../../model/model_info.joblib")

def download_model_if_needed():
    """Download model from Hugging Face if not present locally."""
    import requests

    hf_model_url = os.getenv("HF_MODEL_URL")
    hf_model_info_url = os.getenv("HF_MODEL_INFO_URL")

    if not hf_model_url:
        return  # No HF URL set, use local path

    os.makedirs("model", exist_ok=True)
    local_model = "model/earthquake_rf_model.joblib"
    local_info = "model/model_info.joblib"

    if not os.path.exists(local_model):
        print("⬇️ Downloading model from Hugging Face...")
        r = requests.get(hf_model_url, stream=True)
        with open(local_model, "wb") as f:
            for chunk in r.iter_content(chunk_size=8192):
                f.write(chunk)
        print("✅ Model downloaded!")

    if not os.path.exists(local_info) and hf_model_info_url:
        print("⬇️ Downloading model info from Hugging Face...")
        r = requests.get(hf_model_info_url, stream=True)
        with open(local_info, "wb") as f:
            for chunk in r.iter_content(chunk_size=8192):
                f.write(chunk)
        print("✅ Model info downloaded!")

    return local_model, local_info

# Try to download from HF if URLs are set
result = download_model_if_needed()
if result:
    MODEL_PATH, MODEL_INFO_PATH = result

try:
    model = joblib.load(MODEL_PATH)
    model_info = joblib.load(MODEL_INFO_PATH)
    print("✅ Model loaded successfully!")
except Exception as e:
    print(f"❌ Error loading model: {e}")
    model = None
    model_info = None

# Request model
class EarthquakeInput(BaseModel):
    source_latitude: float = Field(..., description="Source latitude")
    source_longitude: float = Field(..., description="Source longitude")
    source_depth_km: float = Field(..., description="Source depth in km")
    source_distance_km: float = Field(..., description="Source distance in km")
    source_distance_deg: float = Field(..., description="Source distance in degrees")
    back_azimuth_deg: float = Field(..., description="Back azimuth in degrees")
    receiver_latitude: float = Field(..., description="Receiver latitude")
    receiver_longitude: float = Field(..., description="Receiver longitude")
    p_arrival_sample: float = Field(..., description="P-wave arrival sample")
    s_arrival_sample: float = Field(..., description="S-wave arrival sample")
    p_travel_sec: float = Field(..., description="P-wave travel time in seconds")
    source_year: int = Field(..., description="Source year")
    source_month: int = Field(..., ge=1, le=12, description="Source month")
    source_day: int = Field(..., ge=1, le=31, description="Source day")
    source_magnitude_type_ml: int = Field(..., description="Magnitude type ML")
    p_weight: float = Field(..., description="P-wave weight")
    s_weight: float = Field(..., description="S-wave weight")

class PredictionResponse(BaseModel):
    predicted_class: int
    magnitude_range: str
    label: str
    description: str
    confidence: float
    probabilities: Dict[int, float]
    timestamp: str

@app.get("/")
def root():
    return {
        "service": "Earthquake Magnitude Prediction API",
        "status": "running",
        "model_loaded": model is not None
    }

@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "model_loaded": model is not None,
        "timestamp": datetime.now().isoformat()
    }

@app.get("/model-info")
def get_model_info():
    if model_info is None:
        raise HTTPException(status_code=500, detail="Model info not loaded")
    
    return {
        "model_type": model_info.get("model_type"),
        "features": model_info.get("features"),
        "num_features": model_info.get("num_features"),
        "classes": model_info.get("classes"),
        "metrics": model_info.get("metrics"),
        "saved_date": model_info.get("saved_date")
    }

@app.post("/predict", response_model=PredictionResponse)
def predict(data: EarthquakeInput):
    if model is None:
        raise HTTPException(status_code=500, detail="Model not loaded")
    
    try:
        # Prepare input features as DataFrame with feature names
        feature_names = model_info.get("features", [])
        features_dict = {
            "source_latitude": data.source_latitude,
            "source_longitude": data.source_longitude,
            "source_depth_km": data.source_depth_km,
            "source_distance_km": data.source_distance_km,
            "source_distance_deg": data.source_distance_deg,
            "back_azimuth_deg": data.back_azimuth_deg,
            "receiver_latitude": data.receiver_latitude,
            "receiver_longitude": data.receiver_longitude,
            "p_arrival_sample": data.p_arrival_sample,
            "s_arrival_sample": data.s_arrival_sample,
            "p_travel_sec": data.p_travel_sec,
            "source_year": data.source_year,
            "source_month": data.source_month,
            "source_day": data.source_day,
            "source_magnitude_type_ml": data.source_magnitude_type_ml,
            "p_weight": data.p_weight,
            "s_weight": data.s_weight
        }
        
        # Create DataFrame
        input_df = pd.DataFrame([features_dict])
        
        # Make prediction
        prediction = model.predict(input_df)[0]
        probabilities = model.predict_proba(input_df)[0]
        
        # Get class info - convert prediction to string for lookup
        pred_str = str(int(prediction))
        classes_dict = model_info.get("classes", {})
        
        # Try to get class info, fallback to first available class
        if pred_str in classes_dict:
            class_info = classes_dict[pred_str]
        else:
            # Fallback to first available class
            first_key = list(classes_dict.keys())[0] if classes_dict else "1"
            class_info = classes_dict.get(first_key, {
                "range": "Unknown",
                "label": f"Class {pred_str}",
                "description": "Prediction result"
            })
        
        # Create probability dict - ensure classes are integers
        prob_dict = {}
        for cls, prob in zip(model.classes_, probabilities):
            prob_dict[int(cls)] = float(prob)
        
        return PredictionResponse(
            predicted_class=int(prediction),
            magnitude_range=class_info["range"],
            label=class_info["label"],
            description=class_info["description"],
            confidence=float(max(probabilities)),
            probabilities=prob_dict,
            timestamp=datetime.now().isoformat()
        )
    
    except Exception as e:
        import traceback
        error_detail = f"Prediction error: {str(e)}\n{traceback.format_exc()}"
        print(f"ERROR: {error_detail}")
        raise HTTPException(status_code=500, detail=error_detail)

@app.post("/predict-batch")
def predict_batch(data: List[EarthquakeInput]):
    if model is None:
        raise HTTPException(status_code=500, detail="Model not loaded")
    
    results = []
    for item in data:
        try:
            result = predict(item)
            results.append(result.dict())
        except Exception as e:
            results.append({"error": str(e)})
    
    return {"predictions": results, "count": len(results)}

if __name__ == "__main__":
    import uvicorn
    port = int(os.getenv("PORT", 8000))
    uvicorn.run(app, host="0.0.0.0", port=port)
