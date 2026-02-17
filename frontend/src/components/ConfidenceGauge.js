import React, { useEffect, useState } from 'react';
import './ConfidenceGauge.css';

function ConfidenceGauge({ confidence, label = "Confidence", showDetails = true }) {
  const [animatedValue, setAnimatedValue] = useState(0);
  
  useEffect(() => {
    // Animate the gauge
    const timer = setTimeout(() => {
      setAnimatedValue(confidence * 100);
    }, 100);
    
    return () => clearTimeout(timer);
  }, [confidence]);
  
  const getConfidenceLevel = (value) => {
    if (value >= 80) return { level: 'High', color: '#43e97b', icon: '🎯' };
    if (value >= 60) return { level: 'Good', color: '#4facfe', icon: '✓' };
    if (value >= 40) return { level: 'Moderate', color: '#fa709a', icon: '⚠️' };
    return { level: 'Low', color: '#ff6b6b', icon: '⚡' };
  };
  
  const confidenceInfo = getConfidenceLevel(animatedValue);
  const rotation = (animatedValue / 100) * 180 - 90; // -90 to 90 degrees
  
  return (
    <div className="confidence-gauge-container">
      <div className="gauge-wrapper">
        <svg className="gauge-svg" viewBox="0 0 200 120">
          {/* Background arc */}
          <path
            d="M 20 100 A 80 80 0 0 1 180 100"
            fill="none"
            stroke="var(--accent-bg)"
            strokeWidth="20"
            strokeLinecap="round"
          />
          
          {/* Colored segments */}
          <path
            d="M 20 100 A 80 80 0 0 1 65 35"
            fill="none"
            stroke="#ff6b6b"
            strokeWidth="20"
            strokeLinecap="round"
            opacity="0.3"
          />
          <path
            d="M 65 35 A 80 80 0 0 1 100 20"
            fill="none"
            stroke="#fa709a"
            strokeWidth="20"
            strokeLinecap="round"
            opacity="0.3"
          />
          <path
            d="M 100 20 A 80 80 0 0 1 135 35"
            fill="none"
            stroke="#4facfe"
            strokeWidth="20"
            strokeLinecap="round"
            opacity="0.3"
          />
          <path
            d="M 135 35 A 80 80 0 0 1 180 100"
            fill="none"
            stroke="#43e97b"
            strokeWidth="20"
            strokeLinecap="round"
            opacity="0.3"
          />
          
          {/* Active arc */}
          <path
            d="M 20 100 A 80 80 0 0 1 180 100"
            fill="none"
            stroke={confidenceInfo.color}
            strokeWidth="20"
            strokeLinecap="round"
            strokeDasharray={`${(animatedValue / 100) * 251.2} 251.2`}
            className="gauge-progress"
          />
          
          {/* Center circle */}
          <circle cx="100" cy="100" r="50" fill="var(--card-bg)" />
          <circle cx="100" cy="100" r="48" fill="var(--accent-bg)" />
          
          {/* Needle */}
          <g transform={`rotate(${rotation} 100 100)`}>
            <line
              x1="100"
              y1="100"
              x2="100"
              y2="40"
              stroke={confidenceInfo.color}
              strokeWidth="3"
              strokeLinecap="round"
              className="gauge-needle"
            />
            <circle cx="100" cy="100" r="6" fill={confidenceInfo.color} />
          </g>
          
          {/* Value text */}
          <text
            x="100"
            y="95"
            textAnchor="middle"
            fill="var(--primary-text)"
            fontSize="24"
            fontWeight="bold"
          >
            {animatedValue.toFixed(1)}%
          </text>
          <text
            x="100"
            y="110"
            textAnchor="middle"
            fill="var(--secondary-text)"
            fontSize="10"
          >
            {label}
          </text>
        </svg>
      </div>
      
      {showDetails && (
        <div className="gauge-details">
          <div className="confidence-level" style={{ color: confidenceInfo.color }}>
            <span className="level-icon">{confidenceInfo.icon}</span>
            <span className="level-text">{confidenceInfo.level} Confidence</span>
          </div>
          <div className="confidence-description">
            {animatedValue >= 80 && "Highly reliable prediction"}
            {animatedValue >= 60 && animatedValue < 80 && "Good prediction reliability"}
            {animatedValue >= 40 && animatedValue < 60 && "Moderate prediction reliability"}
            {animatedValue < 40 && "Low prediction reliability"}
          </div>
        </div>
      )}
    </div>
  );
}

export default ConfidenceGauge;
