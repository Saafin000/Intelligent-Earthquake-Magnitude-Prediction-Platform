import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ConfidenceGauge from './ConfidenceGauge';
import LocationAutocomplete from './LocationAutocomplete';
import './PredictionForm.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

function PredictionForm() {
  const [formData, setFormData] = useState({
    source_latitude: 34.05,
    source_longitude: -118.25,
    source_depth_km: 10.0,
    source_distance_km: 150.0,
    source_distance_deg: 1.35,
    back_azimuth_deg: 45.0,
    receiver_latitude: 35.0,
    receiver_longitude: -117.0,
    p_arrival_sample: 1000,
    s_arrival_sample: 1500,
    p_travel_sec: 5.2,
    source_year: 2024,
    source_month: 3,
    source_day: 15,
    source_magnitude_type_ml: 1,
    p_weight: 0.8,
    s_weight: 0.7
  });

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleLocationSelect = (location) => {
    setFormData(prev => ({
      ...prev,
      source_latitude: location.lat,
      source_longitude: location.lng,
      source_depth_km: location.depth || prev.source_depth_km,
    }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: parseFloat(value) || value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      console.log('Sending prediction request with data:', formData);
      const response = await axios.post(`${API_URL}/predict`, formData);
      console.log('Prediction response:', response.data);
      
      if (response.data && response.data.data) {
        setResult(response.data.data);
      } else {
        setError('Invalid response format from server');
      }
    } catch (err) {
      console.error('Prediction error:', err);
      console.error('Error response:', err.response);
      
      // Convert error to string safely
      let errorMessage = 'Prediction failed. Please check if the backend services are running.';
      
      if (err.response) {
        // Server responded with error
        if (err.response.data) {
          if (typeof err.response.data === 'string') {
            errorMessage = err.response.data;
          } else if (err.response.data.detail) {
            errorMessage = typeof err.response.data.detail === 'string' 
              ? err.response.data.detail 
              : JSON.stringify(err.response.data.detail);
          } else if (err.response.data.error) {
            errorMessage = typeof err.response.data.error === 'string'
              ? err.response.data.error
              : JSON.stringify(err.response.data.error);
          } else if (err.response.data.message) {
            errorMessage = err.response.data.message;
          } else {
            errorMessage = `Server error: ${err.response.status}`;
          }
        }
      } else if (err.request) {
        // Request made but no response
        errorMessage = 'Cannot connect to server. Please ensure backend services are running.';
      } else if (err.message) {
        // Error in request setup
        errorMessage = err.message;
      }
      
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setFormData({
      source_latitude: 34.05,
      source_longitude: -118.25,
      source_depth_km: 10.0,
      source_distance_km: 150.0,
      source_distance_deg: 1.35,
      back_azimuth_deg: 45.0,
      receiver_latitude: 35.0,
      receiver_longitude: -117.0,
      p_arrival_sample: 1000,
      s_arrival_sample: 1500,
      p_travel_sec: 5.2,
      source_year: 2024,
      source_month: 3,
      source_day: 15,
      source_magnitude_type_ml: 1,
      p_weight: 0.8,
      s_weight: 0.7
    });
    setResult(null);
    setError(null);
  };

  return (
    <div className="prediction-form-container">
      {/* Location Autocomplete */}
      <LocationAutocomplete onLocationSelect={handleLocationSelect} />

      <div className="card">
        <h2>🌍 Predict Earthquake Magnitude</h2>
        <p className="form-description">Use AI to predict earthquake magnitude based on seismic data</p>
        
        <div className="info-box">
          <p>💡 <strong>Quick Start:</strong> Select a city above or use the default values and click "Predict"</p>
        </div>

        <form onSubmit={handleSubmit} className="prediction-form">
          <div className="form-section">
            <h3>📍 Earthquake Location</h3>
            <p className="section-help">Where did the earthquake occur?</p>
            <div className="form-row">
              <div className="form-group">
                <label>Latitude <span className="help-text">(North/South position)</span></label>
                <input type="number" step="0.01" name="source_latitude" value={formData.source_latitude} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label>Longitude <span className="help-text">(East/West position)</span></label>
                <input type="number" step="0.01" name="source_longitude" value={formData.source_longitude} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label>Depth <span className="help-text">(How deep underground in km)</span></label>
                <input type="number" step="0.1" name="source_depth_km" value={formData.source_depth_km} onChange={handleChange} required />
              </div>
            </div>
          </div>

          <div className="form-section">
            <h3>📏 Distance Measurements</h3>
            <p className="section-help">Distance from earthquake to seismic station</p>
            <div className="form-row">
              <div className="form-group">
                <label>Distance (km) <span className="help-text">(Straight line distance)</span></label>
                <input type="number" step="0.1" name="source_distance_km" value={formData.source_distance_km} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label>Distance (degrees) <span className="help-text">(Angular distance)</span></label>
                <input type="number" step="0.01" name="source_distance_deg" value={formData.source_distance_deg} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label>Back Azimuth <span className="help-text">(Direction in degrees)</span></label>
                <input type="number" step="0.1" name="back_azimuth_deg" value={formData.back_azimuth_deg} onChange={handleChange} required />
              </div>
            </div>
          </div>

          <div className="form-section">
            <h3>📡 Seismic Station Location</h3>
            <p className="section-help">Where is the monitoring station?</p>
            <div className="form-row">
              <div className="form-group">
                <label>Station Latitude</label>
                <input type="number" step="0.01" name="receiver_latitude" value={formData.receiver_latitude} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label>Station Longitude</label>
                <input type="number" step="0.01" name="receiver_longitude" value={formData.receiver_longitude} onChange={handleChange} required />
              </div>
            </div>
          </div>

          <div className="form-section">
            <h3>🌊 Seismic Wave Data</h3>
            <p className="section-help">P-waves (fast) and S-waves (slow) travel through Earth</p>
            <div className="form-row">
              <div className="form-group">
                <label>P-Wave Arrival <span className="help-text">(Sample number)</span></label>
                <input type="number" name="p_arrival_sample" value={formData.p_arrival_sample} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label>S-Wave Arrival <span className="help-text">(Sample number)</span></label>
                <input type="number" name="s_arrival_sample" value={formData.s_arrival_sample} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label>P-Wave Travel Time <span className="help-text">(seconds)</span></label>
                <input type="number" step="0.1" name="p_travel_sec" value={formData.p_travel_sec} onChange={handleChange} required />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>P-Wave Quality <span className="help-text">(0-1, higher is better)</span></label>
                <input type="number" step="0.1" min="0" max="1" name="p_weight" value={formData.p_weight} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label>S-Wave Quality <span className="help-text">(0-1, higher is better)</span></label>
                <input type="number" step="0.1" min="0" max="1" name="s_weight" value={formData.s_weight} onChange={handleChange} required />
              </div>
            </div>
          </div>

          <div className="form-section">
            <h3>📅 Event Details</h3>
            <p className="section-help">When did the earthquake occur?</p>
            <div className="form-row">
              <div className="form-group">
                <label>Year</label>
                <input type="number" name="source_year" value={formData.source_year} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label>Month</label>
                <input type="number" min="1" max="12" name="source_month" value={formData.source_month} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label>Day</label>
                <input type="number" min="1" max="31" name="source_day" value={formData.source_day} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label>Magnitude Type <span className="help-text">(ML = Local Magnitude)</span></label>
                <input type="number" name="source_magnitude_type_ml" value={formData.source_magnitude_type_ml} onChange={handleChange} required />
              </div>
            </div>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? '🔄 Analyzing...' : '🎯 Predict Magnitude'}
            </button>
            <button type="button" className="btn btn-secondary" onClick={handleReset}>
              🔄 Reset to Default
            </button>
          </div>
        </form>

        {error && (
          <div className="error">
            <span className="error-icon">⚠️</span>
            <div className="error-content">
              <strong>Prediction Failed:</strong>
              <p>{typeof error === 'string' ? error : 'An unexpected error occurred'}</p>
              <p className="error-help">💡 Make sure all services are running</p>
            </div>
          </div>
        )}

        {result && (
          <div className="result-card">
            <div className="result-header">
              <h3>✅ Prediction Complete!</h3>
              <p className="result-intro">Our AI analyzed the seismic data and predicted:</p>
            </div>
            
            <div className="result-main">
              <div className={`result-badge-large class-${result.predicted_class}`}>
                <span className="badge-icon-large">
                  {result.predicted_class === 1 && '🟢'}
                  {result.predicted_class === 2 && '🟡'}
                  {result.predicted_class === 3 && '🟠'}
                  {result.predicted_class === 4 && '🔴'}
                </span>
                <div className="badge-content">
                  <h2>{result.label} Earthquake</h2>
                  <p className="magnitude-text">Magnitude: {result.magnitude_range}</p>
                </div>
              </div>
              
              <div className="result-explanation">
                <h4>📝 What does this mean?</h4>
                <p className="explanation-text">{result.description}</p>
                
                <div className="severity-scale">
                  <h5>Severity Scale:</h5>
                  <div className="scale-items">
                    <div className={`scale-item ${result.predicted_class === 1 ? 'active' : ''}`}>
                      <span className="scale-dot class-1">🟢</span>
                      <span>Minor</span>
                    </div>
                    <div className={`scale-item ${result.predicted_class === 2 ? 'active' : ''}`}>
                      <span className="scale-dot class-2">🟡</span>
                      <span>Light</span>
                    </div>
                    <div className={`scale-item ${result.predicted_class === 3 ? 'active' : ''}`}>
                      <span className="scale-dot class-3">🟠</span>
                      <span>Moderate</span>
                    </div>
                    <div className={`scale-item ${result.predicted_class === 4 ? 'active' : ''}`}>
                      <span className="scale-dot class-4">🔴</span>
                      <span>Strong</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Confidence Gauge */}
            <div className="confidence-section">
              <h4>🎯 AI Confidence Level</h4>
              <p className="confidence-explanation">How confident is the AI in this prediction?</p>
              <ConfidenceGauge confidence={result.confidence} />
              <div className="confidence-text-box">
                <p className="confidence-percentage">{(result.confidence * 100).toFixed(0)}%</p>
                <p className="confidence-label">
                  {result.confidence > 0.7 && '✅ Very Reliable'}
                  {result.confidence > 0.5 && result.confidence <= 0.7 && '👍 Good Confidence'}
                  {result.confidence <= 0.5 && '⚠️ Moderate Confidence'}
                </p>
                <p className="confidence-description">
                  {result.confidence > 0.7 && 'The AI is highly confident in this prediction'}
                  {result.confidence > 0.5 && result.confidence <= 0.7 && 'The AI has good confidence in this prediction'}
                  {result.confidence <= 0.5 && 'The AI has moderate confidence - consider additional data'}
                </p>
              </div>
            </div>
            
            <div className="probabilities">
              <h4>📊 Detailed Analysis</h4>
              <p className="prob-help">Probability for each earthquake severity level:</p>
              {result.probabilities && Object.entries(result.probabilities).map(([cls, prob]) => {
                const labels = {1: 'Minor', 2: 'Light', 3: 'Moderate', 4: 'Strong'};
                return (
                  <div key={cls} className="prob-item">
                    <div className="prob-label">
                      <span className={`prob-icon class-${cls}`}>
                        {cls === '1' && '🟢'}
                        {cls === '2' && '🟡'}
                        {cls === '3' && '🟠'}
                        {cls === '4' && '🔴'}
                      </span>
                      <span>{labels[cls]} Earthquake:</span>
                    </div>
                    <div className="prob-bar">
                      <div className={`prob-fill class-${cls}`} style={{width: `${prob * 100}%`}}></div>
                    </div>
                    <span className="prob-value">{(prob * 100).toFixed(1)}%</span>
                  </div>
                );
              })}
            </div>
            
            <div className="result-footer">
              <p className="footer-note">
                💡 This prediction is based on 17 seismic features analyzed by our RandomForest AI model with 83.34% accuracy.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default PredictionForm;
