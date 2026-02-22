# 🌍 SeismicAI - Intelligent Earthquake Magnitude Prediction Platform

> **AI-Powered Real-Time Earthquake Analysis | 83.34% Accuracy**

A production-ready full-stack platform for predicting earthquake magnitudes using Machine Learning (Random Forest) with real-time predictions, interactive dashboard, and cloud database integration.

## 🎯 Features

- **ML Model Serving**: Random Forest classifier with 83% accuracy
- **Real-time Predictions**: REST API for earthquake magnitude prediction
- **USGS Integration**: Fetch real-time earthquake data from USGS API
- **Interactive Dashboard**: React-based UI with visualizations
- **Historical Tracking**: MongoDB storage for predictions and analytics
- **Model Monitoring**: Performance metrics and prediction confidence
- **Production Ready**: Complete local setup, error handling, logging

## 📊 Model Performance

- **Cross-Validation Accuracy**: 83.00%
- **Test Accuracy**: 83.34%
- **Macro Precision**: 80.83%
- **Macro Recall**: 77.52%
- **Macro F1-Score**: 78.86%
- **Jaccard Score**: 65.72%

## 🏗️ Architecture

```
earthquake-prediction-platform/
├── backend/
│   ├── python-ml-service/    # FastAPI - ML model serving
│   └── node-api/              # Express - Main API, DB operations
├── frontend/                  # React - Dashboard & UI
├── model/                     # Trained ML models
└── scripts/                   # Helper scripts
```

## 🔧 Tech Stack

**Backend:**
- Python 3.9+ (FastAPI, scikit-learn, joblib)
- Node.js 18+ (Express, Mongoose)
- MongoDB (Database)

**Frontend:**
- React 18
- Axios (API calls)
- Chart.js (Visualizations)

## 🚀 Quick Start

The fastest way to run this project on Windows:

### Prerequisites

