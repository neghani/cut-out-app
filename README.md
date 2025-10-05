# Prompt Image Generator with Gemini

An Instagram-like app for generating and sharing AI-generated images using Google Gemini Nano Bana model.

## Project Overview

This application allows users to:
- Browse through "Cutouts" (AI-generated images with prompts) in an Instagram Reels-like interface
- Generate their own versions of cutouts using prompts and base images
- Share generated cutouts with Instagram integration
- Authenticate using Google OAuth

## Architecture

### Frontend
- **Framework**: React with TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **UI Components**: Custom components with swipe gestures
- **Authentication**: Google OAuth 2.0

### Backend
- **Framework**: Node.js with Express
- **Database**: MongoDB (for user data and cutouts)
- **File Storage**: Cloudinary (for image hosting)
- **AI Integration**: Google Gemini API
- **Authentication**: Google OAuth 2.0

### Key Features
1. **Swipe Interface**: Instagram Reels-like vertical scrolling
2. **Image Generation**: Using Google Gemini Nano Bana model
3. **User Authentication**: Google OAuth integration
4. **Social Sharing**: Instagram post generation
5. **Cutout Management**: Create, browse, and share cutouts

## Project Structure

```
├── frontend/                 # React frontend application
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── pages/          # Main application pages
│   │   ├── hooks/          # Custom React hooks
│   │   ├── store/          # Zustand state management
│   │   ├── services/       # API services
│   │   └── utils/          # Utility functions
│   ├── public/             # Static assets
│   └── package.json
├── backend/                 # Node.js backend application
│   ├── src/
│   │   ├── controllers/    # Route controllers
│   │   ├── models/         # Database models
│   │   ├── services/       # Business logic
│   │   ├── middleware/     # Express middleware
│   │   └── routes/         # API routes
│   └── package.json
├── shared/                  # Shared types and utilities
├── docs/                   # Project documentation
└── docker-compose.yml      # Local development setup
```

## Development Phases

### Phase 1: Foundation Setup
- [x] Project structure setup
- [ ] Google Gemini API integration
- [ ] Basic React app with routing
- [ ] Express server setup
- [ ] MongoDB connection

### Phase 2: Core Features
- [ ] Instagram-like swipe interface
- [ ] Image generation with Gemini
- [ ] Cutout creation and management
- [ ] Basic user authentication

### Phase 3: Advanced Features
- [ ] Google OAuth integration
- [ ] Instagram sharing functionality
- [ ] User profile management
- [ ] Cutout discovery and search

### Phase 4: Production Ready
- [ ] Error handling and validation
- [ ] Performance optimization
- [ ] Security hardening
- [ ] Deployment configuration

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm 8+

### Local Development (5 minutes)
```bash
# 1. Clone and install
git clone <your-repo-url>
cd prompt-image-generator-gemini
npm run install:all

# 2. Set up environment
npm run setup:env

# 3. Start development
npm run dev

# 4. Open browser
# Visit: http://localhost:3000
```

**✅ That's it! Your app is running with mock data.**

### For Production Deployment
See the comprehensive [Deployment Guide](docs/DEPLOYMENT_GUIDE.md) for cloud deployment options.

### Optional Prerequisites (for full features)
- MongoDB (for data persistence)
- Google Cloud Console account (for Gemini API)
- Cloudinary account (for image storage)

## Environment Variables

### Backend (.env)
```
MONGODB_URI=mongodb://localhost:27017/prompt-image-generator
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
GEMINI_API_KEY=your_gemini_api_key
CLOUDINARY_CLOUD_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_key
CLOUDINARY_API_SECRET=your_cloudinary_secret
JWT_SECRET=your_jwt_secret
PORT=5000
```

### Frontend (.env.local)
```
REACT_APP_API_URL=http://localhost:5000
REACT_APP_GOOGLE_CLIENT_ID=your_google_client_id
```

## API Endpoints

### Authentication
- `POST /api/auth/google` - Google OAuth login
- `POST /api/auth/refresh` - Refresh access token
- `POST /api/auth/logout` - Logout user

### Cutouts
- `GET /api/cutouts` - Get all cutouts (paginated)
- `POST /api/cutouts` - Create new cutout
- `GET /api/cutouts/:id` - Get specific cutout
- `PUT /api/cutouts/:id` - Update cutout
- `DELETE /api/cutouts/:id` - Delete cutout

### Image Generation
- `POST /api/generate` - Generate image with prompt
- `POST /api/generate/variation` - Generate variation of existing image

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT License
