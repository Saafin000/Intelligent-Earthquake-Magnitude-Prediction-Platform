@echo off
echo ========================================
echo KILLING PROCESSES ON PORTS 8000, 5000, 3000
echo ========================================
echo.

echo [1/3] Killing process on port 8000 (Python ML Service)...
for /f "tokens=5" %%a in ('netstat -ano ^| findstr :8000') do (
    taskkill /PID %%a /F 2>nul
)
echo Done.
echo.

echo [2/3] Killing process on port 5000 (Node API)...
for /f "tokens=5" %%a in ('netstat -ano ^| findstr :5000') do (
    taskkill /PID %%a /F 2>nul
)
echo Done.
echo.

echo [3/3] Killing process on port 3000 (React Frontend)...
for /f "tokens=5" %%a in ('netstat -ano ^| findstr :3000') do (
    taskkill /PID %%a /F 2>nul
)
echo Done.
echo.

echo ========================================
echo ALL PORTS CLEARED!
echo ========================================
echo.
echo You can now start the services:
echo.
echo Terminal 1: cd backend\python-ml-service ^&^& python main.py
echo Terminal 2: cd backend\node-api ^&^& npm start
echo Terminal 3: cd frontend ^&^& npm start
echo.
pause