Before running the project, ensure you have:
- **Node.js 18+** - [Download here](https://nodejs.org/)
- **Python 3.9+** - [Download here](https://www.python.org/)
- **MongoDB** (optional for history features) - [Download here](https://www.mongodb.com/try/download/community)

### Installation

**1. Install Python Dependencies**
```cmd
cd backend\python-ml-service
python -m venv venv
venv\Scripts\activate
python -m pip install -r requirements.txt
python -m pip install pandas
cd ..\..
```

Note: If you get a "module not found" error, use `python -m pip install` instead of just `pip install`.

**2. Install Node API Dependencies**
```cmd
cd backend\node-api
npm install
cd ..\..
```

**3. Install Frontend Dependencies**
```cmd
cd frontend
npm install
cd ..
```

**4. Create Environment Files**

Create `backend/python-ml-service/.env`:
```env
PORT=8000
MODEL_PATH=../../model/earthquake_rf_model.joblib
MODEL_INFO_PATH=../../model/model_info.joblib
```

Create `backend/node-api/.env`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/earthquake_db
PYTHON_ML_SERVICE_URL=http://localhost:8000
```

Create `frontend/.env`:
```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_ML_API_URL=http://localhost:8000
```

**5. Start MongoDB**
```bash
# Windows: Start MongoDB service from Services
# Mac: brew services start mongodb-community
# Linux: sudo systemctl start mongod
```

**6. Start All Services**

Open 3 separate terminal windows:

**Terminal 1 - Python ML Service:**
```cmd
cd backend\python-ml-service
venv\Scripts\activate
python main.py
```

**Terminal 2 - Node API:**
```cmd
cd backend\node-api
npm start
```

**Terminal 3 - React Frontend:**
```cmd
cd frontend
npm start
```

**7. Access the Platform**
- **Frontend**: http://localhost:3000
- **Python ML API**: http://localhost:8000
- **API Documentation**: http://localhost:8000/docs
- **Node API**: http://localhost:5000

## ⚡ Easy Start (Windows)

Use the provided batch script to start all services automatically:
```cmd
START_HERE_SIMPLE.bat
```

This opens 3 command windows and starts all services. Your browser will automatically open at http://localhost:3000 when ready.

## 📡 API Endpoints

### Python ML Service (Port 8000)

- `GET /health` - Health check
- `GET /model-info` - Model information and metrics
- `POST /predict` - Single earthquake prediction
- `POST /predict-batch` - Batch predictions

### Node API (Port 5000)

- `GET /api/health` - Health check
- `POST /api/predict` - Predict and save to database
- `GET /api/predictions` - Get prediction history
- `GET /api/stats` - Get statistics
- `GET /api/usgs/earthquakes` - Fetch USGS earthquake data

## 📦 Model Details

**Input Features (17):**
- source_latitude, source_longitude, source_depth_km
- source_distance_km, source_distance_deg, back_azimuth_deg
- receiver_latitude, receiver_longitude
- p_arrival_sample, s_arrival_sample, p_travel_sec
- source_year, source_month, source_day
- source_magnitude_type_ml, p_weight, s_weight

**Output Classes (4):**
- **Class 1**: Magnitude -0.07 to 1.50 (Minor)
- **Class 2**: Magnitude 1.51 to 2.50 (Light)
- **Class 3**: Magnitude 2.51 to 3.50 (Moderate)
- **Class 4**: Magnitude 3.51 to 3.61 (Strong)

## 🧪 Testing

```bash
# Test Python ML API
cd backend/python-ml-service
python test_api.py

# Test Node API
cd backend/node-api
node test_api.js

# Run all tests
scripts\test-all.bat
```

## 🎨 Key Features

### Interactive Dashboard
- Real-time statistics and analytics
- Prediction trends visualization
- Severity distribution charts
- Recent predictions feed

### Smart Prediction Interface
- **60+ Location Presets** - Earthquake-prone cities worldwide
- **Autocomplete Search** - Quick city selection
- **Auto-fill Coordinates** - Automatic parameter population
- **17 Seismic Features** - Comprehensive earthquake analysis
- **Instant Results** - Predictions in under 500ms

### Results Display
- **Visual Severity Indicators** - Color-coded badges
- **Animated Confidence Gauge** - Real-time confidence visualization
- **Probability Breakdown** - Detailed class probabilities
- **Clear Explanations** - User-friendly descriptions

### Prediction History
- Complete prediction log with timestamps
- Filter by severity level
- Search and sort capabilities
- MongoDB Atlas cloud storage

## 🎨 Frontend Features

- **Dashboard**: Real-time statistics and visualizations
- **Prediction Form**: Interactive form with all 17 input features
- **History**: View past predictions with filtering
- **Model Info**: Display model performance metrics
- **Responsive Design**: Works on desktop and mobile

## 🔐 Environment Variables

### Python ML Service
```env
PORT=8000
MODEL_PATH=../../model/earthquake_rf_model.joblib
MODEL_INFO_PATH=../../model/model_info.joblib
```

### Node API
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/earthquake_db
PYTHON_ML_SERVICE_URL=http://localhost:8000
```

### Frontend
```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_ML_API_URL=http://localhost:8000
```

## 🛠️ Troubleshooting

### Python Module Not Found (pandas, etc.)
```cmd
cd backend\python-ml-service
venv\Scripts\activate
python -m pip install -r requirements.txt
python -m pip install pandas
```

### Virtual Environment Issues
If you get errors about missing Python executable, recreate the venv:
```cmd
cd backend\python-ml-service
rmdir /s /q venv
python -m venv venv
venv\Scripts\activate
python -m pip install -r requirements.txt
python -m pip install pandas
```

### Port Already in Use
```cmd
netstat -ano | findstr :3000
netstat -ano | findstr :5000
netstat -ano | findstr :8000
```
Kill the process: `taskkill /PID <PID> /F`

### MongoDB Connection Failed
The platform works without MongoDB - predictions will still function. History and statistics require MongoDB Atlas connection. Check connection string in `backend/node-api/.env` if you need these features.

### Node Modules Error
```cmd
cd backend\node-api
npm install

cd ..\..\frontend
npm install
```

## 📝 Project Structure

```
earthquake-prediction-platform/
├── backend/
│   ├── python-ml-service/
│   │   ├── main.py              # FastAPI application
│   │   ├── requirements.txt     # Python dependencies
│   │   ├── test_api.py          # API tests
│   │   └── .env                 # Environment config
│   └── node-api/
│       ├── server.js            # Express application
│       ├── package.json         # Node dependencies
│       ├── test_api.js          # API tests
│       └── .env                 # Environment config
├── frontend/
│   ├── src/
│   │   ├── App.js               # Main React component
│   │   ├── components/          # React components
│   │   └── index.js             # Entry point
│   ├── package.json             # Frontend dependencies
│   └── .env                     # Environment config
├── model/
│   ├── earthquake_rf_model.joblib    # Trained model
│   ├── earthquake_rf_model.pkl       # Model backup
│   └── model_info.joblib             # Model metadata
├── scripts/
│   ├── start-local.bat          # Start all services (Windows)
│   ├── setup-local-windows.bat  # Setup script (Windows)
│   └── test-all.bat             # Run all tests (Windows)
└── README.md                    # This file
```

## 🎯 Demo Guide

### Quick 5-Minute Demo Flow

1. **Dashboard** (30 sec) - Show statistics and analytics
2. **Live Prediction** (2 min) - Select Tokyo, make prediction, explain results
3. **History** (30 sec) - Show saved predictions
4. **Model Info** (1 min) - Display accuracy and features
5. **Technical Overview** (1 min) - Explain architecture and stack

### Key Talking Points
- **83.34% accuracy** - Real ML model, not dummy data
- **< 1 second** - Prediction time vs 5-10 minutes traditional
- **17 features** - Comprehensive seismic analysis
- **60+ cities** - Global earthquake-prone locations
- **Production-ready** - Microservices, cloud database, scalable

## 🌟 What Makes This Special

### Technical Excellence
- Real RandomForest ML model trained on earthquake data
- Microservices architecture (Python FastAPI + Node.js + React)
- Cloud database integration (MongoDB Atlas)
- Production-ready with error handling and validation

### User Experience
- Intuitive interface accessible to non-technical users
- Clear visualizations and explanations
- Professional dark theme design
- Responsive and smooth animations

### Real-World Impact
- Faster emergency response (1 second vs 5-10 minutes)
- Helps seismologists, emergency services, and researchers
- Scalable for global deployment
- Can integrate with real-time seismometer networks

## 📄 License

This project is licensed under the MIT License - see [LICENSE](LICENSE) file.

## 🙏 Acknowledgments

- USGS for earthquake data API
- scikit-learn for ML framework
- FastAPI for Python web framework
- React for frontend framework
- Stanford Earthquake Dataset (STEAD) for training data

---

**Built for earthquake prediction and disaster preparedness** 🌍
