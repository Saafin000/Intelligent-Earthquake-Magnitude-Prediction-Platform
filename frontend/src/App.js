import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Dashboard from './components/Dashboard';
import PredictionForm from './components/PredictionForm';
import History from './components/History';
import ModelInfo from './components/ModelInfo';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate app loading
    setTimeout(() => setIsLoading(false), 1500);
  }, []);

  if (isLoading) {
    return (
      <div className="loading-screen">
        <div className="loading-container">
          <div className="earthquake-loader">
            <div className="seismic-wave"></div>
            <div className="seismic-wave"></div>
            <div className="seismic-wave"></div>
          </div>
          <h2 className="loading-text">🌍 Initializing Earthquake Prediction Platform</h2>
          <div className="loading-bar">
            <div className="loading-progress"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <Router>
      <div className="App">
        <div className="background-animation">
          <div className="floating-particles"></div>
        </div>
        
        <header className="app-header">
          <div className="header-content">
            <div className="logo-section">
              <div className="logo-icon">🌍</div>
              <div className="header-text">
                <h1 className="main-title">Earthquake Prediction</h1>
                <p className="subtitle">AI-Powered Seismic Analysis</p>
              </div>
            </div>

            <nav className="header-nav">
              <Link 
                to="/" 
                className={`nav-item ${activeTab === 'dashboard' ? 'active' : ''}`} 
                onClick={() => setActiveTab('dashboard')}
              >
                <span className="nav-icon">📊</span>
                <span className="nav-text">Dashboard</span>
                <div className="nav-indicator"></div>
              </Link>
              <Link 
                to="/predict" 
                className={`nav-item ${activeTab === 'predict' ? 'active' : ''}`} 
                onClick={() => setActiveTab('predict')}
              >
                <span className="nav-icon">🔮</span>
                <span className="nav-text">Predict</span>
                <div className="nav-indicator"></div>
              </Link>
              <Link 
                to="/history" 
                className={`nav-item ${activeTab === 'history' ? 'active' : ''}`} 
                onClick={() => setActiveTab('history')}
              >
                <span className="nav-icon">📈</span>
                <span className="nav-text">History</span>
                <div className="nav-indicator"></div>
              </Link>
              <Link 
                to="/model" 
                className={`nav-item ${activeTab === 'model' ? 'active' : ''}`} 
                onClick={() => setActiveTab('model')}
              >
                <span className="nav-icon">🧠</span>
                <span className="nav-text">Model</span>
                <div className="nav-indicator"></div>
              </Link>
            </nav>

            <div className="status-indicator">
              <div className="status-dot active"></div>
              <span>Online</span>
            </div>
          </div>
        </header>

        <main className="app-main">
          <div className="main-container">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/predict" element={<PredictionForm />} />
              <Route path="/history" element={<History />} />
              <Route path="/model" element={<ModelInfo />} />
            </Routes>
          </div>
        </main>

        <footer className="app-footer">
          <div className="footer-content">
            <div className="footer-left">
              <p>© 2024 Earthquake Prediction Platform</p>
              <span className="footer-divider">|</span>
              <p>Powered by RandomForest ML</p>
            </div>
            <div className="footer-right">
              <div className="tech-stack">
                <span className="tech-item">React</span>
                <span className="tech-item">FastAPI</span>
                <span className="tech-item">MongoDB</span>
                <span className="tech-item">Scikit-learn</span>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
