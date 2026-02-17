import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMapEvents, Circle } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import './InteractiveMap.css';

// Fix for default marker icons in React-Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Custom marker icons for different earthquake classes
const createCustomIcon = (className) => {
  const colors = {
    1: '#4facfe',
    2: '#43e97b',
    3: '#fa709a',
    4: '#ff6b6b'
  };
  
  return L.divIcon({
    className: 'custom-marker',
    html: `<div style="background: ${colors[className]}; width: 30px; height: 30px; border-radius: 50%; border: 3px solid white; box-shadow: 0 2px 8px rgba(0,0,0,0.3); display: flex; align-items: center; justify-content: center; color: white; font-weight: bold; font-size: 14px;">${className}</div>`,
    iconSize: [30, 30],
    iconAnchor: [15, 15],
  });
};

// Component to handle map clicks
function MapClickHandler({ onLocationSelect }) {
  useMapEvents({
    click: (e) => {
      onLocationSelect(e.latlng);
    },
  });
  return null;
}

function InteractiveMap({ predictions = [], onLocationSelect, selectedLocation }) {
  const [mapCenter, setMapCenter] = useState([20, 0]);
  const [zoom, setZoom] = useState(2);

  return (
    <div className="interactive-map-container">
      <div className="map-header">
        <h3>🗺️ Interactive Prediction Map</h3>
        <p>Click anywhere on the map to select coordinates</p>
      </div>
      
      <MapContainer
        center={mapCenter}
        zoom={zoom}
        style={{ height: '500px', width: '100%', borderRadius: '12px' }}
        className="earthquake-map"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        <MapClickHandler onLocationSelect={onLocationSelect} />
        
        {/* Selected location marker */}
        {selectedLocation && (
          <>
            <Marker position={[selectedLocation.lat, selectedLocation.lng]}>
              <Popup>
                <div className="map-popup">
                  <strong>Selected Location</strong>
                  <p>Lat: {selectedLocation.lat.toFixed(4)}</p>
                  <p>Lng: {selectedLocation.lng.toFixed(4)}</p>
                </div>
              </Popup>
            </Marker>
            <Circle
              center={[selectedLocation.lat, selectedLocation.lng]}
              radius={50000}
              pathOptions={{ color: '#64ffda', fillColor: '#64ffda', fillOpacity: 0.2 }}
            />
          </>
        )}
        
        {/* Recent predictions markers */}
        {predictions.map((pred, index) => (
          <Marker
            key={index}
            position={[pred.input.source_latitude, pred.input.source_longitude]}
            icon={createCustomIcon(pred.prediction.predicted_class)}
          >
            <Popup>
              <div className="prediction-popup">
                <strong className={`class-${pred.prediction.predicted_class}`}>
                  {pred.prediction.label}
                </strong>
                <p><strong>Range:</strong> {pred.prediction.magnitude_range}</p>
                <p><strong>Confidence:</strong> {(pred.prediction.confidence * 100).toFixed(1)}%</p>
                <p><strong>Depth:</strong> {pred.input.source_depth_km} km</p>
                <p><strong>Time:</strong> {new Date(pred.timestamp).toLocaleString()}</p>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
      
      <div className="map-legend">
        <h4>Magnitude Classes</h4>
        <div className="legend-items">
          <div className="legend-item">
            <span className="legend-color class-1"></span>
            <span>Class 1 - Minor</span>
          </div>
          <div className="legend-item">
            <span className="legend-color class-2"></span>
            <span>Class 2 - Light</span>
          </div>
          <div className="legend-item">
            <span className="legend-color class-3"></span>
            <span>Class 3 - Moderate</span>
          </div>
          <div className="legend-item">
            <span className="legend-color class-4"></span>
            <span>Class 4 - Strong</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default InteractiveMap;
