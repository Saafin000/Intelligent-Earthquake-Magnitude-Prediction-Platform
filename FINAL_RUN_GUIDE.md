# 🚀 FINAL RUN GUIDE - SeismicAI Platform

## 📋 PROJECT TITLE
**"SeismicAI - Intelligent Earthquake Magnitude Prediction Platform"**

---

## ⚡ HOW TO RUN (3 STEPS)

### **STEP 1: Open 3 Command Prompts**

Press `Win + R`, type `cmd`, press Enter. Do this 3 times.

---

### **STEP 2: Start Services**

**Command Prompt 1 - Python ML Service:**
```bash
cd C:\Users\saafi\OneDrive\Desktop\IBM ICE DAY PROJECT\backend\python-ml-service
python main.py
```
✅ **Wait for:** `✅ Model loaded successfully!`

---

**Command Prompt 2 - Node API:**
```bash
cd C:\Users\saafi\OneDrive\Desktop\IBM ICE DAY PROJECT\backend\node-api
npm start
```
✅ **Wait for:** `🚀 Node API running on port 5000`

---

**Command Prompt 3 - React Frontend:**
```bash
cd C:\Users\saafi\OneDrive\Desktop\IBM ICE DAY PROJECT\frontend
npm start
```
✅ **Wait for:** Browser opens at http://localhost:3000

---

### **STEP 3: Demo Your Platform**

1. **Dashboard** - Shows statistics and analytics
2. **Click "Predict"** - Make earthquake predictions
3. **Type "Tokyo"** - Select from dropdown
4. **Click "Predict Magnitude"** - See AI results!

---

## 🎯 WHAT YOU BUILT

✅ **Real AI Model** - 83.34% accuracy RandomForest
✅ **Full-Stack Platform** - Python + Node.js + React + MongoDB
✅ **60+ City Presets** - Quick location selection
✅ **Interactive UI** - Dark theme with animations
✅ **Complete Analytics** - Dashboard, history, model info

---

## 🏆 FOR HACKATHON DEMO

### **Your Pitch (30 seconds):**
"SeismicAI is an AI-powered earthquake prediction platform using a RandomForest model with 83.34% accuracy. It analyzes 17 seismic features to predict earthquake magnitudes in real-time with an intuitive, user-friendly interface."

### **Live Demo (2 minutes):**
1. Show dashboard with stats
2. Make a prediction (Tokyo)
3. Explain the results
4. Show prediction history
5. Show model accuracy

---

## 📊 KEY NUMBERS TO REMEMBER

- **83.34%** - Model accuracy
- **17** - Seismic features analyzed
- **4** - Severity classes (Minor, Light, Moderate, Strong)
- **60+** - City presets available
- **3** - Services (Python ML, Node API, React Frontend)

---

## 🔧 IF SOMETHING BREAKS

**Port already in use?**
```bash
# Kill processes
netstat -ano | findstr :8000
taskkill /PID <PID> /F

netstat -ano | findstr :5000
taskkill /PID <PID> /F

netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

**Then restart services in order: Python → Node → React**

---

## 🌟 YOU'RE READY!

Your platform is complete, professional, and ready to impress!

**Good luck! 🚀**
