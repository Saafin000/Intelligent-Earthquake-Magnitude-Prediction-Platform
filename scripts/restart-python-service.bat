@echo off
echo ================================================
echo   Restarting Python ML Service with Real Model
echo ================================================
echo.

echo Stopping any existing Python ML service...
taskkill /F /IM python.exe /FI "WINDOWTITLE eq *main.py*" 2>nul

echo.
echo Starting Python ML Service...
cd backend\python-ml-service
start cmd /k "python main.py"

echo.
echo ================================================
echo   Python ML Service Started!
echo ================================================
echo.
echo The service is loading your REAL model with:
echo - Test Accuracy: 83.34%%
echo - CV Accuracy: 83.30%% ± 0.04%%
echo - 17 Features
echo - 4 Classes
echo.
echo Check the new window for model loading status.
echo.
pause
