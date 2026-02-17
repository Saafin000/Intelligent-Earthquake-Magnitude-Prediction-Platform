# 🚀 COMPLETE DEPLOYMENT GUIDE - SeismicAI

## 📋 DEPLOYMENT OPTIONS

1. **Vercel + Render + MongoDB Atlas** (FREE, EASIEST) ⭐ RECOMMENDED
2. **Heroku** (FREE tier available)
3. **AWS** (Professional, scalable)
4. **Google Cloud** (Professional)
5. **DigitalOcean** (Simple, affordable)

---

## 🎯 OPTION 1: FREE DEPLOYMENT (RECOMMENDED)

### **Stack:**
- Frontend: Vercel (FREE)
- Backend Node API: Render (FREE)
- Python ML Service: Render (FREE)
- Database: MongoDB Atlas (FREE)

### **Total Cost: $0/month**
### **Setup Time: 30 minutes**

---

## 🔥 STEP-BY-STEP DEPLOYMENT

### **PART 1: MongoDB Atlas (Database) - 5 minutes**

**1. Create Account:**
- Go to: https://www.mongodb.com/cloud/atlas/register
- Sign up (FREE)

**2. Create Cluster:**
- Click "Build a Database"
- Choose "FREE" (M0 Sandbox)
- Select region closest to you
- Click "Create"

**3. Create Database User:**
- Click "Database Access"
- Add New Database User
- Username: `seismicai_user`
- Password: Generate secure password
- Save credentials!

**4. Allow Network Access:**
- Click "Network Access"
- Add IP Address
- Click "Allow Access from Anywhere" (0.0.0.0/0)
- Confirm

**5. Get Connection String:**
- Click "Database" → "Connect"
- Choose "Connect your application"
- Copy connection string
- Replace `<password>` with your password
- Save this string!

Example:
```
mongodb+srv://seismicai_user:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/earthquake_db?retryWrites=true&w=majority
```

✅ **MongoDB Atlas Setup Complete!**

---

### **PART 2: Deploy Python ML Service to Render - 10 minutes**

**1. Prepare Files:**

Create `backend/python-ml-service/requirements.txt`:
```txt
fastapi==0.104.1
uvicorn[standard]==0.24.0
scikit-learn==1.4.2
pandas==2.1.3
numpy==1.26.2
joblib==1.3.2
python-multipart==0.0.6
pydantic==2.5.0
```

Create `backend/python-ml-service/render.yaml`:
```yaml
services:
  - type: web
    name: seismicai-ml-service
    env: python
    buildCommand: pip install -r requirements.txt
    startCommand: uvicorn main:app --host 0.0.0.0 --port $PORT
    envVars:
      - key: MODEL_PATH
        value: ../../model/earthquake_rf_model.joblib
      - key: MODEL_INFO_PATH
        value: ../../model/model_info.joblib
```

**2. Push to GitHub:**
```bash
# Initialize git (if not already)
git init
git add .
git commit -m "Initial commit"

# Create GitHub repo and push
git remote add origin https://github.com/YOUR_USERNAME/seismicai.git
git branch -M main
git push -u origin main
```

**3. Deploy on Render:**
- Go to: https://render.com
- Sign up with GitHub
- Click "New +" → "Web Service"
- Connect your GitHub repository
- Select `backend/python-ml-service` folder
- Name: `seismicai-ml-service`
- Environment: Python 3
- Build Command: `pip install -r requirements.txt`
- Start Command: `uvicorn main:app --host 0.0.0.0 --port $PORT`
- Instance Type: FREE
- Click "Create Web Service"

**4. Add Environment Variables:**
- In Render dashboard, go to "Environment"
- Add:
  - `MODEL_PATH` = `../../model/earthquake_rf_model.joblib`
  - `MODEL_INFO_PATH` = `../../model/model_info.joblib`

**5. Wait for Deployment:**
- Takes 5-10 minutes
- You'll get a URL like: `https://seismicai-ml-service.onrender.com`

✅ **Python ML Service Deployed!**

---

### **PART 3: Deploy Node API to Render - 10 minutes**

**1. Prepare Files:**

Update `backend/node-api/package.json`:
```json
{
  "name": "seismicai-node-api",
  "version": "1.0.0",
  "main": "server.js",
  "scripts": {
    "start": "node server.js"
  },
  "engines": {
    "node": "18.x"
  },
  "dependencies": {
    "express": "^4.18.2",
    "mongoose": "^8.0.0",
    "cors": "^2.8.5",
    "axios": "^1.6.0",
    "dotenv": "^16.3.1"
  }
}
```

**2. Deploy on Render:**
- Click "New +" → "Web Service"
- Connect your GitHub repository
- Select `backend/node-api` folder
- Name: `seismicai-node-api`
- Environment: Node
- Build Command: `npm install`
- Start Command: `npm start`
- Instance Type: FREE
- Click "Create Web Service"

**3. Add Environment Variables:**
- `PORT` = `5000`
- `MONGODB_URI` = Your MongoDB Atlas connection string
- `PYTHON_ML_SERVICE_URL` = Your Python service URL from Part 2

