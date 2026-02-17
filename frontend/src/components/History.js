import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './History.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

function History() {
  const [predictions, setPredictions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchPredictions();
  }, []);

  const fetchPredictions = async () => {
    try {
      const response = await axios.get(`${API_URL}/predictions?limit=100`);
      setPredictions(response.data.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching predictions:', error);
      setLoading(false);
    }
  };

  const filteredPredictions = filter === 'all' 
    ? predictions 
    : predictions.filter(p => p.prediction.predicted_class === parseInt(filter));

  if (loading) {
    return <div className="loading">Loading history...</div>;
  }

  return (
    <div className="history-container">
      <div className="card">
        <div className="history-header">
          <h2>Prediction History</h2>
          <div className="filter-controls">
            <label>Filter by class:</label>
            <select value={filter} onChange={(e) => setFilter(e.target.value)}>
              <option value="all">All Classes</option>
              <option value="1">Class 1 - Minor</option>
              <option value="2">Class 2 - Light</option>
              <option value="3">Class 3 - Moderate</option>
              <option value="4">Class 4 - Strong</option>
            </select>
          </div>
        </div>

        {filteredPredictions.length === 0 ? (
          <p className="no-data">No predictions found. Make your first prediction!</p>
        ) : (
          <div className="history-table-container">
            <table className="history-table">
              <thead>
                <tr>
                  <th>Date & Time</th>
                  <th>Location</th>
                  <th>Depth (km)</th>
                  <th>Predicted Class</th>
                  <th>Magnitude Range</th>
                  <th>Confidence</th>
                  <th>Source</th>
                </tr>
              </thead>
              <tbody>
                {filteredPredictions.map(pred => (
                  <tr key={pred._id}>
                    <td>{new Date(pred.timestamp).toLocaleString()}</td>
                    <td>
                      {pred.input.source_latitude.toFixed(2)}, {pred.input.source_longitude.toFixed(2)}
                    </td>
                    <td>{pred.input.source_depth_km.toFixed(1)}</td>
                    <td>
                      <span className={`class-badge class-${pred.prediction.predicted_class}`}>
                        {pred.prediction.label}
                      </span>
                    </td>
                    <td>{pred.prediction.magnitude_range}</td>
                    <td>
                      <div className="confidence-bar">
                        <div 
                          className="confidence-fill" 
                          style={{width: `${pred.prediction.confidence * 100}%`}}
                        ></div>
                        <span>{(pred.prediction.confidence * 100).toFixed(1)}%</span>
                      </div>
                    </td>
                    <td>{pred.source || 'manual'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="history-footer">
          <p>Total: {filteredPredictions.length} predictions</p>
          <button className="btn btn-secondary" onClick={fetchPredictions}>
            Refresh
          </button>
        </div>
      </div>
    </div>
  );
}

export default History;
