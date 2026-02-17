# ⚡ RUN THIS FIRST - SIMPLE GUIDE

## 🎯 START IN 3 STEPS

### **STEP 1: Open 3 Command Prompts**

Press `Windows Key + R`, type `cmd`, press Enter.

Do this 3 times to get 3 command prompt windows.

---

### **STEP 2: Copy & Paste These Commands**

**In Command Prompt 1:**
```bash
cd C:\Users\saafi\OneDrive\Desktop\IBM ICE DAY PROJECT\backend\python-ml-service
python main.py
```

**Wait for:** `✅ Model loaded successfully!`

---

**In Command Prompt 2:**
```bash
cd C:\Users\saafi\OneDrive\Desktop\IBM ICE DAY PROJECT\backend\node-api
npm start
```

**Wait for:** `🚀 Node API running on port 5000`

---

**In Command Prompt 3:**
```bash
cd C:\Users\saafi\OneDrive\Desktop\IBM ICE DAY PROJECT\frontend
npm start
```

**Wait for:** Browser opens automatically!

---

### **STEP 3: Use Your Platform**

Browser opens at: **http://localhost:3000**

1. Click **"Predict"** in the navbar
2. Type **"Tokyo"** in the location search
3. Select **"Tokyo, Japan"** from dropdown
4. Click **"Predict Magnitude"**
5. See your results! 🎉

---

## ✅ THAT'S IT!

Your platform is now running with your real model (83.34% accuracy).

---

## 🎯 WHAT YOU CAN DO

- **Dashboard** - View statistics and charts
- **Predict** - Make earthquake predictions
- **History** - See all past predictions
- **Model** - View model details (83.34% accuracy)

---

## 🔧 IF SOMETHING GOES WRONG

**Port already in use?**
```bash
netstat -ano | findstr :8000
taskkill /PID <PID> /F
```

**Model not loading?**
```bash
dir model
```
Should show `earthquake_rf_model.joblib` (1.27 GB)

---

## 📚 MORE HELP

- **Quick Start:** `QUICK_START.md`
- **Complete Guide:** `HOW_TO_RUN_PROJECT.md`
- **Platform Details:** `PLATFORM_READY.md`

---

## 🎊 ENJOY!

Your earthquake prediction platform is ready! 🌍