**4. Wait for Deployment:**
- Takes 3-5 minutes
- You'll get a URL like: `https://seismicai-node-api.onrender.com`

✅ **Node API Deployed!**

---

### **PART 4: Deploy Frontend to Vercel - 5 minutes**

**1. Prepare Files:**

Update `frontend/.env.production`:
```env
REACT_APP_API_URL=https://seismicai-node-api.onrender.com/api
REACT_APP_ML_API_URL=https://seismicai-ml-service.onrender.com
```

**2. Deploy on Vercel:**
- Go to: https://vercel.com
- Sign up with GitHub
- Click "Add New" → "Project"
- Import your GitHub repository
- Framework Preset: Create React App
- Root Directory: `frontend`
- Click "Deploy"

**3. Add Environment Variables:**
- In Vercel dashboard, go to "Settings" → "Environment Variables"
- Add:
  - `REACT_APP_API_URL` = Your Node API URL
  - `REACT_APP_ML_API_URL` = Your Python ML URL

**4. Redeploy:**
- Go to "Deployments"
- Click "..." → "Redeploy"

**5. Get Your URL:**
- You'll get a URL like: `https://seismicai.vercel.app`

✅ **Frontend Deployed!**

---

## 🎉 DEPLOYMENT COMPLETE!

### **Your Live URLs:**
- **Frontend:** https://seismicai.vercel.app
- **Node API:** https://seismicai-node-api.onrender.com
- **Python ML:** https://seismicai-ml-service.onrender.com
- **Database:** MongoDB Atlas (cloud)

---

## 🔧 POST-DEPLOYMENT SETUP

### **1. Test Your Deployment:**

**Test Python ML Service:**
```bash
curl https://seismicai-ml-service.onrender.com/health
```

**Test Node API:**
```bash
curl https://seismicai-node-api.onrender.com/api/health
```

**Test Frontend:**
Open: https://seismicai.vercel.app

### **2. Update CORS Settings:**

In `backend/node-api/server.js`:
```javascript
app.use(cors({
  origin: [
    'https://seismicai.vercel.app',
    'http://localhost:3000'
  ],
  credentials: true
}));
```

In `backend/python-ml-service/main.py`:
```python
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "https://seismicai.vercel.app",
        "https://seismicai-node-api.onrender.com",
        "http://localhost:3000"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

Push changes to GitHub - auto-deploys!

---

## 📊 DEPLOYMENT CHECKLIST

### **Before Deployment:**
- [ ] Code pushed to GitHub
- [ ] MongoDB Atlas cluster created
- [ ] Connection string saved
- [ ] Environment variables ready

### **During Deployment:**
- [ ] Python ML service deployed
- [ ] Node API deployed
- [ ] Frontend deployed
- [ ] Environment variables set

### **After Deployment:**
- [ ] All services health checks pass
- [ ] Can make predictions
- [ ] Database saves predictions
- [ ] Dashboard loads correctly

---

## 🎯 OPTION 2: HEROKU DEPLOYMENT

### **Setup Time: 20 minutes**
### **Cost: FREE tier available**

**1. Install Heroku CLI:**
```bash
# Download from: https://devcenter.heroku.com/articles/heroku-cli
```

**2. Login:**
```bash
heroku login
```

**3. Create Apps:**
```bash
# Python ML Service
cd backend/python-ml-service
heroku create seismicai-ml-service
git push heroku main

# Node API
cd ../node-api
heroku create seismicai-node-api
git push heroku main

# Frontend
cd ../../frontend
heroku create seismicai-frontend
heroku buildpacks:set mars/create-react-app
git push heroku main
```

**4. Set Environment Variables:**
```bash
# Python ML
heroku config:set MODEL_PATH=../../model/earthquake_rf_model.joblib -a seismicai-ml-service

# Node API
heroku config:set MONGODB_URI=your_connection_string -a seismicai-node-api
heroku config:set PYTHON_ML_SERVICE_URL=https://seismicai-ml-service.herokuapp.com -a seismicai-node-api

