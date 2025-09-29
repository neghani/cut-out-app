# Getting Started - Prompt Image Generator

## 🚀 Quick Start (5 minutes)

### 1. Run the Setup Script
```bash
npm run start:setup
```

This will:
- Install all dependencies
- Create environment files
- Set up the project structure

### 2. Configure Environment Variables

#### Backend Configuration (`backend/.env`)
```bash
# Required - Get these from Google Cloud Console
GEMINI_API_KEY=your_gemini_api_key_here
GOOGLE_CLIENT_ID=your_google_client_id_here
GOOGLE_CLIENT_SECRET=your_google_client_secret_here

# Required - Get these from Cloudinary
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

# Database (use MongoDB Atlas for production)
MONGODB_URI=mongodb://localhost:27017/prompt-image-generator

# Optional - JWT Secret (generate a secure one)
JWT_SECRET=your_super_secret_jwt_key_change_in_production
```

#### Frontend Configuration (`frontend/.env.local`)
```bash
# API URL (should match your backend)
VITE_API_URL=http://localhost:5000/api

# Google OAuth (same as backend)
VITE_GOOGLE_CLIENT_ID=your_google_client_id_here
```

### 3. Start Development
```bash
# Start both frontend and backend
npm run dev

# Or start individually
npm run dev:backend   # Backend on http://localhost:5000
npm run dev:frontend  # Frontend on http://localhost:3000
```

### 4. Test Your Setup
```bash
# Run the test script
npm run test:setup
```

## 🔧 External Services Setup

### Google Cloud Console (Required)
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable the **Generative AI API** (Gemini)
4. Create credentials (API Key)
5. Copy the API key to `backend/.env`

### Cloudinary (Required)
1. Sign up at [Cloudinary](https://cloudinary.com/)
2. Go to Dashboard
3. Copy your credentials to `backend/.env`:
   - Cloud Name
   - API Key
   - API Secret

### MongoDB (Required)
Choose one option:

#### Option A: Local MongoDB
```bash
# Install MongoDB locally
brew install mongodb-community  # macOS
# or
sudo apt-get install mongodb    # Ubuntu

# Start MongoDB
brew services start mongodb-community  # macOS
# or
sudo systemctl start mongod            # Ubuntu
```

#### Option B: MongoDB Atlas (Recommended)
1. Go to [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a free cluster
3. Get your connection string
4. Update `MONGODB_URI` in `backend/.env`

## 🧪 Testing the Application

### 1. Health Check
```bash
# Test backend
curl http://localhost:5000/health

# Test frontend
curl http://localhost:3000
```

### 2. Generate Your First Image
1. Open http://localhost:3000
2. Enter a prompt: "A beautiful sunset over mountains"
3. Click "Generate Image"
4. Wait for the image to be generated

### 3. Check Logs
```bash
# Backend logs
cd backend && npm run dev

# Frontend logs
cd frontend && npm run dev
```

## 🐛 Troubleshooting

### Common Issues

#### 1. CORS Errors
- Check `CORS_ORIGIN` in `backend/.env`
- Ensure frontend URL is whitelisted

#### 2. Database Connection
- Verify MongoDB is running
- Check `MONGODB_URI` in `backend/.env`

#### 3. API Errors
- Check Google Gemini API key
- Verify Cloudinary credentials
- Check rate limits

#### 4. Port Already in Use
```bash
# Kill processes on ports 3000 and 5000
lsof -ti:3000 | xargs kill -9
lsof -ti:5000 | xargs kill -9
```

### Debug Mode
```bash
# Backend debug
DEBUG=app:* npm run dev:backend

# Frontend debug
VITE_DEBUG=true npm run dev:frontend
```

## 📁 Project Structure

```
prompt-image-generator-gemini/
├── backend/                 # Express API server
│   ├── src/
│   │   ├── controllers/    # API endpoints
│   │   ├── services/       # Business logic
│   │   ├── middleware/     # Express middleware
│   │   └── routes/         # API routes
│   └── package.json
├── frontend/               # React application
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── pages/          # Page components
│   │   ├── services/       # API services
│   │   └── store/          # State management
│   └── package.json
├── docs/                   # Documentation
├── scripts/                # Utility scripts
└── docker-compose.yml      # Docker setup
```

## 🎯 Next Steps

1. **Test the basic flow** - Generate an image with a prompt
2. **Explore the code** - Check out the component structure
3. **Customize prompts** - Modify the prompt templates
4. **Add features** - Implement new functionality
5. **Deploy** - Follow the deployment guide

## 📚 Documentation

- **Full Documentation**: `docs/README.md`
- **Implementation Plan**: `docs/IMPLEMENTATION_PLAN.md`
- **Technical Specs**: `docs/TECHNICAL_SPECIFICATIONS.md`
- **Development Guide**: `docs/DEVELOPMENT_GUIDE.md`
- **API Reference**: `docs/API_REFERENCE.md`
- **TODO Tracker**: `docs/TODO_TRACKER.md`

## 🆘 Getting Help

1. **Check the logs** for error messages
2. **Review the documentation** in the `docs/` folder
3. **Search for similar issues** online
4. **Ask in the community** or create an issue

## 🎉 Success!

If everything is working, you should see:
- ✅ Backend running on http://localhost:5000
- ✅ Frontend running on http://localhost:3000
- ✅ Health checks passing
- ✅ Image generation working

Happy coding! 🚀
