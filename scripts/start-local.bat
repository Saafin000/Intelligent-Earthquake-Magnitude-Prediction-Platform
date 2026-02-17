@echo off
REM Start all services locally on Windows

echo ========================================
echo Starting Earthquake Prediction Platform
echo ========================================

REM Check if MongoDB is running
echo.
echo Checking MongoDB...
tasklist /FI "IMAGENAME eq mongod.exe" 2>NUL | find /I /N "mongod.exe">NUL
if "%ERRORLEVEL%"=="0" (
    echo MongoDB is running
) else (
    echo WARNING: MongoDB is not running!
    echo Please start MongoDB service first
    pause
    exit /b 1
)

REM Start Python ML Service
echo.
echo Starting Python ML Service...
start "Python ML Service" cmd /k "cd backend\python-ml-service && python main.py"
timeout /t 5 /nobreak >nul

REM Start Node API
echo.
echo Starting Node API...
start "Node API" cmd /k "cd backend\node-api && npm start"
timeout /t 5 /nobreak >nul

REM Start React Frontend
echo.
echo Starting React Frontend...
start "React Frontend" cmd /k "cd frontend && npm start"

echo.
echo ========================================
echo All services are starting...
echo ========================================
echo.
echo Python ML Service: http://localhost:8000
echo Node API: http://localhost:5000
echo React Frontend: http://localhost:3000
echo.
echo Press any key to stop all services...
pause >nul

REM Stop all services
taskkill /FI "WindowTitle eq Python ML Service*" /T /F
taskkill /FI "WindowTitle eq Node API*" /T /F
taskkill /FI "WindowTitle eq React Frontend*" /T /F

echo.
echo All services stopped.
pause
