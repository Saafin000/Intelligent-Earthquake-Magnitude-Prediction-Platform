# 🔄 How to Restart Services

## Current Situation

You have 3 windows open:
1. ✅ Python ML Service - Working fine
2. ❌ Node API - Needs restart (to load new .env file)
3. ❌ Frontend - Needs to start

---

## Step-by-Step Instructions

### Step 1: Restart Node API

**Go to the Node API window** (the one showing MongoDB error)

1. Press `Ctrl + C` on your keyboard
2. When it asks "Terminate batch job (Y/N)?", type `Y` and press Enter
3. Run this command:
```powershell
npm start
```

**You should now see:**
```
🚀 Node API running on port 5000
✅ MongoDB connected
```

✅ If you see this, Node API is fixed!

---

### Step 2: Start Frontend

**Go to the Frontend window** (the one showing react-scripts error)

1. Press `Ctrl + C` (if it's still running)
2. Type `Y` if asked
3. Run this command:
```powershell
npm start
```

**Wait for:**
- "Compiled successfully!" message
- Browser opens automatically at http://localhost:3000

✅ If browser opens, Frontend is working!

---

### Step 3: Keep Python Service Running

**The Python ML Service window** - Don't touch it! It's working fine.

Just leave it running in the background.

---

## ✅ Final Check

You should have:
- ✅ 3 windows open (Python, Node, React)
- ✅ Browser showing http://localhost:3000
- ✅ No error messages

---

## 🎯 Quick Visual Guide

```
Window 1: Python ML Service
┌─────────────────────────────────┐
│ ✅ Model loaded successfully!   │
│ INFO: Uvicorn running on        │
│ http://0.0.0.0:8000             │
│                                 │
│ [Keep this running]             │
└─────────────────────────────────┘

Window 2: Node API
┌─────────────────────────────────┐
│ 🚀 Node API running on port     │
│ 5000                            │
│ ✅ MongoDB connected             │
│                                 │
│ [Restart this one]              │
└─────────────────────────────────┘

Window 3: Frontend
┌─────────────────────────────────┐
│ Compiled successfully!          │
│                                 │
│ webpack compiled with 0 errors  │
│                                 │
│ [Start this one]                │
└─────────────────────────────────┘
```

---

## 🆘 Troubleshooting

### Node API still shows MongoDB error?

**Check if MongoDB is running:**
```powershell
Get-Service MongoDB
```

**If it says "Stopped", start it:**
```powershell
net start MongoDB
```

### Frontend shows "react-scripts not found"?

**Reinstall dependencies:**
```powershell
cd frontend
npm install
npm start
```

### Port already in use?

**Find and kill the process:**
```powershell
# Find what's using port 5000
netstat -ano | findstr :5000

# Kill it (replace 1234 with actual PID)
taskkill /PID 1234 /F
```

---

## 📝 Commands Summary

### Restart Node API:
```powershell
# In Node API window
Ctrl + C
Y
npm start
```

### Start Frontend:
```powershell
# In Frontend window
npm start
```

### Check MongoDB:
```powershell
Get-Service MongoDB
```

---

## ✅ Success Checklist

After restarting, you should see:

- [ ] Python window: "Uvicorn running on http://0.0.0.0:8000"
- [ ] Node window: "✅ MongoDB connected"
- [ ] Frontend window: "Compiled successfully!"
- [ ] Browser opens at http://localhost:3000
- [ ] Dashboard loads with no errors

---

## 🎉 You're Done!

Once all 3 services are running and browser opens, you can:
1. Make earthquake predictions
2. View dashboard
3. Check prediction history
4. Explore model information

**Enjoy your platform! 🌍**
