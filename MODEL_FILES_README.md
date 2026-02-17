# 📦 Model Files Information

## ⚠️ IMPORTANT: Model Files Not Included in GitHub

The trained model files are **NOT included** in this repository because they exceed GitHub's 100MB file size limit.

### **Model Files (1.27 GB each):**
- `model/earthquake_rf_model.joblib` - Main model file
- `model/earthquake_rf_model.pkl` - Backup model file
- `model/model_info.joblib` - Model metadata

---

## 🔽 HOW TO GET MODEL FILES

### **Option 1: Use Your Own Trained Model** ⭐ (RECOMMENDED)

If you trained the model yourself:
1. Copy your model files to the `model/` folder
2. Ensure files are named correctly:
   - `earthquake_rf_model.joblib`
   - `earthquake_rf_model.pkl`
   - `model_info.joblib`

### **Option 2: Train a New Model**

Use the provided script:
```bash
python SAVE_YOUR_RF_MODEL.py
```

This will:
- Train a RandomForest model
- Save all required files to `model/` folder
- Generate model metadata

### **Option 3: Download from Cloud Storage**

For deployment, upload your model files to:
- **Google Drive** - Share link with team
- **Dropbox** - Share folder
- **AWS S3** - For production deployment
- **GitHub Releases** - Attach as release assets

---

## 📁 MODEL DIRECTORY STRUCTURE

```
model/
├── .gitkeep                        # Keeps directory in git
├── earthquake_rf_model.joblib      # Main model (1.27 GB) - NOT IN GIT
├── earthquake_rf_model.pkl         # Backup model (1.27 GB) - NOT IN GIT
└── model_info.joblib               # Metadata (1 KB) - NOT IN GIT
```

---

## 🚀 FOR DEPLOYMENT

### **Render/Heroku:**
1. Upload model files to cloud storage (Google Drive, S3)
2. Download during deployment:
```python
# In your deployment script
import requests
import os

def download_model():
    if not os.path.exists('model/earthquake_rf_model.joblib'):
        print("Downloading model...")
        # Download from your cloud storage URL
        url = "YOUR_CLOUD_STORAGE_URL"
        response = requests.get(url)
        with open('model/earthquake_rf_model.joblib', 'wb') as f:
            f.write(response.content)
```

### **AWS/GCP:**
- Store models in S3/Cloud Storage
- Load at runtime
- Use model versioning

---

## 📊 MODEL INFORMATION

**Model Type:** RandomForestClassifier

**Performance:**
- Test Accuracy: 83.34%
- CV Accuracy: 83.30% ± 0.04%
- Features: 17
- Classes: 4

**Size:**
- Total: ~2.5 GB (all files)
- Main model: 1.27 GB
- Backup: 1.27 GB
- Metadata: 1 KB

---

## 🔧 ALTERNATIVE: USE GIT LFS

If you want to include model files in git:

```bash
# Install Git LFS
git lfs install

# Track model files
git lfs track "model/*.joblib"
git lfs track "model/*.pkl"

# Add and commit
git add .gitattributes
git add model/
git commit -m "Add model files with LFS"
git push
```

**Note:** GitHub LFS has storage limits (1GB free)

---

## 💡 FOR HACKATHON DEMO

### **Quick Solution:**
1. Keep model files locally
2. Run services from your machine
3. Use ngrok for public URLs
4. Or deploy without model and use dummy predictions

### **Production Solution:**
1. Upload models to cloud storage
2. Download during deployment
3. Cache for performance
4. Use CDN for faster access

---

## 📝 CHECKLIST FOR NEW SETUP

- [ ] Model files in `model/` folder
- [ ] Files named correctly
- [ ] Python service can load model
- [ ] Test prediction works locally
- [ ] Plan for deployment (cloud storage)

---

## 🆘 TROUBLESHOOTING

**Error: "Model file not found"**
- Check files are in `model/` folder
- Verify file names match exactly
- Check file permissions

**Error: "Model loading failed"**
- Ensure scikit-learn version matches (1.4.2)
- Check file is not corrupted
- Try loading with joblib directly

**Error: "Out of memory"**
- Model is 1.27 GB - ensure enough RAM
- Close other applications
- Use smaller model for testing

---

## 📞 NEED HELP?

Check these files:
- `SAVE_YOUR_RF_MODEL.py` - Train new model
- `DEPLOYMENT_COMPLETE_GUIDE.md` - Deployment with models
- `HOW_TO_RUN_PROJECT.md` - Local setup

---

**Remember: Model files are in `.gitignore` to keep repository size manageable!**
