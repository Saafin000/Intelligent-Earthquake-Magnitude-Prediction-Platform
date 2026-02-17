import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from 'chart.js';
import { Line, Bar, Doughnut } from 'react-chartjs-2';
import './AnalyticsChart.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

function AnalyticsChart({ predictions = [], type = 'line' }) {
  // Prepare data for different chart types
  const prepareTimeSeriesData = () => {
    const sortedPredictions = [...predictions]
      .sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp))
      .slice(-10); // Last 10 predictions
    
    return {
      labels: sortedPredictions.map(p => 
        new Date(p.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      ),
      datasets: [
        {
          label: 'Confidence Level',
          data: sortedPredictions.map(p => (p.prediction.confidence * 100).toFixed(1)),
          borderColor: '#64ffda',
          backgroundColor: 'rgba(100, 255, 218, 0.1)',
          tension: 0.4,
          fill: true,
          pointRadius: 5,
          pointHoverRadius: 7,
        },
      ],
    };
  };

  const prepareClassDistribution = () => {
    const classCounts = { 1: 0, 2: 0, 3: 0, 4: 0 };
    predictions.forEach(p => {
      classCounts[p.prediction.predicted_class]++;
    });

    return {
      labels: ['Class 1 - Minor', 'Class 2 - Light', 'Class 3 - Moderate', 'Class 4 - Strong'],
      datasets: [
        {
          label: 'Predictions',
          data: [classCounts[1], classCounts[2], classCounts[3], classCounts[4]],
          backgroundColor: [
            'rgba(79, 172, 254, 0.8)',
            'rgba(67, 233, 123, 0.8)',
            'rgba(250, 112, 154, 0.8)',
            'rgba(255, 107, 107, 0.8)',
          ],
          borderColor: [
            '#4facfe',
            '#43e97b',
            '#fa709a',
            '#ff6b6b',
          ],
          borderWidth: 2,
        },
      ],
    };
  };

  const prepareDoughnutData = () => {
    const classCounts = { 1: 0, 2: 0, 3: 0, 4: 0 };
    predictions.forEach(p => {
      classCounts[p.prediction.predicted_class]++;
    });

    return {
      labels: ['Minor', 'Light', 'Moderate', 'Strong'],
      datasets: [
        {
          data: [classCounts[1], classCounts[2], classCounts[3], classCounts[4]],
          backgroundColor: [
            'rgba(79, 172, 254, 0.8)',
            'rgba(67, 233, 123, 0.8)',
            'rgba(250, 112, 154, 0.8)',
            'rgba(255, 107, 107, 0.8)',
          ],
          borderColor: [
            '#4facfe',
            '#43e97b',
            '#fa709a',
            '#ff6b6b',
          ],
          borderWidth: 3,
        },
      ],
    };
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          color: '#ffffff',
          font: {
            size: 12,
            weight: '500',
          },
          padding: 15,
        },
      },
      tooltip: {
        backgroundColor: 'rgba(26, 26, 26, 0.95)',
        titleColor: '#64ffda',
        bodyColor: '#ffffff',
        borderColor: '#404040',
        borderWidth: 1,
        padding: 12,
        displayColors: true,
        callbacks: {
          label: function(context) {
            let label = context.dataset.label || '';
            if (label) {
              label += ': ';
            }
            if (type === 'line') {
              label += context.parsed.y + '%';
            } else {
              label += context.parsed.y + ' predictions';
            }
            return label;
          }
        }
      },
    },
    scales: type !== 'doughnut' ? {
      y: {
        beginAtZero: true,
        grid: {
          color: 'rgba(64, 64, 64, 0.3)',
        },
        ticks: {
          color: '#b0b0b0',
          font: {
            size: 11,
          },
        },
      },
      x: {
        grid: {
          color: 'rgba(64, 64, 64, 0.3)',
        },
        ticks: {
          color: '#b0b0b0',
          font: {
            size: 11,
          },
        },
      },
    } : {},
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'right',
        labels: {
          color: '#ffffff',
          font: {
            size: 12,
            weight: '500',
          },
          padding: 15,
        },
      },
      tooltip: {
        backgroundColor: 'rgba(26, 26, 26, 0.95)',
        titleColor: '#64ffda',
        bodyColor: '#ffffff',
        borderColor: '#404040',
        borderWidth: 1,
        padding: 12,
      },
    },
  };

  if (predictions.length === 0) {
    return (
      <div className="analytics-chart-container">
        <div className="no-data">
          <div className="no-data-icon">📊</div>
          <p>No prediction data available yet</p>
          <span>Make some predictions to see analytics</span>
        </div>
      </div>
    );
  }

  return (
    <div className="analytics-chart-container">
      <div className="chart-wrapper">
        {type === 'line' && (
          <>
            <h3>📈 Confidence Trend</h3>
            <div className="chart-canvas">
              <Line data={prepareTimeSeriesData()} options={chartOptions} />
            </div>
          </>
        )}
        
        {type === 'bar' && (
          <>
            <h3>📊 Class Distribution</h3>
            <div className="chart-canvas">
              <Bar data={prepareClassDistribution()} options={chartOptions} />
            </div>
          </>
        )}
        
        {type === 'doughnut' && (
          <>
            <h3>🍩 Magnitude Breakdown</h3>
            <div className="chart-canvas doughnut">
              <Doughnut data={prepareDoughnutData()} options={doughnutOptions} />
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default AnalyticsChart;
