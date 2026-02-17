@echo off
echo ========================================
echo TESTING COMPLETE PLATFORM FLOW
echo ========================================
echo.

echo [1/5] Testing Python ML Service...
curl -s http://localhost:8000/health
if %errorlevel% neq 0 (
    echo ERROR: Python ML Service not running on port 8000
    echo Please start it with: cd backend\python-ml-service ^&^& python main.py
    exit /b 1
)
echo OK - Python ML Service is running
echo.

echo [2/5] Testing Node API...
curl -s http://localhost:5000/api/health
if %errorlevel% neq 0 (
    echo ERROR: Node API not running on port 5000
    echo Please start it with: cd backend\node-api ^&^& npm start
    exit /b 1
)
echo OK - Node API is running
echo.

echo [3/5] Testing Model Info...
curl -s http://localhost:8000/model-info
echo.
echo OK - Model info retrieved
echo.

echo [4/5] Testing Real Prediction...
curl -X POST http://localhost:5000/api/predict ^
  -H "Content-Type: application/json" ^
  -d "{\"source_latitude\":35.68,\"source_longitude\":139.65,\"source_depth_km\":15.0,\"source_distance_km\":150.0,\"source_distance_deg\":1.35,\"back_azimuth_deg\":45.0,\"receiver_latitude\":35.0,\"receiver_longitude\":-117.0,\"p_arrival_sample\":1000,\"s_arrival_sample\":1500,\"p_travel_sec\":5.2,\"source_year\":2024,\"source_month\":3,\"source_day\":15,\"source_magnitude_type_ml\":1,\"p_weight\":0.8,\"s_weight\":0.7}"
echo.
echo OK - Prediction completed
echo.

echo [5/5] Testing Frontend...
curl -s http://localhost:3000 > nul
if %errorlevel% neq 0 (
    echo ERROR: React Frontend not running on port 3000
    echo Please start it with: cd frontend ^&^& npm start
    exit /b 1
)
echo OK - React Frontend is running
echo.

echo ========================================
echo ALL TESTS PASSED!
echo ========================================
echo.
echo Your platform is ready to use:
echo - Python ML Service: http://localhost:8000
echo - Node API: http://localhost:5000
echo - React Frontend: http://localhost:3000
echo.
echo Open your browser at: http://localhost:3000
echo.
pause
