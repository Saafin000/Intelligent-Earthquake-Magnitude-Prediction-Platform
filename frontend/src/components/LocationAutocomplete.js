import React, { useState } from 'react';
import './LocationAutocomplete.css';

// Famous earthquake-prone locations with realistic coordinates
const FAMOUS_LOCATIONS = [
  // North America
  { name: 'Los Angeles, USA', lat: 34.05, lng: -118.25, depth: 10, icon: '🇺🇸' },
  { name: 'San Francisco, USA', lat: 37.77, lng: -122.42, depth: 12, icon: '🇺🇸' },
  { name: 'Seattle, USA', lat: 47.61, lng: -122.33, depth: 15, icon: '🇺🇸' },
  { name: 'Anchorage, USA', lat: 61.22, lng: -149.90, depth: 20, icon: '🇺🇸' },
  { name: 'Vancouver, Canada', lat: 49.28, lng: -123.12, depth: 18, icon: '🇨🇦' },
  { name: 'Mexico City, Mexico', lat: 19.43, lng: -99.13, depth: 20, icon: '🇲🇽' },
  { name: 'Acapulco, Mexico', lat: 16.86, lng: -99.88, depth: 25, icon: '🇲🇽' },
  
  // South America
  { name: 'Santiago, Chile', lat: -33.45, lng: -70.67, depth: 25, icon: '🇨🇱' },
  { name: 'Valparaiso, Chile', lat: -33.05, lng: -71.62, depth: 22, icon: '🇨🇱' },
  { name: 'Lima, Peru', lat: -12.05, lng: -77.04, depth: 28, icon: '🇵🇪' },
  { name: 'Quito, Ecuador', lat: -0.18, lng: -78.47, depth: 30, icon: '🇪🇨' },
  { name: 'Bogota, Colombia', lat: 4.71, lng: -74.07, depth: 15, icon: '🇨🇴' },
  
  // Asia - East
  { name: 'Tokyo, Japan', lat: 35.68, lng: 139.65, depth: 15, icon: '🇯🇵' },
  { name: 'Osaka, Japan', lat: 34.69, lng: 135.50, depth: 18, icon: '🇯🇵' },
  { name: 'Kyoto, Japan', lat: 35.01, lng: 135.77, depth: 16, icon: '🇯🇵' },
  { name: 'Beijing, China', lat: 39.90, lng: 116.40, depth: 12, icon: '🇨🇳' },
  { name: 'Taipei, Taiwan', lat: 25.03, lng: 121.57, depth: 20, icon: '🇹🇼' },
  { name: 'Seoul, South Korea', lat: 37.57, lng: 126.98, depth: 14, icon: '🇰🇷' },
  
  // Asia - Southeast
  { name: 'Manila, Philippines', lat: 14.60, lng: 120.98, depth: 16, icon: '🇵🇭' },
  { name: 'Jakarta, Indonesia', lat: -6.21, lng: 106.85, depth: 22, icon: '🇮🇩' },
  { name: 'Bali, Indonesia', lat: -8.41, lng: 115.19, depth: 25, icon: '🇮🇩' },
  { name: 'Sumatra, Indonesia', lat: 0.59, lng: 101.34, depth: 28, icon: '🇮🇩' },
  { name: 'Bangkok, Thailand', lat: 13.76, lng: 100.50, depth: 10, icon: '🇹🇭' },
  { name: 'Kuala Lumpur, Malaysia', lat: 3.14, lng: 101.69, depth: 12, icon: '🇲🇾' },
  
  // Asia - South
  { name: 'Kathmandu, Nepal', lat: 27.72, lng: 85.32, depth: 14, icon: '🇳🇵' },
  { name: 'New Delhi, India', lat: 28.61, lng: 77.21, depth: 15, icon: '🇮🇳' },
  { name: 'Mumbai, India', lat: 19.08, lng: 72.88, depth: 10, icon: '🇮🇳' },
  { name: 'Kolkata, India', lat: 22.57, lng: 88.36, depth: 12, icon: '🇮🇳' },
  { name: 'Chennai, India', lat: 13.08, lng: 80.27, depth: 11, icon: '🇮🇳' },
  { name: 'Bangalore, India', lat: 12.97, lng: 77.59, depth: 10, icon: '🇮🇳' },
  { name: 'Hyderabad, India', lat: 17.39, lng: 78.49, depth: 12, icon: '🇮🇳' },
  { name: 'Ahmedabad, India', lat: 23.02, lng: 72.57, depth: 14, icon: '🇮🇳' },
  { name: 'Surat, India', lat: 21.17, lng: 72.83, depth: 13, icon: '🇮🇳' },
  { name: 'Pune, India', lat: 18.52, lng: 73.86, depth: 11, icon: '🇮🇳' },
  { name: 'Jaipur, India', lat: 26.91, lng: 75.79, depth: 15, icon: '🇮🇳' },
  { name: 'Lucknow, India', lat: 26.85, lng: 80.95, depth: 13, icon: '🇮🇳' },
  { name: 'Chandigarh, India', lat: 30.73, lng: 76.78, depth: 16, icon: '🇮🇳' },
  { name: 'Shimla, India', lat: 31.10, lng: 77.17, depth: 18, icon: '🇮🇳' },
  { name: 'Srinagar, India', lat: 34.08, lng: 74.80, depth: 20, icon: '🇮🇳' },
  { name: 'Guwahati, India', lat: 26.14, lng: 91.74, depth: 17, icon: '🇮🇳' },
  { name: 'Islamabad, Pakistan', lat: 33.72, lng: 73.04, depth: 18, icon: '🇵🇰' },
  { name: 'Karachi, Pakistan', lat: 24.86, lng: 67.01, depth: 12, icon: '🇵🇰' },
  { name: 'Dhaka, Bangladesh', lat: 23.81, lng: 90.41, depth: 14, icon: '🇧🇩' },
  { name: 'Colombo, Sri Lanka', lat: 6.93, lng: 79.85, depth: 10, icon: '🇱🇰' },
  
  // Middle East
  { name: 'Tehran, Iran', lat: 35.69, lng: 51.42, depth: 20, icon: '🇮🇷' },
  { name: 'Istanbul, Turkey', lat: 41.01, lng: 28.98, depth: 18, icon: '🇹🇷' },
  { name: 'Ankara, Turkey', lat: 39.93, lng: 32.85, depth: 16, icon: '🇹🇷' },
  { name: 'Izmir, Turkey', lat: 38.42, lng: 27.14, depth: 15, icon: '🇹🇷' },
  
  // Europe
  { name: 'Athens, Greece', lat: 37.98, lng: 23.73, depth: 12, icon: '🇬🇷' },
  { name: 'Rome, Italy', lat: 41.90, lng: 12.50, depth: 14, icon: '🇮🇹' },
  { name: 'Naples, Italy', lat: 40.85, lng: 14.27, depth: 16, icon: '🇮🇹' },
  { name: 'Lisbon, Portugal', lat: 38.72, lng: -9.14, depth: 15, icon: '🇵🇹' },
  
  // Oceania
  { name: 'Wellington, New Zealand', lat: -41.29, lng: 174.78, depth: 30, icon: '🇳🇿' },
  { name: 'Christchurch, New Zealand', lat: -43.53, lng: 172.64, depth: 25, icon: '🇳🇿' },
  { name: 'Auckland, New Zealand', lat: -36.85, lng: 174.76, depth: 20, icon: '🇳🇿' },
  { name: 'Papua New Guinea', lat: -6.31, lng: 143.96, depth: 35, icon: '🇵🇬' },
  
  // Caribbean
  { name: 'Port-au-Prince, Haiti', lat: 18.59, lng: -72.31, depth: 12, icon: '🇭🇹' },
  { name: 'San Juan, Puerto Rico', lat: 18.47, lng: -66.11, depth: 15, icon: '🇵🇷' },
  
  // Central America
  { name: 'Guatemala City, Guatemala', lat: 14.64, lng: -90.51, depth: 18, icon: '🇬🇹' },
  { name: 'San Salvador, El Salvador', lat: 13.69, lng: -89.19, depth: 20, icon: '🇸🇻' },
  { name: 'Managua, Nicaragua', lat: 12.15, lng: -86.27, depth: 16, icon: '🇳🇮' },
  { name: 'San Jose, Costa Rica', lat: 9.93, lng: -84.08, depth: 14, icon: '🇨🇷' },
];

