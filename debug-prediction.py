import requests
import json

# Test data
test_data = {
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

print("Testing Python ML service...")
print("Data:", json.dumps(test_data, indent=2))

try:
    response = requests.post("http://localhost:8000/predict", json=test_data)
    print(f"\nStatus Code: {response.status_code}")
    
    if response.status_code == 200:
        print("✅ SUCCESS!")
        print("Response:", json.dumps(response.json(), indent=2))
    else:
        print("❌ ERROR!")
        print("Response:", response.text)
        
except Exception as e:
    print(f"❌ Exception: {e}")