# ⚡ QUICK DEPLOYMENT - 30 Minutes

## 🎯 FREE DEPLOYMENT (EASIEST)

### **What You'll Get:**
- ✅ Live website accessible worldwide
- ✅ Professional URLs
- ✅ Free hosting
- ✅ Automatic SSL (HTTPS)

---

## 📋 STEP-BY-STEP (30 MINUTES)

### **STEP 1: MongoDB Atlas (5 min)**

1. Go to: https://www.mongodb.com/cloud/atlas/register
2. Sign up (FREE)
3. Create FREE cluster (M0)
4. Create database user
5. Allow access from anywhere (0.0.0.0/0)
6. Copy connection string

**Save this:**
```
mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/earthquake_db
```

---

### **STEP 2: Push to GitHub (5 min)**

```bash
# In your project folder
git init
git add .
git commit -m "Deploy SeismicAI"

# Create repo on GitHub, then:
git remote add origin https://github.com/YOUR_USERNAME/seismicai.git
git push -u origin main
```

---

### **STEP 3: Deploy Python ML (10 min)**

1. Go to: https://render.com
2. Sign up with GitHub
3. Click "New +" → "Web Service"
4. Connect your repo
5. Settings:
   - Name: `seismicai-ml`
   - Root Directory: `backend/python-ml-service`
   - Environment: Python 3
   - Build: `pip install -r requirements.txt`
   - Start: `uvicorn main:app --host 0.0.0.0 --port $PORT`
   - Plan: FREE
6. Click "Create"
7. Copy your URL: `https://seismicai-ml.onrender.com`

---

### **STEP 4: Deploy Node API (5 min)**

1. In Render, click "New +" → "Web Service"
2. Connect same repo
3. Settings:
   - Name: `seismicai-api`
   - Root Directory: `backend/node-api`
   - Environment: Node
   - Build: `npm install`
   - Start: `npm start`
   - Plan: FREE
4. Add Environment Variables:
   - `MONGODB_URI` = Your MongoDB string
   - `PYTHON_ML_SERVICE_URL` = Your Python ML URL
5. Click "Create"
6. Copy your URL: `https://seismicai-api.onrender.com`

---

### **STEP 5: Deploy Frontend (5 min)**

1. Go to: https://vercel.com
2. Sign up with GitHub
3. Click "Add New" → "Project"
4. Import your repo
5. Settings:
   - Framework: Create React App
   - Root Directory: `frontend`
6. Add Environment Variables:
   - `REACT_APP_API_URL` = `https://seismicai-api.onrender.com/api`
   - `REACT_APP_ML_API_URL` = Your Python ML URL
7. Click "Deploy"
8. Your live URL: `https://seismicai.vercel.app`

---

## 🎉 YOU'RE LIVE!

**Your URLs:**
- 🌐 Website: https://seismicai.vercel.app
- 🔧 API: https://seismicai-api.onrender.com
- 🤖 ML Service: https://seismicai-ml.onrender.com

---

## ✅ TEST YOUR DEPLOYMENT

1. Open: https://seismicai.vercel.app
2. Click "Predict"
3. Type "Tokyo"
4. Click "Predict Magnitude"
5. See results!

---

## 🚨 IF SOMETHING BREAKS

### **Check Logs:**
- Render: Dashboard → Your Service → Logs
- Vercel: Dashboard → Your Project → Deployments → View Logs

### **Common Issues:**

**"Cannot connect to server"**
- Check environment variables
- Verify URLs are correct
- Wait 2-3 minutes for services to start

**"Model not loading"**
- Check model files are in repo
- Verify MODEL_PATH in environment variables

**"Database connection failed"**
- Check MongoDB connection string
- Verify IP whitelist (0.0.0.0/0)

---

## 💡 QUICK FIXES

### **Update Environment Variables:**
1. Go to service dashboard
2. Click "Environment"
3. Update variables
4. Service auto-redeploys

### **Redeploy:**
1. Push changes to GitHub
2. Services auto-deploy
3. Or click "Manual Deploy" in dashboard

---

## 🎯 FOR HACKATHON DEMO

**Add to your presentation:**
- Live URL: https://seismicai.vercel.app
- "Deployed on cloud infrastructure"
- "Accessible from anywhere"
- "Production-ready architecture"

**Demo from deployed version:**
- Shows it's real and working
- No local setup needed
- Impresses judges!

---

## 📱 SHARE YOUR PROJECT

**Live Demo:** https://seismicai.vercel.app

**GitHub:** https://github.com/YOUR_USERNAME/seismicai

**API Docs:** https://seismicai-ml.onrender.com/docs

---

## 🎊 CONGRATULATIONS!

Your SeismicAI platform is now:
✅ Deployed worldwide
✅ Accessible 24/7
✅ Production-ready
✅ Free to use

**You're ready to win the hackathon! 🏆**