function LocationAutocomplete({ onLocationSelect }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [filteredLocations, setFilteredLocations] = useState(FAMOUS_LOCATIONS);

  const handleSearch = (value) => {
    setSearchTerm(value);
    if (value.length > 0) {
      const filtered = FAMOUS_LOCATIONS.filter(loc =>
        loc.name.toLowerCase().includes(value.toLowerCase())
      );
      setFilteredLocations(filtered);
      setShowSuggestions(true);
    } else {
      setFilteredLocations(FAMOUS_LOCATIONS);
      setShowSuggestions(false);
    }
  };

  const handleSelectLocation = (location) => {
    setSearchTerm(location.name);
    setShowSuggestions(false);
    onLocationSelect(location);
  };

  const handleShowAll = () => {
    setSearchTerm('');
    setFilteredLocations(FAMOUS_LOCATIONS);
    setShowSuggestions(true);
  };

  return (
    <div className="location-autocomplete">
      <div className="autocomplete-info">
        <h3>🌍 Quick Location Select</h3>
        <p>Search for earthquake-prone cities or browse all locations below</p>
      </div>

      <div className="autocomplete-header">
        <span className="autocomplete-icon">🔍</span>
        <input
          type="text"
          placeholder="Type city name (e.g., Tokyo, Los Angeles)..."
          value={searchTerm}
          onChange={(e) => handleSearch(e.target.value)}
          onFocus={() => setShowSuggestions(true)}
          className="autocomplete-input"
        />
        {searchTerm && (
          <button
            className="clear-btn"
            onClick={() => {
              setSearchTerm('');
              setShowSuggestions(false);
            }}
            title="Clear search"
          >
            ✕
          </button>
        )}
        <button
          className="show-all-btn"
          onClick={handleShowAll}
          title="Show all locations"
        >
          📍 Show All
        </button>
      </div>

      {showSuggestions && (
        <div className="suggestions-dropdown">
          <div className="suggestions-header">
            <span>Available Locations ({filteredLocations.length})</span>
            <span className="hint">Click to auto-fill coordinates</span>
          </div>
          {filteredLocations.length > 0 ? (
            filteredLocations.map((location, index) => (
              <div
                key={index}
                className="suggestion-item"
                onClick={() => handleSelectLocation(location)}
              >
                <div className="suggestion-flag">{location.icon}</div>
                <div className="suggestion-content">
                  <div className="suggestion-name">{location.name}</div>
                  <div className="suggestion-coords">
                    📍 Lat: {location.lat.toFixed(2)}°, Lng: {location.lng.toFixed(2)}° | 
                    📏 Depth: {location.depth}km
                  </div>
                </div>
                <div className="suggestion-arrow">
                  <span className="arrow-text">Select</span>
                  <span className="arrow-icon">→</span>
                </div>
              </div>
            ))
          ) : (
            <div className="no-suggestions">
              <span>🔍</span>
              <p>No locations found</p>
              <small>Try searching for: Tokyo, Los Angeles, Mexico City, etc.</small>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default LocationAutocomplete;
