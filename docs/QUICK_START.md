# Quick Start Guide

## Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js 18+** and npm
- **MongoDB** (local installation or MongoDB Atlas account)
- **Google Cloud Console** account
- **Cloudinary** account

## 1. Clone and Setup

```bash
# Clone the repository
git clone <your-repo-url>
cd prompt-image-generator-gemini

# Install all dependencies
npm run install:all

# Copy environment files
npm run setup:env
```

## 2. Google Cloud Setup

### 2.1 Enable Gemini API
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable the **Generative AI API** (Gemini)
4. Create credentials (API Key)
5. Copy the API key for later use

### 2.2 Setup OAuth 2.0
1. Go to **APIs & Services > Credentials**
2. Click **Create Credentials > OAuth 2.0 Client ID**
3. Choose **Web application**
4. Add authorized redirect URIs:
   - `http://localhost:3000` (development)
   - `http://localhost:5000/api/auth/google/callback` (backend)
5. Copy Client ID and Client Secret

## 3. Cloudinary Setup

1. Sign up at [Cloudinary](https://cloudinary.com/)
2. Go to **Dashboard**
3. Copy your:
   - Cloud Name
   - API Key
   - API Secret

## 4. Environment Configuration

### 4.1 Backend Environment
Edit `backend/.env`:
```bash
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/prompt-image-generator
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
GEMINI_API_KEY=your_gemini_api_key
CLOUDINARY_CLOUD_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_key
CLOUDINARY_API_SECRET=your_cloudinary_secret
JWT_SECRET=your_super_secret_jwt_key
```

### 4.2 Frontend Environment
Edit `frontend/.env.local`:
```bash
REACT_APP_API_URL=http://localhost:5000
REACT_APP_GOOGLE_CLIENT_ID=your_google_client_id
```

## 5. Database Setup

### Option A: Local MongoDB
```bash
# Install MongoDB (macOS with Homebrew)
brew install mongodb-community

# Start MongoDB
brew services start mongodb-community

# Or start manually
mongod --config /usr/local/etc/mongod.conf
```

### Option B: MongoDB Atlas (Recommended)
1. Go to [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a free cluster
3. Get your connection string
4. Update `MONGODB_URI` in `backend/.env`

## 6. Start Development

```bash
# Start both frontend and backend
npm run dev

# Or start individually
npm run dev:frontend  # Frontend on http://localhost:3000
npm run dev:backend   # Backend on http://localhost:5000
```

## 7. Test the Application

1. **Open Frontend**: http://localhost:3000
2. **Test API**: http://localhost:5000/api/health
3. **Login with Google**: Click the login button
4. **Create a Cutout**: Use the create button
5. **Swipe Interface**: Navigate through cutouts

## 8. First Cutout Creation

1. Click **"Create Cutout"** button
2. Enter a prompt: "A beautiful sunset over mountains"
3. Add tags: "sunset", "mountains", "nature"
4. Click **"Generate"**
5. Wait for image generation (30-60 seconds)
6. Your cutout will appear in the feed!

## Troubleshooting

### Common Issues

#### 1. CORS Errors
```bash
# Check if backend is running
curl http://localhost:5000/api/health

# Verify CORS_ORIGIN in backend/.env
CORS_ORIGIN=http://localhost:3000
```

#### 2. Google OAuth Issues
- Verify redirect URIs in Google Cloud Console
- Check Client ID matches in both frontend and backend
- Ensure OAuth consent screen is configured

#### 3. Gemini API Errors
- Verify API key is correct
- Check if Gemini API is enabled
- Ensure you have API quota remaining

#### 4. Database Connection
```bash
# Test MongoDB connection
mongosh mongodb://localhost:27017/prompt-image-generator

# Check if database exists
show dbs
use prompt_image_generator
show collections
```

#### 5. Image Upload Issues
- Verify Cloudinary credentials
- Check file size limits (10MB max)
- Ensure supported formats: JPG, PNG, WebP

### Debug Mode

Enable debug logging:
```bash
# Backend debug
DEBUG=app:* npm run dev:backend

# Frontend debug
REACT_APP_DEBUG=true npm run dev:frontend
```

### Reset Everything

```bash
# Clean install
npm run clean
npm run install:all

# Reset database (local MongoDB)
mongosh
use prompt_image_generator
db.dropDatabase()
```

## Next Steps

1. **Explore the Code**: Check out the component structure
2. **Customize Prompts**: Modify the prompt templates
3. **Add Features**: Implement new functionality
4. **Deploy**: Follow the deployment guide

## Getting Help

- **Documentation**: Check the `/docs` folder
- **Issues**: Create a GitHub issue
- **Discord**: Join our community server
- **Email**: Contact support

## Development Tips

1. **Hot Reload**: Both frontend and backend support hot reload
2. **API Testing**: Use Postman or curl to test endpoints
3. **Database**: Use MongoDB Compass for visual database management
4. **Logs**: Check console logs for debugging
5. **Network**: Use browser dev tools to inspect API calls

Happy coding! 🚀
