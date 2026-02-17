# Deployment Guide

## Production Deployment Options

### 1. AWS EC2 Deployment

Deploy all services on a single EC2 instance.

**Steps:**

1. **Launch EC2 Instance**
   - Ubuntu 22.04 LTS
   - t3.medium or larger (2 vCPU, 4GB RAM minimum)
   - Open ports: 22, 80, 443, 3000, 5000, 8000

2. **Install Dependencies**
```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Install Python
sudo apt install -y python3.9 python3.9-venv python3-pip

# Install MongoDB
wget -qO - https://www.mongodb.org/static/pgp/server-6.0.asc | sudo apt-key add -
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/6.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-6.0.list
sudo apt update
sudo apt install -y mongodb-org
sudo systemctl start mongod
sudo systemctl enable mongod
```

3. **Deploy Application**
```bash
# Clone repository
git clone your-repo-url
cd earthquake-prediction-platform

# Copy model files to model/ folder

# Setup Python service
cd backend/python-ml-service
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt

# Setup Node API
cd ../node-api
npm install

# Setup Frontend
cd ../../frontend
npm install
npm run build
```

4. **Setup PM2 for Process Management**
```bash
# Install PM2
sudo npm install -g pm2

# Start Python service
cd backend/python-ml-service
pm2 start main.py --name earthquake-ml --interpreter python3

# Start Node API
cd ../node-api
pm2 start server.js --name earthquake-api

# Serve frontend with PM2
pm2 serve frontend/build 3000 --name earthquake-frontend

# Save PM2 configuration
pm2 save
pm2 startup
```

5. **Setup Nginx Reverse Proxy**
```bash
sudo apt install nginx -y

# Create Nginx configuration
sudo nano /etc/nginx/sites-available/earthquake
```

```nginx
server {
    listen 80;
    server_name your-domain.com;

    # Frontend
    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }

    # Node API
    location /api {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }

    # Python ML API
    location /ml {
        rewrite ^/ml/(.*) /$1 break;
        proxy_pass http://localhost:8000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

```bash
# Enable site
sudo ln -s /etc/nginx/sites-available/earthquake /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

6. **Setup SSL with Let's Encrypt**
```bash
sudo apt install certbot python3-certbot-nginx -y
sudo certbot --nginx -d your-domain.com
```

---

### 2. Heroku Deployment

Deploy each service separately on Heroku.

**Python ML Service:**
```bash
cd backend/python-ml-service

# Create Procfile
echo "web: uvicorn main:app --host 0.0.0.0 --port \$PORT" > Procfile

# Create runtime.txt
echo "python-3.9.16" > runtime.txt

# Deploy
heroku create earthquake-ml-service
heroku buildpacks:set heroku/python
git init
git add .
git commit -m "Deploy ML service"
git push heroku main
```

**Node API:**
```bash
cd backend/node-api

# Create Procfile
echo "web: node server.js" > Procfile

# Deploy
heroku create earthquake-node-api
heroku addons:create mongolab:sandbox
git init
git add .
git commit -m "Deploy Node API"
git push heroku main
```

**Frontend:**
```bash
cd frontend

# Deploy
heroku create earthquake-frontend
heroku buildpacks:set mars/create-react-app
git init
git add .
git commit -m "Deploy frontend"
git push heroku main
```

---

### 3. DigitalOcean Droplet

Similar to AWS EC2, but simpler setup.

1. **Create Droplet**
   - Ubuntu 22.04
   - Basic plan ($12/month)
   - Add SSH key

2. **Follow AWS EC2 steps 2-6** above

---

### 4. Azure VM Deployment

1. **Create Virtual Machine**
   - Ubuntu 22.04 LTS
   - Standard B2s (2 vCPUs, 4 GB RAM)
   - Open ports: 22, 80, 443

2. **Follow AWS EC2 steps 2-6** above

---

### 5. Google Cloud Platform (GCP)

