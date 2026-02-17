@echo off
echo ========================================
echo EARTHQUAKE PREDICTION PLATFORM STARTER
echo ========================================
echo.

echo This will open 3 command windows to start all services.
echo.
echo Press any key to continue...
pause >nul

echo.
echo [1/3] Starting Python ML Service (Port 8000)...
start "Python ML Service" cmd /k "cd backend\python-ml-service && python main.py"
timeout /t 3 >nul

echo [2/3] Starting Node API (Port 5000)...
start "Node API" cmd /k "cd backend\node-api && npm start"
timeout /t 3 >nul

echo [3/3] Starting React Frontend (Port 3000)...
start "React Frontend" cmd /k "cd frontend && npm start"

echo.
echo ========================================
echo ALL SERVICES STARTING!
echo ========================================
echo.
echo Wait for all 3 windows to show success messages:
echo - Python: "Model loaded successfully!"
echo - Node: "Node API running on port 5000"
echo - React: Browser opens automatically
echo.
echo Your platform will open at: http://localhost:3000
echo.
pause
