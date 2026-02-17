$testData = @{
    source_latitude = 34.05
    source_longitude = -118.25
    source_depth_km = 10.0
    source_distance_km = 150.0
    source_distance_deg = 1.35
    back_azimuth_deg = 45.0
    receiver_latitude = 35.0
    receiver_longitude = -117.0
    p_arrival_sample = 1000
    s_arrival_sample = 1500
    p_travel_sec = 5.2
    source_year = 2024
    source_month = 3
    source_day = 15
    source_magnitude_type_ml = 1
    p_weight = 0.8
    s_weight = 0.7
} | ConvertTo-Json

Write-Host "Testing prediction API..."
Write-Host "Test data: $testData"

try {
    Write-Host "`n1. Testing Node API predict endpoint..."
    $response = Invoke-RestMethod -Uri "http://localhost:5000/api/predict" -Method Post -Body $testData -ContentType "application/json"
    Write-Host "✅ SUCCESS!"
    Write-Host "Response: $($response | ConvertTo-Json -Depth 10)"
} catch {
    Write-Host "❌ ERROR from Node API:"
    Write-Host "Error: $($_.Exception.Message)"
    Write-Host "Response: $($_.Exception.Response)"
    
    try {
        Write-Host "`n2. Testing Python API directly..."
        $pythonResponse = Invoke-RestMethod -Uri "http://localhost:8000/predict" -Method Post -Body $testData -ContentType "application/json"
        Write-Host "✅ Python API works!"
        Write-Host "Response: $($pythonResponse | ConvertTo-Json -Depth 10)"
    } catch {
        Write-Host "❌ Python API also fails:"
        Write-Host "Error: $($_.Exception.Message)"
    }
}