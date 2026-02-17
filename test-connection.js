// Quick test to check if Python ML service is accessible
const axios = require('axios');

async function testConnection() {
    console.log('Testing connection to Python ML service...');
    
    try {
        const response = await axios.get('http://localhost:8000/health');
        console.log('✅ SUCCESS: Python ML service is accessible');
        console.log('Response:', response.data);
    } catch (error) {
        console.log('❌ ERROR: Cannot connect to Python ML service');
        console.log('Error:', error.message);
        console.log('\nPossible solutions:');
        console.log('1. Make sure Python ML service is running on port 8000');
        console.log('2. Check if port 8000 is blocked by firewall');
        console.log('3. Verify Python service started without errors');
    }
}

testConnection();