import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './ModelInfo.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

function ModelInfo() {
  const [modelInfo, setModelInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    fetchModelInfo();
  }, []);

  const fetchModelInfo = async () => {
    try {
      const response = await axios.get(`${API_URL}/model-info`);
      setModelInfo(response.data.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching model info:', error);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="loading-model">
        <div className="model-loader">
          <div className="brain-icon">🧠</div>
          <div className="loading-text">Analyzing model architecture...</div>
          <div className="loading-dots">
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </div>
    );
  }

  if (!modelInfo) {
    return (
      <div className="error-state">
        <div className="error-icon">⚠️</div>
        <h3>Model Information Unavailable</h3>
        <p>Unable to load model information. Please check your connection.</p>
        <button className="btn btn-primary" onClick={fetchModelInfo}>
          🔄 Retry
        </button>
      </div>
    );
  }

  return (
    <div className="model-info-container">
      <div className="model-header">
        <div className="header-content">
          <div className="model-title">
            <h2>🧠 AI Model Information</h2>
            <p className="model-subtitle">Learn about the machine learning model powering predictions</p>
            <div className="model-icon">🧠</div>
            <div>
              <h2>RandomForest Model</h2>
              <p>Earthquake Magnitude Prediction System</p>
            </div>
          </div>
          <div className="model-status">
            <div className="status-badge active">
              <div className="status-dot"></div>
              Model Active
            </div>
          </div>
        </div>
      </div>

      <div className="model-tabs">
        <button 
          className={`tab-btn ${activeTab === 'overview' ? 'active' : ''}`}
          onClick={() => setActiveTab('overview')}
        >
          📊 Overview
        </button>
        <button 
          className={`tab-btn ${activeTab === 'performance' ? 'active' : ''}`}
          onClick={() => setActiveTab('performance')}
        >
          🎯 Performance
        </button>
        <button 
          className={`tab-btn ${activeTab === 'classes' ? 'active' : ''}`}
          onClick={() => setActiveTab('classes')}
        >
          🏷️ Classes
        </button>
        <button 
          className={`tab-btn ${activeTab === 'features' ? 'active' : ''}`}
          onClick={() => setActiveTab('features')}
        >
          🔧 Features
        </button>
      </div>

      <div className="tab-content">
        {activeTab === 'overview' && (
          <div className="overview-tab">
            <div className="overview-grid">
              <div className="overview-card">
                <div className="card-icon">🤖</div>
                <div className="card-content">
                  <h3>Model Architecture</h3>
                  <div className="detail-item">
                    <span>Algorithm:</span>
                    <span>{modelInfo.model_type}</span>
                  </div>
                  <div className="detail-item">
                    <span>Features:</span>
                    <span>{modelInfo.num_features} parameters</span>
                  </div>
                  <div className="detail-item">
                    <span>Classes:</span>
                    <span>{Object.keys(modelInfo.classes).length} magnitude levels</span>
                  </div>
                </div>
              </div>

              <div className="overview-card">
                <div className="card-icon">📈</div>
                <div className="card-content">
                  <h3>Performance Summary</h3>
                  <div className="detail-item">
                    <span>Test Accuracy:</span>
                    <span className="highlight">{(modelInfo.metrics.test_accuracy * 100).toFixed(2)}%</span>
                  </div>
                  <div className="detail-item">
                    <span>CV Accuracy:</span>
                    <span>{(modelInfo.metrics.cv_accuracy * 100).toFixed(2)}%</span>
                  </div>
                  <div className="detail-item">
                    <span>F1-Score:</span>
                    <span>{(modelInfo.metrics.macro_f1 * 100).toFixed(2)}%</span>
                  </div>
                </div>
              </div>

              <div className="overview-card">
                <div className="card-icon">📅</div>
                <div className="card-content">
                  <h3>Model Information</h3>
                  <div className="detail-item">
                    <span>Created:</span>
                    <span>{new Date(modelInfo.saved_date).toLocaleDateString()}</span>
                  </div>
                  <div className="detail-item">
                    <span>Version:</span>
                    <span>v1.0.0</span>
                  </div>
                  <div className="detail-item">
                    <span>Status:</span>
                    <span className="status-active">Production Ready</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'performance' && (
          <div className="performance-tab">
            <div className="metrics-header">
              <h3>🎯 Model Performance Metrics</h3>
              <p>Comprehensive evaluation of model accuracy and reliability</p>
            </div>
            
            <div className="metrics-grid">
              <div className="metric-card primary">
                <div className="metric-icon">🎯</div>
                <div className="metric-content">
                  <div className="metric-value">{(modelInfo.metrics.cv_accuracy * 100).toFixed(2)}%</div>
                  <div className="metric-label">Cross-Validation Accuracy</div>
                  <div className="metric-description">5-fold cross-validation score</div>
                </div>
                <div className="metric-chart">
                  <div className="progress-ring">
                    <svg viewBox="0 0 36 36">
                      <path
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        fill="none"
                        stroke="var(--border-color)"
                        strokeWidth="2"
                      />
                      <path
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        fill="none"
                        stroke="var(--accent-text)"
                        strokeWidth="2"
                        strokeDasharray={`${modelInfo.metrics.cv_accuracy * 100}, 100`}
                      />
                    </svg>
                  </div>
                </div>
              </div>

              <div className="metric-card">
                <div className="metric-icon">📊</div>
                <div className="metric-content">
                  <div className="metric-value">{(modelInfo.metrics.test_accuracy * 100).toFixed(2)}%</div>
                  <div className="metric-label">Test Accuracy</div>
                  <div className="metric-description">Performance on test dataset</div>
                </div>
              </div>

              <div className="metric-card">
                <div className="metric-icon">🎪</div>
                <div className="metric-content">
                  <div className="metric-value">{(modelInfo.metrics.macro_precision * 100).toFixed(2)}%</div>
                  <div className="metric-label">Precision</div>
                  <div className="metric-description">Macro-averaged precision</div>
                </div>
              </div>

              <div className="metric-card">
                <div className="metric-icon">🔍</div>
                <div className="metric-content">
                  <div className="metric-value">{(modelInfo.metrics.macro_recall * 100).toFixed(2)}%</div>
                  <div className="metric-label">Recall</div>
                  <div className="metric-description">Macro-averaged recall</div>
                </div>
              </div>

              <div className="metric-card">
                <div className="metric-icon">⚖️</div>
                <div className="metric-content">
                  <div className="metric-value">{(modelInfo.metrics.macro_f1 * 100).toFixed(2)}%</div>
                  <div className="metric-label">F1-Score</div>
                  <div className="metric-description">Harmonic mean of precision & recall</div>
                </div>
              </div>

              <div className="metric-card">
                <div className="metric-icon">🎲</div>
                <div className="metric-content">
                  <div className="metric-value">{(modelInfo.metrics.jaccard_score * 100).toFixed(2)}%</div>
                  <div className="metric-label">Jaccard Score</div>
                  <div className="metric-description">Intersection over union metric</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'classes' && (
          <div className="classes-tab">
            <div className="classes-header">
              <h3>🏷️ Earthquake Magnitude Classes</h3>
              <p>Classification system for earthquake magnitude prediction</p>
            </div>
            
            <div className="classes-grid">
              {Object.entries(modelInfo.classes).map(([classNum, classInfo]) => (
                <div key={classNum} className={`class-card class-${classNum}`}>
                  <div className="class-header">
                    <div className="class-number">
                      <span className="class-icon">
                        {classNum === '1' && '🟢'}
                        {classNum === '2' && '🟡'}
                        {classNum === '3' && '🟠'}
                        {classNum === '4' && '🔴'}
                      </span>
                      Class {classNum}
                    </div>
                    <div className="class-label">{classInfo.label}</div>
                  </div>
                  <div className="class-content">
                    <div className="class-range">
                      <span className="range-label">Magnitude Range:</span>
                      <span className="range-value">{classInfo.range}</span>
                    </div>
                    <div className="class-description">
                      <span className="desc-label">Impact:</span>
                      <span className="desc-value">{classInfo.description}</span>
                    </div>
                  </div>
                  <div className="class-footer">
                    <div className="severity-indicator">
                      <div className={`severity-bar severity-${classNum}`}></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'features' && (
          <div className="features-tab">
            <div className="features-header">
              <h3>🔧 Model Features</h3>
              <p>Input parameters used for earthquake magnitude prediction ({modelInfo.features.length} total)</p>
            </div>
            
            <div className="features-categories">
              <div className="feature-category">
                <h4>📍 Location Parameters</h4>
                <div className="feature-list">
                  {modelInfo.features.filter(f => f.includes('latitude') || f.includes('longitude') || f.includes('depth')).map((feature, index) => (
                    <div key={index} className="feature-item location">
                      <div className="feature-icon">📍</div>
                      <div className="feature-content">
                        <span className="feature-name">{feature.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}</span>
                        <span className="feature-type">Geospatial</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="feature-category">
                <h4>🌊 Seismic Wave Data</h4>
                <div className="feature-list">
                  {modelInfo.features.filter(f => f.includes('arrival') || f.includes('travel') || f.includes('weight')).map((feature, index) => (
                    <div key={index} className="feature-item seismic">
                      <div className="feature-icon">🌊</div>
                      <div className="feature-content">
                        <span className="feature-name">{feature.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}</span>
                        <span className="feature-type">Waveform</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="feature-category">
                <h4>📏 Distance & Direction</h4>
                <div className="feature-list">
                  {modelInfo.features.filter(f => f.includes('distance') || f.includes('azimuth')).map((feature, index) => (
                    <div key={index} className="feature-item distance">
                      <div className="feature-icon">📏</div>
                      <div className="feature-content">
                        <span className="feature-name">{feature.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}</span>
                        <span className="feature-type">Geometric</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="feature-category">
                <h4>📅 Temporal Data</h4>
                <div className="feature-list">
                  {modelInfo.features.filter(f => f.includes('year') || f.includes('month') || f.includes('day') || f.includes('magnitude_type')).map((feature, index) => (
                    <div key={index} className="feature-item temporal">
                      <div className="feature-icon">📅</div>
                      <div className="feature-content">
                        <span className="feature-name">{feature.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}</span>
                        <span className="feature-type">Temporal</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default ModelInfo;