# Frontend
heroku config:set REACT_APP_API_URL=https://seismicai-node-api.herokuapp.com/api -a seismicai-frontend
```

---

## 🌐 OPTION 3: AWS DEPLOYMENT (PROFESSIONAL)

### **Services:**
- Frontend: AWS S3 + CloudFront
- Backend: AWS Elastic Beanstalk or ECS
- Database: MongoDB Atlas or AWS DocumentDB
- ML Service: AWS Lambda or ECS

### **Cost: ~$20-50/month**
### **Setup Time: 2-3 hours**

**Steps:**
1. Create AWS account
2. Set up S3 bucket for frontend
3. Configure CloudFront distribution
4. Deploy backend to Elastic Beanstalk
5. Set up RDS or use MongoDB Atlas
6. Configure security groups
7. Set up domain and SSL

---

## 🔐 SECURITY BEST PRACTICES

### **1. Environment Variables:**
- Never commit `.env` files
- Use platform environment variables
- Rotate credentials regularly

### **2. CORS Configuration:**
- Whitelist specific domains
- Don't use `*` in production

### **3. API Security:**
- Add rate limiting
- Implement authentication
- Use HTTPS only

### **4. Database Security:**
- Use strong passwords
- Enable IP whitelisting
- Regular backups

---

## 📈 MONITORING & MAINTENANCE

### **1. Render Dashboard:**
- Monitor service health
- View logs
- Check resource usage

### **2. MongoDB Atlas:**
- Monitor database performance
- Set up alerts
- Review query performance

### **3. Vercel Analytics:**
- Track page views
- Monitor performance
- Check error rates

---

## 🚨 TROUBLESHOOTING

### **Issue: Service Won't Start**
**Solution:**
- Check logs in Render dashboard
- Verify environment variables
- Check build logs

### **Issue: Database Connection Failed**
**Solution:**
- Verify MongoDB connection string
- Check IP whitelist (0.0.0.0/0)
- Test connection locally

### **Issue: CORS Errors**
**Solution:**
- Update CORS origins
- Redeploy services
- Clear browser cache

### **Issue: Model Not Loading**
**Solution:**
- Check model file size (< 500MB for free tier)
- Verify MODEL_PATH environment variable
- Check file permissions

---

## 💰 COST BREAKDOWN

### **FREE Tier (Recommended for Hackathon):**
- Vercel: FREE (100GB bandwidth)
- Render: FREE (750 hours/month)
- MongoDB Atlas: FREE (512MB storage)
- **Total: $0/month**

### **Paid Tier (Production):**
- Vercel Pro: $20/month
- Render Standard: $7/month per service
- MongoDB Atlas M10: $57/month
- **Total: ~$91/month**

### **AWS (Enterprise):**
- S3 + CloudFront: ~$5/month
- EC2 instances: ~$30/month
- RDS/DocumentDB: ~$50/month
- **Total: ~$85/month**

---

## 🎯 CUSTOM DOMAIN SETUP

### **1. Buy Domain:**
- Namecheap, GoDaddy, or Google Domains
- Cost: ~$10-15/year

### **2. Configure DNS:**

**For Vercel (Frontend):**
- Add CNAME record: `www` → `cname.vercel-dns.com`
- Add A record: `@` → Vercel IP

**For Render (Backend):**
- Add CNAME record: `api` → `your-service.onrender.com`

### **3. Add SSL:**
- Vercel: Automatic
- Render: Automatic
- Custom: Use Let's Encrypt

---

## 📱 MOBILE APP DEPLOYMENT (BONUS)

### **React Native App:**

**1. Setup:**
```bash
npx react-native init SeismicAIMobile
```

**2. Deploy to App Stores:**
- iOS: Apple Developer ($99/year)
- Android: Google Play ($25 one-time)

**3. Timeline:**
- Development: 2-3 weeks
- App Store approval: 1-2 weeks

---

## 🎓 DEPLOYMENT FOR HACKATHON DEMO

### **Quick Demo Deployment (10 minutes):**

**Use Ngrok for instant public URL:**

```bash
# Install ngrok
# Download from: https://ngrok.com/download

# Start your services locally
# Terminal 1: Python ML
cd backend/python-ml-service
python main.py

# Terminal 2: Node API
cd backend/node-api
npm start

# Terminal 3: Frontend
cd frontend
npm start

# Terminal 4: Ngrok for Node API
ngrok http 5000

# Terminal 5: Ngrok for Python ML
ngrok http 8000

# Terminal 6: Ngrok for Frontend
ngrok http 3000
```

**You'll get public URLs like:**
- https://abc123.ngrok.io (Frontend)
- https://def456.ngrok.io (Node API)
- https://ghi789.ngrok.io (Python ML)

**Update environment variables with ngrok URLs and demo!**

---

## ✅ FINAL DEPLOYMENT CHECKLIST

### **Pre-Deployment:**
- [ ] All code tested locally
- [ ] Environment variables documented
- [ ] Database backup created
- [ ] GitHub repository ready

### **Deployment:**
- [ ] MongoDB Atlas configured
- [ ] Python ML service deployed
- [ ] Node API deployed
- [ ] Frontend deployed
- [ ] All environment variables set

### **Post-Deployment:**
- [ ] Health checks passing
- [ ] Can make predictions
- [ ] Database working
- [ ] Dashboard loading
- [ ] Custom domain configured (optional)

### **Documentation:**
- [ ] Deployment URLs documented
- [ ] Credentials saved securely
- [ ] Monitoring set up
- [ ] Backup plan ready

---

## 🎉 YOU'RE LIVE!

Your SeismicAI platform is now deployed and accessible worldwide!

**Share your live demo:**
- Frontend: https://seismicai.vercel.app
- API Docs: https://seismicai-ml-service.onrender.com/docs

**For Hackathon:**
- Add live URL to your presentation
- Demo from deployed version
- Show it works from any device
- Impress the judges! 🏆

---

## 📞 SUPPORT

**Render Support:** https://render.com/docs
**Vercel Support:** https://vercel.com/docs
**MongoDB Support:** https://www.mongodb.com/docs/atlas/

---

**🚀 CONGRATULATIONS ON DEPLOYING YOUR PLATFORM! 🚀**
