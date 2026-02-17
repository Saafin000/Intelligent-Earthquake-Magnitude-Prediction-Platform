const axios = require('axios');

async function testPrediction() {
    const testData = {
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

    console.log('Testing prediction API...');
    
    try {
        // Test Node API predict endpoint
        console.log('\n1. Testing Node API predict endpoint...');
        const response = await axios.post('http://localhost:5000/api/predict', testData);
        console.log('✅ SUCCESS!');
        console.log('Response:', JSON.stringify(response.data, null, 2));
    } catch (error) {
        console.log('❌ ERROR from Node API:');
        console.log('Status:', error.response?.status);
        console.log('Data:', JSON.stringify(error.response?.data, null, 2));
        console.log('Message:', error.message);
        
        // Test Python API directly
        console.log('\n2. Testing Python API directly...');
        try {
            const pythonResponse = await axios.post('http://localhost:8000/predict', testData);
            console.log('✅ Python API works!');
            console.log('Response:', JSON.stringify(pythonResponse.data, null, 2));
        } catch (pythonError) {
            console.log('❌ Python API also fails:');
            console.log('Status:', pythonError.response?.status);
            console.log('Data:', JSON.stringify(pythonError.response?.data, null, 2));
            console.log('Message:', pythonError.message);
        }
    }
}

testPrediction();