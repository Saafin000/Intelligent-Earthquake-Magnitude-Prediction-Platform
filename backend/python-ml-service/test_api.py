"""
Test script for Python ML Service API
Run this to verify the API is working correctly
"""

import requests
import json

BASE_URL = "http://localhost:8000"

def test_health():
    """Test health endpoint"""
    print("\n=== Testing Health Endpoint ===")
    response = requests.get(f"{BASE_URL}/health")
    print(f"Status Code: {response.status_code}")
    print(f"Response: {json.dumps(response.json(), indent=2)}")
    return response.status_code == 200

def test_model_info():
    """Test model info endpoint"""
    print("\n=== Testing Model Info Endpoint ===")
    response = requests.get(f"{BASE_URL}/model-info")
    print(f"Status Code: {response.status_code}")
    data = response.json()
    print(f"Model Type: {data.get('model_type')}")
    print(f"Number of Features: {data.get('num_features')}")
    print(f"Number of Classes: {len(data.get('classes', {}))}")
    print(f"Test Accuracy: {data.get('metrics', {}).get('test_accuracy', 0) * 100:.2f}%")
    return response.status_code == 200

def test_prediction():
    """Test prediction endpoint"""
    print("\n=== Testing Prediction Endpoint ===")
    
    # Sample earthquake data
    data = {
        "source_latitude": 34.05,
        "source_longitude": -118.25,
        "source_depth_km": 10.0,
        "source_distance_km": 150.0,
        "source_distance_deg": 1.35,
        "back_azimuth_deg": 45.0,
        "receiver_latitude": 35.0,
        "receiver_longitude": -117.0,
        "p_arrival_sample": 1000,
        "s_arrival_sample": 1500,
        "p_travel_sec": 5.2,
        "source_year": 2024,
        "source_month": 3,
        "source_day": 15,
        "source_magnitude_type_ml": 1,
        "p_weight": 0.8,
        "s_weight": 0.7
    }
    
    response = requests.post(f"{BASE_URL}/predict", json=data)
    print(f"Status Code: {response.status_code}")
    
    if response.status_code == 200:
        result = response.json()
        print(f"\nPrediction Result:")
        print(f"  Class: {result['predicted_class']}")
        print(f"  Label: {result['label']}")
        print(f"  Magnitude Range: {result['magnitude_range']}")
        print(f"  Confidence: {result['confidence'] * 100:.2f}%")
        print(f"  Description: {result['description']}")
        print(f"\nClass Probabilities:")
        for cls, prob in result['probabilities'].items():
            print(f"  Class {cls}: {prob * 100:.2f}%")
    else:
        print(f"Error: {response.text}")
    
    return response.status_code == 200

def test_batch_prediction():
    """Test batch prediction endpoint"""
    print("\n=== Testing Batch Prediction Endpoint ===")
    
    data = [
        {
            "source_latitude": 34.05,
            "source_longitude": -118.25,
            "source_depth_km": 10.0,
            "source_distance_km": 150.0,
            "source_distance_deg": 1.35,
            "back_azimuth_deg": 45.0,
            "receiver_latitude": 35.0,
            "receiver_longitude": -117.0,
            "p_arrival_sample": 1000,
            "s_arrival_sample": 1500,
            "p_travel_sec": 5.2,
            "source_year": 2024,
            "source_month": 3,
            "source_day": 15,
            "source_magnitude_type_ml": 1,
            "p_weight": 0.8,
            "s_weight": 0.7
        },
        {
            "source_latitude": 35.10,
            "source_longitude": -119.30,
            "source_depth_km": 15.5,
            "source_distance_km": 200.0,
            "source_distance_deg": 1.80,
            "back_azimuth_deg": 60.0,
            "receiver_latitude": 36.0,
            "receiver_longitude": -118.0,
            "p_arrival_sample": 1200,
            "s_arrival_sample": 1800,
            "p_travel_sec": 6.5,
            "source_year": 2024,
            "source_month": 3,
            "source_day": 16,
            "source_magnitude_type_ml": 1,
            "p_weight": 0.75,
            "s_weight": 0.65
        }
    ]
    
    response = requests.post(f"{BASE_URL}/predict-batch", json=data)
    print(f"Status Code: {response.status_code}")
    
    if response.status_code == 200:
        result = response.json()
        print(f"Processed {result['count']} predictions")
        for i, pred in enumerate(result['predictions'], 1):
            if 'error' not in pred:
                print(f"\nPrediction {i}:")
                print(f"  Class: {pred['predicted_class']} ({pred['label']})")
                print(f"  Confidence: {pred['confidence'] * 100:.2f}%")
    else:
        print(f"Error: {response.text}")
    
    return response.status_code == 200

def run_all_tests():
    """Run all tests"""
    print("=" * 60)
    print("EARTHQUAKE PREDICTION API - TEST SUITE")
    print("=" * 60)
    
    results = {
        "Health Check": test_health(),
        "Model Info": test_model_info(),
        "Single Prediction": test_prediction(),
        "Batch Prediction": test_batch_prediction()
    }
    
    print("\n" + "=" * 60)
    print("TEST RESULTS SUMMARY")
    print("=" * 60)
    
    for test_name, passed in results.items():
        status = "✅ PASSED" if passed else "❌ FAILED"
        print(f"{test_name}: {status}")
    
    all_passed = all(results.values())
    print("\n" + "=" * 60)
    if all_passed:
        print("🎉 ALL TESTS PASSED!")
    else:
        print("⚠️  SOME TESTS FAILED")
    print("=" * 60)

if __name__ == "__main__":
    try:
        run_all_tests()
    except requests.exceptions.ConnectionError:
        print("\n❌ ERROR: Cannot connect to API")
        print("Make sure the Python ML service is running on http://localhost:8000")
        print("Run: python main.py")
    except Exception as e:
        print(f"\n❌ ERROR: {str(e)}")
