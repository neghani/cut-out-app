# 🚀 Quick Start Guide

Get the Prompt Image Generator running in 5 minutes!

## Prerequisites
- Node.js 18+ 
- npm 8+

## 1. Clone and Install
```bash
git clone <your-repo-url>
cd prompt-image-generator-gemini
npm run install:all
```

## 2. Set Up Environment
```bash
npm run setup:env
```

## 3. Start Development
```bash
npm run dev
```

## 4. Open Your Browser
Visit: **http://localhost:3000** (or http://localhost:3001 if port 3000 is busy)

## ✅ That's it!

Your app is now running with:
- ✅ Backend API on http://localhost:5000
- ✅ Frontend on http://localhost:3000
- ✅ Instagram-like swipe interface
- ✅ Mock image generation
- ✅ Sample cutouts to browse

## 🎮 Try These Features

1. **Browse Cutouts**: Swipe up/down or use arrow keys
2. **Like/Share**: Click the heart or share buttons
3. **Generate Images**: Click the generate button (mock mode)
4. **Responsive Design**: Try on mobile or resize window

## 🔧 Troubleshooting

### Backend won't start?
```bash
cd backend
npm install
npm run dev
```

### Frontend won't start?
```bash
cd frontend
npm install
npm run dev
```

### Port already in use?
```bash
# Kill processes on ports 3000 and 5000
lsof -ti:3000 | xargs kill -9
lsof -ti:5000 | xargs kill -9
```

## 📚 Next Steps

- **Deploy to Cloud**: See [Deployment Guide](docs/DEPLOYMENT_GUIDE.md)
- **Add Real APIs**: Configure Google Gemini and Cloudinary
- **Enable Auth**: Set up Google OAuth
- **Customize**: Modify cutouts and styling

## 🆘 Need Help?

1. Check the [Deployment Guide](docs/DEPLOYMENT_GUIDE.md)
2. Review [Technical Specs](docs/TECHNICAL_SPECIFICATIONS.md)
3. Check the [TODO Tracker](docs/TODO_TRACKER.md)

---

**Happy coding! 🎉**
