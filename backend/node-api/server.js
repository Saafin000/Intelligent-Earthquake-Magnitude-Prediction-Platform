const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const axios = require('axios');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://mongo:27017/earthquake_db';
mongoose.connect(MONGODB_URI, {
  serverSelectionTimeoutMS: 10000,
  socketTimeoutMS: 45000,
})
  .then(() => console.log('✅ MongoDB connected'))
  .catch(err => console.error('❌ MongoDB connection error:', err.message));

// Prediction Schema
const predictionSchema = new mongoose.Schema({
  input: {
    source_latitude: Number,
    source_longitude: Number,
    source_depth_km: Number,
    source_distance_km: Number,
    source_distance_deg: Number,
    back_azimuth_deg: Number,
    receiver_latitude: Number,
    receiver_longitude: Number,
    p_arrival_sample: Number,
    s_arrival_sample: Number,
    p_travel_sec: Number,
    source_year: Number,
    source_month: Number,
    source_day: Number,
    source_magnitude_type_ml: Number,
    p_weight: Number,
    s_weight: Number
  },
  prediction: {
    predicted_class: Number,
    magnitude_range: String,
    label: String,
    description: String,
    confidence: Number,
    probabilities: Object
  },
  timestamp: { type: Date, default: Date.now },
  source: { type: String, default: 'manual' }
});

const Prediction = mongoose.model('Prediction', predictionSchema);

// Routes
app.get('/', (req, res) => {
  res.json({ 
    service: 'Earthquake Prediction Node API',
    status: 'running',
    version: '1.0.0'
  });
});

app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'healthy',
    mongodb: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
    timestamp: new Date().toISOString()
  });
});

// Predict and save
app.post('/api/predict', async (req, res) => {
  try {
    const ML_SERVICE_URL = process.env.PYTHON_ML_SERVICE_URL || 'http://python-ml-service:8000';
    
    // Call Python ML service
    const mlResponse = await axios.post(`${ML_SERVICE_URL}/predict`, req.body);
    
    // Try to save to database, but don't fail if MongoDB is down
    let saved_id = null;
    try {
      const prediction = new Prediction({
        input: req.body,
        prediction: mlResponse.data,
        source: req.body.source || 'manual'
      });
      
      const savedPrediction = await prediction.save();
      saved_id = savedPrediction._id;
    } catch (dbError) {
      console.warn('Database save failed, continuing without saving:', dbError.message);
    }
    
    res.json({
      success: true,
      data: mlResponse.data,
      saved_id: saved_id || 'not-saved'
    });
  } catch (error) {
    console.error('Prediction error:', error.message);
    res.status(500).json({ 
      success: false,
      error: error.response?.data || error.message 
    });
  }
});

// Get predictions history
app.get('/api/predictions', async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 50;
    const skip = parseInt(req.query.skip) || 0;
    
    const predictions = await Prediction.find()
      .sort({ timestamp: -1 })
      .limit(limit)
      .skip(skip);
    
    const total = await Prediction.countDocuments();
    
    res.json({
      success: true,
      data: predictions,
      total,
      limit,
      skip
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get prediction by ID
app.get('/api/predictions/:id', async (req, res) => {
  try {
    const prediction = await Prediction.findById(req.params.id);
    if (!prediction) {
      return res.status(404).json({ success: false, error: 'Prediction not found' });
    }
    res.json({ success: true, data: prediction });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get statistics
app.get('/api/stats', async (req, res) => {
  try {
    const total = await Prediction.countDocuments();
    
    const classCounts = await Prediction.aggregate([
      { $group: { _id: '$prediction.predicted_class', count: { $sum: 1 } } },
      { $sort: { _id: 1 } }
    ]);
    
    const avgConfidence = await Prediction.aggregate([
      { $group: { _id: null, avg: { $avg: '$prediction.confidence' } } }
    ]);
    
    res.json({
      success: true,
      data: {
        total_predictions: total,
        class_distribution: classCounts,
        average_confidence: avgConfidence[0]?.avg || 0
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Fetch USGS earthquake data
app.get('/api/usgs/earthquakes', async (req, res) => {
  try {
    const { starttime, endtime, minmagnitude = 2.5, limit = 100 } = req.query;
    
    const params = {
      format: 'geojson',
      starttime: starttime || new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      endtime: endtime || new Date().toISOString().split('T')[0],
      minmagnitude,
      limit
    };
    
    const response = await axios.get('https://earthquake.usgs.gov/fdsnws/event/1/query', { params });
    
    res.json({
      success: true,
      data: response.data,
      count: response.data.features?.length || 0
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      error: error.message,
      details: 'Failed to fetch USGS data'
    });
  }
});

// Get model info from ML service
app.get('/api/model-info', async (req, res) => {
  try {
    const ML_SERVICE_URL = process.env.PYTHON_ML_SERVICE_URL || 'http://python-ml-service:8000';
    const response = await axios.get(`${ML_SERVICE_URL}/model-info`);
    res.json({ success: true, data: response.data });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Node API running on port ${PORT}`);
});
