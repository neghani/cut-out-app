# Deployment Guide - Prompt Image Generator with Gemini

This guide covers how to deploy the Prompt Image Generator application to various cloud platforms.

## 🚀 Quick Start - Local Development

### Prerequisites
- Node.js 18+ 
- npm 8+
- Git

### 1. Clone and Setup
```bash
# Clone the repository
git clone <your-repo-url>
cd prompt-image-generator-gemini

# Install all dependencies
npm run install:all

# Set up environment variables
npm run setup:env
```

### 2. Start Development Servers
```bash
# Start both backend and frontend
npm run dev

# Or start individually
npm run dev:backend    # Backend on http://localhost:5000
npm run dev:frontend   # Frontend on http://localhost:3000
```

### 3. Verify Setup
```bash
# Test the setup
npm run test:setup
```

**✅ Your app should now be running at http://localhost:3000**

---

## ☁️ Cloud Deployment Options

### Option 1: Vercel (Recommended for Frontend) + Railway/Render (Backend)

#### Frontend on Vercel
1. **Connect Repository**
   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Select the `frontend` folder as root directory

2. **Environment Variables**
   ```
   VITE_API_URL=https://your-backend-url.com/api
   VITE_GOOGLE_CLIENT_ID=your_google_client_id
   VITE_DEBUG=false
   ```

3. **Build Settings**
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`

#### Backend on Railway
1. **Connect Repository**
   - Go to [railway.app](https://railway.app)
   - Connect your GitHub repository
   - Select the `backend` folder

2. **Environment Variables**
   ```
   NODE_ENV=production
   PORT=5000
   MONGODB_URI=your_mongodb_atlas_uri
   GEMINI_API_KEY=your_gemini_api_key
   CLOUDINARY_CLOUD_NAME=your_cloudinary_name
   CLOUDINARY_API_KEY=your_cloudinary_key
   CLOUDINARY_API_SECRET=your_cloudinary_secret
   JWT_SECRET=your_production_jwt_secret
   CORS_ORIGIN=https://your-frontend-url.vercel.app
   ```

3. **Deploy**
   - Railway will automatically build and deploy
   - Get your backend URL and update frontend environment

### Option 2: Docker Deployment

#### 1. Create Production Dockerfile
```dockerfile
# backend/Dockerfile.prod
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production

FROM node:18-alpine
WORKDIR /app
COPY --from=builder /app/node_modules ./node_modules
COPY dist ./dist
COPY .env ./
EXPOSE 5000
CMD ["node", "dist/server.js"]
```

#### 2. Docker Compose for Production
```yaml
# docker-compose.prod.yml
version: '3.8'
services:
  backend:
    build:
      context: ./backend
      dockerfile: Dockerfile.prod
    ports:
      - "5000:5000"
    environment:
      - NODE_ENV=production
      - MONGODB_URI=${MONGODB_URI}
      - GEMINI_API_KEY=${GEMINI_API_KEY}
    depends_on:
      - mongodb

  frontend:
    build:
      context: ./frontend
      dockerfile: Dockerfile.prod
    ports:
      - "3000:80"
    environment:
      - VITE_API_URL=http://localhost:5000/api

  mongodb:
    image: mongo:7
    ports:
      - "27017:27017"
    volumes:
      - mongodb_data:/data/db

volumes:
  mongodb_data:
```

#### 3. Deploy with Docker
```bash
# Build and run
docker-compose -f docker-compose.prod.yml up -d

# Or deploy to cloud with Docker
# (AWS ECS, Google Cloud Run, Azure Container Instances)
```

### Option 3: AWS Deployment

#### Frontend on AWS S3 + CloudFront
1. **Build Frontend**
   ```bash
   cd frontend
   npm run build
   ```

2. **Upload to S3**
   - Create S3 bucket
   - Upload `dist` folder contents
   - Enable static website hosting

3. **CloudFront Distribution**
   - Create CloudFront distribution
   - Point to S3 bucket
   - Configure custom domain (optional)

#### Backend on AWS Elastic Beanstalk
1. **Prepare Backend**
   ```bash
   cd backend
   npm run build
   ```

2. **Create Application Package**
   ```bash
   zip -r backend.zip dist/ package.json .env
   ```

3. **Deploy to Elastic Beanstalk**
   - Create new application
   - Upload zip file
   - Configure environment variables

### Option 4: Google Cloud Platform

#### Frontend on Firebase Hosting
```bash
# Install Firebase CLI
npm install -g firebase-tools

# Initialize Firebase
firebase init hosting

# Build and deploy
cd frontend
npm run build
firebase deploy
```

#### Backend on Google Cloud Run
```bash
# Build Docker image
docker build -t gcr.io/PROJECT_ID/backend ./backend

# Push to Google Container Registry
docker push gcr.io/PROJECT_ID/backend

# Deploy to Cloud Run
gcloud run deploy --image gcr.io/PROJECT_ID/backend --platform managed
```

---

## 🔧 Environment Configuration

### Required Environment Variables

#### Backend (.env)
```bash
# Core
NODE_ENV=production
PORT=5000