#### GCP Compute Engine

1. **Create VM Instance**
   - Ubuntu 22.04 LTS
   - e2-medium (2 vCPU, 4 GB RAM)
   - Allow HTTP/HTTPS traffic

2. **Follow AWS EC2 steps 2-6** above

---

## Environment Variables for Production

### Python ML Service
```env
PORT=8000
MODEL_PATH=/app/model/earthquake_rf_model.joblib
MODEL_INFO_PATH=/app/model/model_info.joblib
```

### Node API
```env
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/earthquake_db
PYTHON_ML_SERVICE_URL=https://your-ml-service-url.com
NODE_ENV=production
```

### React Frontend
```env
REACT_APP_API_URL=https://your-api-url.com/api
REACT_APP_ML_API_URL=https://your-ml-service-url.com
```

---

## Production Checklist

### Security
- [ ] Enable HTTPS/SSL
- [ ] Add authentication (JWT, OAuth)
- [ ] Implement rate limiting
- [ ] Secure MongoDB with username/password
- [ ] Use environment variables for secrets
- [ ] Enable CORS only for trusted domains
- [ ] Add input validation and sanitization
- [ ] Implement API key authentication

### Performance
- [ ] Enable caching (Redis)
- [ ] Use CDN for frontend assets
- [ ] Enable gzip compression
- [ ] Set up load balancing
- [ ] Configure auto-scaling
- [ ] Optimize database queries

### Monitoring
- [ ] Set up logging (CloudWatch, Stackdriver, etc.)
- [ ] Add error tracking (Sentry, Rollbar)
- [ ] Monitor API performance (New Relic, Datadog)
- [ ] Set up uptime monitoring
- [ ] Configure alerts

### Backup
- [ ] Automated MongoDB backups
- [ ] Model versioning
- [ ] Database snapshots
- [ ] Disaster recovery plan

### Documentation
- [ ] API documentation (Swagger/OpenAPI)
- [ ] Deployment runbook
- [ ] Incident response plan
- [ ] User documentation

---

## Cost Estimation

### AWS (Monthly)
- EC2 t3.medium: ~$30
- MongoDB Atlas M10: ~$57
- Load Balancer: ~$16
- Data Transfer: ~$10
- **Total: ~$113/month**

### DigitalOcean (Monthly)
- Droplet (Basic): ~$12
- Managed MongoDB: ~$15
- **Total: ~$27/month**

### Heroku (Monthly)
- 3 Dynos (Hobby): ~$21
- MongoDB addon: ~$15
- **Total: ~$36/month**

---

## Scaling Strategies

### Horizontal Scaling
- Add more server instances
- Use load balancer
- Distribute across regions

### Vertical Scaling
- Increase server resources
- Upgrade database tier
- Use faster storage

### Database Scaling
- MongoDB sharding
- Read replicas
- Caching layer (Redis)

---

## Maintenance

### Regular Tasks
- Update dependencies monthly
- Review logs weekly
- Monitor performance daily
- Backup database daily
- Security patches immediately

### Model Updates
1. Train new model
2. Save with version number
3. Test in staging
4. Deploy to production
5. Monitor performance
6. Rollback if needed

---

## Support & Troubleshooting

### Common Issues

**Service won't start:**
- Check logs: `pm2 logs`
- Verify environment variables
- Check port availability

**Database connection failed:**
- Verify MongoDB is running
- Check connection string
- Verify network access

**Model not loading:**
- Verify model files exist
- Check file paths
- Verify file permissions

**High latency:**
- Check server resources
- Monitor database performance
- Review API logs
- Consider caching

---

## Next Steps After Deployment

1. Set up monitoring and alerts
2. Configure automated backups
3. Implement CI/CD pipeline
4. Add user authentication
5. Create admin dashboard
6. Set up analytics
7. Plan for scaling
8. Document operations

---

**Your platform is production-ready! Choose your deployment method and go live!**
