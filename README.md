# 🌍 SeismicAI - Intelligent Earthquake Magnitude Prediction Platform

> **AI-Powered Real-Time Earthquake Analysis | 83.34% Accuracy | IBM ICE DAY Hackathon**

A production-ready platform for predicting earthquake source magnitudes using Machine Learning (Random Forest) with real-time data integration.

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

**New to this?** Start with **[SIMPLE_GUIDE.md](SIMPLE_GUIDE.md)** - Choose between automatic scripts or manual setup!

### Prerequisites
- **Node.js 18+**: https://nodejs.org/
- **Python 3.9+**: https://www.python.org/
- **MongoDB**: https://www.mongodb.com/try/download/community

### Installation

**1. Install Python Dependencies**
```bash
cd backend/python-ml-service
python -m venv venv

# Windows
venv\Scripts\activate

# Mac/Linux
source venv/bin/activate

pip install -r requirements.txt
cd ../..
```

**2. Install Node API Dependencies**
```bash
cd backend/node-api
npm install
cd ../..
```

**3. Install Frontend Dependencies**
```bash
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
```bash
cd backend/python-ml-service
# Activate venv first (see step 1)
python main.py
```

**Terminal 2 - Node API:**
```bash
cd backend/node-api
npm start
```

**Terminal 3 - React Frontend:**
```bash
cd frontend
npm start
```

**7. Access the Platform**
- **Frontend**: http://localhost:3000
- **Python ML API**: http://localhost:8000
- **API Documentation**: http://localhost:8000/docs
- **Node API**: http://localhost:5000

## ⚡ Easy Start (Windows)

Use the provided batch script:
```bash
scripts\start-local.bat
```

This automatically starts all 3 services in separate windows!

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

## 📚 Documentation

- **[QUICKSTART.md](QUICKSTART.md)** - Get started in 5 minutes
- **[NO_DOCKER_SETUP.md](NO_DOCKER_SETUP.md)** - Complete setup guide
- **[API_DOCUMENTATION.md](API_DOCUMENTATION.md)** - Full API reference
- **[DEPLOYMENT.md](DEPLOYMENT.md)** - Production deployment guide
- **[CONTRIBUTING.md](CONTRIBUTING.md)** - Contribution guidelines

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

### MongoDB Connection Failed
- Ensure MongoDB service is running
- Check connection string in `.env`
- Verify MongoDB is installed

### Port Already in Use
```bash
# Windows
netstat -ano | findstr :3000

# Mac/Linux
lsof -i :3000
```

### Python Module Not Found
```bash
cd backend/python-ml-service
pip install -r requirements.txt
```

### Node Modules Error
```bash
cd backend/node-api
npm install

cd ../../frontend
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

## 🤝 Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

## 📄 License

This project is licensed under the MIT License - see [LICENSE](LICENSE) file.

## 🙏 Acknowledgments

- USGS for earthquake data API
- scikit-learn for ML framework
- FastAPI for Python web framework
- React for frontend framework

## 📧 Support

For issues or questions:
- Check [NO_DOCKER_SETUP.md](NO_DOCKER_SETUP.md) for setup help
- Review [API_DOCUMENTATION.md](API_DOCUMENTATION.md) for API details
- Open an issue on GitHub

## 🎯 Next Steps

1. ✅ Complete setup following [NO_DOCKER_SETUP.md](NO_DOCKER_SETUP.md)
2. 🔮 Make your first prediction
3. 📊 Explore the dashboard
4. 📈 View prediction history
5. 🚀 Deploy to production

---

**Built with ❤️ for earthquake prediction and disaster preparedness**
