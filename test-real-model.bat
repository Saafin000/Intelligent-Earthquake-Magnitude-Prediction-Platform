@echo off
echo ================================================
echo   Testing Your Real Model Integration
echo ================================================
echo.

echo Step 1: Checking if model files exist...
if exist "model\earthquake_rf_model.joblib" (
    echo ✅ Main model file found
) else (
    echo ❌ Main model file NOT found
    pause
    exit
)

if exist "model\model_info.joblib" (
    echo ✅ Model info file found
) else (
    echo ❌ Model info file NOT found
    pause
    exit
)

echo.
echo Step 2: Checking Python ML Service...
curl -s http://localhost:8000/health >nul 2>&1
if %errorlevel% equ 0 (
    echo ✅ Python ML Service is running
) else (
    echo ❌ Python ML Service is NOT running
    echo    Please start it first: cd backend\python-ml-service ^& python main.py
    pause
    exit
)

echo.
echo Step 3: Fetching model information...
curl -s http://localhost:8000/model-info

echo.
echo.
echo ================================================
echo   Test Complete!
echo ================================================
echo.
echo If you see your real metrics above (83.34%% accuracy),
echo your real model is successfully integrated!
echo.
pause
