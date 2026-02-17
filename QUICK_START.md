# ⚡ QUICK START GUIDE

## 🎯 START YOUR PLATFORM IN 3 STEPS

### **STEP 1: Open 3 Command Prompts**

Press `Win + R`, type `cmd`, press Enter. Repeat 3 times.

---

### **STEP 2: Start Services**

**Command Prompt 1 - Python ML Service:**
```bash
cd C:\Users\saafi\OneDrive\Desktop\IBM ICE DAY PROJECT\backend\python-ml-service
python main.py
```
Wait for: `✅ Model loaded successfully!`

**Command Prompt 2 - Node API:**
```bash
cd C:\Users\saafi\OneDrive\Desktop\IBM ICE DAY PROJECT\backend\node-api
npm start
```
Wait for: `🚀 Node API running on port 5000`

**Command Prompt 3 - React Frontend:**
```bash
cd C:\Users\saafi\OneDrive\Desktop\IBM ICE DAY PROJECT\frontend
npm start
```
Browser opens automatically at http://localhost:3000

---

### **STEP 3: Test Your Platform**

1. **Dashboard** - See statistics and charts
2. **Click "Predict"** - Make a prediction
3. **Type "Tokyo"** - Select from dropdown
4. **Click "Predict Magnitude"** - See results!

---

## ✅ VERIFY IT'S WORKING

After starting all services, run this test:

```bash
cd C:\Users\saafi\OneDrive\Desktop\IBM ICE DAY PROJECT
test-complete-flow.bat
```

This will test all services and make a real prediction.

---

## 🎯 YOUR PLATFORM FEATURES

✅ **Real Model Active** - 83.34% accuracy, 17 features, 4 classes
✅ **60+ Cities** - Location autocomplete with coordinates
✅ **Animated UI** - Dark theme with smooth animations
✅ **Confidence Gauge** - Visual prediction confidence
✅ **Analytics Charts** - Line, bar, and doughnut charts
✅ **Full History** - All predictions saved to MongoDB
✅ **Model Info** - Complete model details and metrics

---

## 🔧 TROUBLESHOOTING

**Port Already in Use?**
```bash
# Kill process on port 8000
netstat -ano | findstr :8000
taskkill /PID <PID> /F

# Kill process on port 5000
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

**Model Not Loading?**
```bash
# Check model files exist
dir model
# Should show earthquake_rf_model.joblib (1.27 GB)
```

**MongoDB Connection Error?**
Check `backend/node-api/.env` has correct connection string.

---

## 🎊 YOU'RE READY!

Open browser: **http://localhost:3000**

Make your first prediction and see your real model in action! 🌍
