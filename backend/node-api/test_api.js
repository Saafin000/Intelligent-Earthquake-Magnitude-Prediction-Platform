/**
 * Test script for Node.js API
 * Run: node test_api.js
 */

const axios = require('axios');

const BASE_URL = 'http://localhost:5000/api';

// Test data
const sampleEarthquake = {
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
};

async function testHealth() {
  console.log('\n=== Testing Health Endpoint ===');
  try {
    const response = await axios.get(`${BASE_URL}/health`);
    console.log('Status:', response.status);
    console.log('Response:', JSON.stringify(response.data, null, 2));
    return response.status === 200;
  } catch (error) {
    console.error('Error:', error.message);
    return false;
  }
}

async function testPredict() {
  console.log('\n=== Testing Predict Endpoint ===');
  try {
    const response = await axios.post(`${BASE_URL}/predict`, sampleEarthquake);
    console.log('Status:', response.status);
    
    if (response.data.success) {
      const { data, saved_id } = response.data;
      console.log('\nPrediction Result:');
      console.log(`  Class: ${data.predicted_class}`);
      console.log(`  Label: ${data.label}`);
      console.log(`  Magnitude Range: ${data.magnitude_range}`);
      console.log(`  Confidence: ${(data.confidence * 100).toFixed(2)}%`);
      console.log(`  Saved ID: ${saved_id}`);
      return true;
    }
    return false;
  } catch (error) {
    console.error('Error:', error.response?.data || error.message);
    return false;
  }
}

async function testGetPredictions() {
  console.log('\n=== Testing Get Predictions Endpoint ===');
  try {
    const response = await axios.get(`${BASE_URL}/predictions?limit=5`);
    console.log('Status:', response.status);
    
    if (response.data.success) {
      console.log(`Total predictions: ${response.data.total}`);
      console.log(`Returned: ${response.data.data.length} predictions`);
      
      if (response.data.data.length > 0) {
        const latest = response.data.data[0];
        console.log('\nLatest prediction:');
        console.log(`  Class: ${latest.prediction.predicted_class} (${latest.prediction.label})`);
        console.log(`  Confidence: ${(latest.prediction.confidence * 100).toFixed(2)}%`);
        console.log(`  Timestamp: ${latest.timestamp}`);
      }
      return true;
    }
    return false;
  } catch (error) {
    console.error('Error:', error.response?.data || error.message);
    return false;
  }
}

async function testGetStats() {
  console.log('\n=== Testing Statistics Endpoint ===');
  try {
    const response = await axios.get(`${BASE_URL}/stats`);
    console.log('Status:', response.status);
    
    if (response.data.success) {
      const { data } = response.data;
      console.log(`\nTotal predictions: ${data.total_predictions}`);
      console.log(`Average confidence: ${(data.average_confidence * 100).toFixed(2)}%`);
      console.log('\nClass distribution:');
      data.class_distribution.forEach(item => {
        console.log(`  Class ${item._id}: ${item.count} predictions`);
      });
      return true;
    }
    return false;
  } catch (error) {
    console.error('Error:', error.response?.data || error.message);
    return false;
  }
}

async function testUSGS() {
  console.log('\n=== Testing USGS Earthquake Fetch ===');
  try {
    const response = await axios.get(`${BASE_URL}/usgs/earthquakes?limit=5&minmagnitude=4.0`);
    console.log('Status:', response.status);
    
    if (response.data.success) {
      console.log(`Fetched ${response.data.count} earthquakes from USGS`);
      
      if (response.data.data.features && response.data.data.features.length > 0) {
        const earthquake = response.data.data.features[0];
        console.log('\nSample earthquake:');
        console.log(`  Magnitude: ${earthquake.properties.mag}`);
        console.log(`  Place: ${earthquake.properties.place}`);
        console.log(`  Time: ${new Date(earthquake.properties.time).toLocaleString()}`);
      }
      return true;
    }
    return false;
  } catch (error) {
    console.error('Error:', error.response?.data || error.message);
    return false;
  }
}

async function testModelInfo() {
  console.log('\n=== Testing Model Info Endpoint ===');
  try {
    const response = await axios.get(`${BASE_URL}/model-info`);
    console.log('Status:', response.status);
    
    if (response.data.success) {
      const { data } = response.data;
      console.log(`\nModel Type: ${data.model_type}`);
      console.log(`Features: ${data.num_features}`);
      console.log(`Test Accuracy: ${(data.metrics.test_accuracy * 100).toFixed(2)}%`);
      return true;
    }
    return false;
  } catch (error) {
    console.error('Error:', error.response?.data || error.message);
    return false;
  }
}

async function runAllTests() {
  console.log('='.repeat(60));
  console.log('EARTHQUAKE PREDICTION NODE API - TEST SUITE');
  console.log('='.repeat(60));

  const results = {
    'Health Check': await testHealth(),
    'Model Info': await testModelInfo(),
    'Predict & Save': await testPredict(),
    'Get Predictions': await testGetPredictions(),
    'Statistics': await testGetStats(),
    'USGS Integration': await testUSGS()
  };

  console.log('\n' + '='.repeat(60));
  console.log('TEST RESULTS SUMMARY');
  console.log('='.repeat(60));

  for (const [testName, passed] of Object.entries(results)) {
    const status = passed ? '✅ PASSED' : '❌ FAILED';
    console.log(`${testName}: ${status}`);
  }

  const allPassed = Object.values(results).every(r => r);
  console.log('\n' + '='.repeat(60));
  if (allPassed) {
    console.log('🎉 ALL TESTS PASSED!');
  } else {
    console.log('⚠️  SOME TESTS FAILED');
  }
  console.log('='.repeat(60));
}

// Run tests
runAllTests().catch(error => {
  console.error('\n❌ ERROR: Cannot connect to API');
  console.error('Make sure the Node API is running on http://localhost:5000');
  console.error('Run: npm start');
  console.error('\nAlso ensure MongoDB and Python ML service are running');
});
