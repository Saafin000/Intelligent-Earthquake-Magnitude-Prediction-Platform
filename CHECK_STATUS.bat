@echo off
echo.
echo ========================================
echo   SeismicAI Platform Status Check
echo ========================================
echo.

echo Checking services...
echo.

echo [1/3] Python ML Service (Port 8000)
curl -s http://localhost:8000/health >nul 2>&1
if %errorlevel% equ 0 (
    echo    Status: RUNNING
    curl -s http://localhost:8000/health
) else (
    echo    Status: NOT RUNNING
    echo    Fix: cd backend\python-ml-service ^& python main.py
)
echo.

echo [2/3] Node.js API (Port 5000)
curl -s http://localhost:5000/api/health >nul 2>&1
if %errorlevel% equ 0 (
    echo    Status: RUNNING
    curl -s http://localhost:5000/api/health
) else (
    echo    Status: NOT RUNNING
    echo    Fix: cd backend\node-api ^& npm start
)
echo.

echo [3/3] React Frontend (Port 3000)
curl -s http://localhost:3000 >nul 2>&1
if %errorlevel% equ 0 (
    echo    Status: RUNNING
    echo    URL: http://localhost:3000
) else (
    echo    Status: NOT RUNNING
    echo    Fix: cd frontend ^& npm start
)
echo.

echo ========================================
echo   Quick Actions
echo ========================================
echo.
echo   Open Platform: start http://localhost:3000
echo   Restart All:   kill-ports.bat
echo   View Guide:    type READY_FOR_DEMO.md
echo.
echo ========================================
echo.

pause
