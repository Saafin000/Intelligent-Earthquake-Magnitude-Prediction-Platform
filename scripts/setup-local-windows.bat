@echo off
echo ========================================
echo Local Setup for Windows (No Docker)
echo ========================================

echo.
echo Checking prerequisites...
echo.

REM Check Node.js
node --version >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo [X] Node.js is NOT installed
    echo     Download from: https://nodejs.org/
    set MISSING=1
) else (
    echo [OK] Node.js is installed
)

REM Check Python
python --version >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo [X] Python is NOT installed
    echo     Download from: https://www.python.org/
    set MISSING=1
) else (
    echo [OK] Python is installed
)

REM Check MongoDB
tasklist /FI "IMAGENAME eq mongod.exe" 2>NUL | find /I /N "mongod.exe">NUL
if %ERRORLEVEL% NEQ 0 (
    echo [X] MongoDB is NOT running
    echo     Download from: https://www.mongodb.com/try/download/community
    echo     Or start MongoDB service
    set MISSING=1
) else (
    echo [OK] MongoDB is running
)

if defined MISSING (
    echo.
    echo ========================================
    echo Please install missing prerequisites
    echo ========================================
    pause
    exit /b 1
)

echo.
echo ========================================
echo Installing Dependencies
echo ========================================

echo.
echo Installing Python dependencies...
cd backend\python-ml-service
if not exist venv (
    python -m venv venv
)
call venv\Scripts\activate
pip install -r requirements.txt
cd ..\..

echo.
echo Installing Node API dependencies...
cd backend\node-api
if not exist node_modules (
    npm install
)
cd ..\..

echo.
echo Installing Frontend dependencies...
cd frontend
if not exist node_modules (
    npm install
)
cd ..

echo.
echo ========================================
echo Creating Environment Files
echo ========================================

REM Python ML Service .env
if not exist backend\python-ml-service\.env (
    echo Creating Python ML Service .env...
    (
        echo PORT=8000
        echo MODEL_PATH=../../model/earthquake_rf_model.joblib
        echo MODEL_INFO_PATH=../../model/model_info.joblib
    ) > backend\python-ml-service\.env
)

REM Node API .env
if not exist backend\node-api\.env (
    echo Creating Node API .env...
    (
        echo PORT=5000
        echo MONGODB_URI=mongodb://localhost:27017/earthquake_db
        echo PYTHON_ML_SERVICE_URL=http://localhost:8000
    ) > backend\node-api\.env
)

REM Frontend .env
if not exist frontend\.env (
    echo Creating Frontend .env...
    (
        echo REACT_APP_API_URL=http://localhost:5000/api
        echo REACT_APP_ML_API_URL=http://localhost:8000
    ) > frontend\.env
)

echo.
echo ========================================
echo Setup Complete!
echo ========================================
echo.
echo To start the platform, run:
echo   scripts\start-local.bat
echo.
pause