# Database
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/dbname

# APIs
GEMINI_API_KEY=your_gemini_api_key
CLOUDINARY_CLOUD_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_key
CLOUDINARY_API_SECRET=your_cloudinary_secret

# Security
JWT_SECRET=your_super_secure_jwt_secret
CORS_ORIGIN=https://your-frontend-domain.com

# Optional
REDIS_URL=redis://your-redis-url
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password
```

#### Frontend (.env.local)
```bash
VITE_API_URL=https://your-backend-domain.com/api
VITE_GOOGLE_CLIENT_ID=your_google_client_id
VITE_DEBUG=false
```

---

## 🗄️ Database Setup

### MongoDB Atlas (Recommended)
1. **Create Account**
   - Go to [mongodb.com/atlas](https://mongodb.com/atlas)
   - Create free cluster

2. **Configure Database**
   - Create database: `prompt-image-generator`
   - Create collections: `users`, `cutouts`, `generations`

3. **Get Connection String**
   - Copy connection string
   - Update `MONGODB_URI` in environment variables

### Local MongoDB (Development)
```bash
# Install MongoDB
brew install mongodb/brew/mongodb-community

# Start MongoDB
brew services start mongodb/brew/mongodb-community

# Connection string
MONGODB_URI=mongodb://localhost:27017/prompt-image-generator
```

---

## 🔑 API Keys Setup

### Google Gemini API
1. **Google AI Studio**
   - Go to [aistudio.google.com](https://aistudio.google.com)
   - Create new project
   - Generate API key
   - Add to `GEMINI_API_KEY`

### Cloudinary
1. **Create Account**
   - Go to [cloudinary.com](https://cloudinary.com)
   - Sign up for free account
   - Get credentials from dashboard

2. **Environment Variables**
   ```
   CLOUDINARY_CLOUD_NAME=your_cloud_name
   CLOUDINARY_API_KEY=your_api_key
   CLOUDINARY_API_SECRET=your_api_secret
   ```

### Google OAuth (Optional)
1. **Google Cloud Console**
   - Go to [console.cloud.google.com](https://console.cloud.google.com)
   - Create new project
   - Enable Google+ API
   - Create OAuth 2.0 credentials

2. **Configure OAuth**
   - Authorized redirect URIs: `https://your-domain.com/auth/google/callback`
   - Add client ID and secret to environment variables

---

## 🚀 Production Checklist

### Before Deployment
- [ ] All environment variables configured
- [ ] Database connection tested
- [ ] API keys valid and working
- [ ] CORS origins set correctly
- [ ] JWT secrets are secure and unique
- [ ] Rate limiting configured appropriately
- [ ] Error handling tested
- [ ] Logging configured

### After Deployment
- [ ] Health checks passing
- [ ] Frontend loads without errors
- [ ] Backend API responding
- [ ] Database connections working
- [ ] Image generation working
- [ ] Authentication flow working (if enabled)
- [ ] Monitoring and logging active

### Performance Optimization
- [ ] Enable gzip compression
- [ ] Set up CDN for static assets
- [ ] Configure caching headers
- [ ] Optimize images
- [ ] Enable database indexing
- [ ] Set up monitoring (Sentry, LogRocket, etc.)

---

## 🔍 Troubleshooting

### Common Issues

#### Backend Won't Start
```bash
# Check logs
docker logs container_name

# Check environment variables
echo $MONGODB_URI

# Test database connection
npm run test:db
```

#### Frontend Build Fails
```bash
# Clear cache
rm -rf node_modules package-lock.json
npm install

# Check environment variables
cat .env.local

# Test build locally
npm run build
```

#### CORS Issues
- Check `CORS_ORIGIN` in backend environment
- Ensure frontend URL matches exactly
- Check for trailing slashes

#### Database Connection Issues
- Verify MongoDB URI format
- Check network access in MongoDB Atlas
- Ensure database user has correct permissions

### Getting Help
1. Check the logs first
2. Verify environment variables
3. Test locally before deploying
4. Check cloud platform documentation
5. Review this guide for common solutions

---

## 📊 Monitoring and Maintenance

### Health Checks
- Backend: `GET /health`
- Frontend: Check if page loads
- Database: Monitor connection status

### Logs
- Backend logs: Check cloud platform logs
- Frontend errors: Browser console
- Database logs: MongoDB Atlas logs

### Updates
```bash
# Update dependencies
npm update

# Rebuild and redeploy
npm run build
# Deploy to your platform
```

---

## 🎯 Next Steps After Deployment

1. **Set up monitoring** (Sentry, LogRocket)
2. **Configure analytics** (Google Analytics)
3. **Set up backups** (Database, files)
4. **Configure SSL certificates**
5. **Set up custom domain**
6. **Configure CI/CD pipeline**
7. **Set up staging environment**

---

**🎉 Congratulations! Your Prompt Image Generator is now deployed and ready to use!**

For questions or issues, check the troubleshooting section or create an issue in the repository.
