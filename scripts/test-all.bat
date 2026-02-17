@echo off
REM Test all APIs

echo ========================================
echo Testing Earthquake Prediction Platform
echo ========================================

echo.
echo Testing Python ML Service...
echo ========================================
cd backend\python-ml-service
python test_api.py
cd ..\..

echo.
echo.
echo Testing Node API...
echo ========================================
cd backend\node-api
node test_api.js
cd ..\..

echo.
echo ========================================
echo All tests completed!
echo ========================================
pause
