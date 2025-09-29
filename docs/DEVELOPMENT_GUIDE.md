# Development Guide

## Getting Started

### Prerequisites
- Node.js 18+ and npm
- MongoDB (local or Atlas)
- Google Cloud Console account
- Cloudinary account
- Git

### Initial Setup

1. **Clone and Install Dependencies**
```bash
git clone <repository-url>
cd prompt-image-generator-gemini
npm run install:all
```

2. **Environment Setup**
```bash
# Backend environment
cp backend/.env.example backend/.env
# Edit backend/.env with your credentials

# Frontend environment
cp frontend/.env.example frontend/.env.local
# Edit frontend/.env.local with your credentials
```

3. **Database Setup**
```bash
# Start MongoDB locally
mongod

# Or use MongoDB Atlas (recommended for production)
# Update MONGODB_URI in backend/.env
```

4. **Start Development Servers**
```bash
# Start both frontend and backend
npm run dev

# Or start individually
npm run dev:frontend
npm run dev:backend
```

## Project Structure

### Frontend Structure
```
frontend/
├── public/
│   ├── index.html
│   └── manifest.json
├── src/
│   ├── components/
│   │   ├── ui/                 # Reusable UI components
│   │   │   ├── Button.tsx
│   │   │   ├── Modal.tsx
│   │   │   ├── Input.tsx
│   │   │   └── LoadingSpinner.tsx
│   │   ├── cutout/             # Cutout-specific components
│   │   │   ├── CutoutCard.tsx
│   │   │   ├── SwipeContainer.tsx
│   │   │   ├── CutoutActions.tsx
│   │   │   └── CutoutModal.tsx
│   │   ├── auth/               # Authentication components
│   │   │   ├── LoginButton.tsx
│   │   │   ├── UserProfile.tsx
│   │   │   └── AuthGuard.tsx
│   │   └── layout/             # Layout components
│   │       ├── Header.tsx
│   │       ├── Navigation.tsx
│   │       └── Footer.tsx
│   ├── pages/
│   │   ├── Home.tsx            # Main swipe interface
│   │   ├── Profile.tsx         # User profile page
│   │   ├── Create.tsx          # Create cutout page
│   │   ├── Discover.tsx        # Discover cutouts page
│   │   └── Settings.tsx        # User settings
│   ├── hooks/
│   │   ├── useAuth.ts          # Authentication hook
│   │   ├── useCutouts.ts       # Cutout management hook
│   │   ├── useSwipe.ts         # Swipe gesture hook
│   │   ├── useApi.ts           # API hook
│   │   └── useLocalStorage.ts  # Local storage hook
│   ├── store/
│   │   ├── authStore.ts        # Authentication state
│   │   ├── cutoutStore.ts      # Cutout state
│   │   ├── uiStore.ts          # UI state
│   │   └── index.ts            # Store exports
│   ├── services/
│   │   ├── api.ts              # API client
│   │   ├── auth.ts             # Auth service
│   │   ├── cutout.ts           # Cutout service
│   │   └── upload.ts           # File upload service
│   ├── utils/
│   │   ├── constants.ts        # App constants
│   │   ├── helpers.ts          # Utility functions
│   │   ├── validation.ts       # Input validation
│   │   └── formatters.ts       # Data formatters
│   ├── types/
│   │   ├── auth.ts             # Auth types
│   │   ├── cutout.ts           # Cutout types
│   │   ├── api.ts              # API types
│   │   └── common.ts           # Common types
│   ├── styles/
│   │   ├── globals.css         # Global styles
│   │   ├── components.css      # Component styles
│   │   └── utilities.css       # Utility classes
│   ├── App.tsx
│   ├── index.tsx
│   └── setupTests.ts
├── package.json
└── tailwind.config.js
```

### Backend Structure
```
backend/
├── src/
│   ├── controllers/
│   │   ├── authController.ts   # Authentication endpoints
│   │   ├── cutoutController.ts # Cutout CRUD endpoints
│   │   ├── generateController.ts # Image generation endpoints
│   │   └── userController.ts   # User management endpoints
│   ├── models/
│   │   ├── User.ts             # User schema
│   │   ├── Cutout.ts           # Cutout schema
│   │   ├── Generation.ts       # Generation tracking schema
│   │   └── index.ts            # Model exports
│   ├── services/
│   │   ├── geminiService.ts    # Google Gemini integration
│   │   ├── cloudinaryService.ts # Image storage service
│   │   ├── authService.ts      # Authentication service
│   │   ├── emailService.ts     # Email notifications
│   │   └── analyticsService.ts # Analytics tracking
│   ├── middleware/
│   │   ├── auth.ts             # JWT authentication
│   │   ├── validation.ts       # Request validation
│   │   ├── errorHandler.ts     # Error handling
│   │   ├── rateLimiter.ts      # Rate limiting
│   │   └── cors.ts             # CORS configuration
│   ├── routes/
│   │   ├── auth.ts             # Auth routes
│   │   ├── cutouts.ts          # Cutout routes
│   │   ├── generate.ts         # Generation routes
│   │   ├── users.ts            # User routes
│   │   └── index.ts            # Route exports
│   ├── utils/
│   │   ├── logger.ts           # Logging utility
│   │   ├── helpers.ts          # Helper functions
│   │   ├── validators.ts       # Input validators
│   │   └── constants.ts        # Backend constants
│   ├── config/
│   │   ├── database.ts         # Database configuration
│   │   ├── redis.ts            # Redis configuration
│   │   └── cloudinary.ts       # Cloudinary configuration
│   ├── types/
│   │   ├── auth.ts             # Auth types
│   │   ├── cutout.ts           # Cutout types
│   │   ├── api.ts              # API types
│   │   └── common.ts           # Common types
│   ├── app.ts                  # Express app setup
│   └── server.ts               # Server entry point
├── tests/
│   ├── unit/                   # Unit tests
│   ├── integration/            # Integration tests
│   └── fixtures/               # Test data
├── package.json
└── tsconfig.json
```

## Development Workflow

### 1. Feature Development

1. **Create Feature Branch**
```bash
git checkout -b feature/cutout-swipe-interface
```

2. **Implement Feature**
   - Write components in `frontend/src/components/`
   - Add API endpoints in `backend/src/controllers/`
   - Update types in `shared/types/`
   - Add tests for new functionality

3. **Test Feature**
```bash
# Run frontend tests
npm run test:frontend

# Run backend tests
npm run test:backend

# Run all tests
npm run test
```

4. **Commit Changes**
```bash
git add .
git commit -m "feat: implement cutout swipe interface"
```

### 2. Code Style Guidelines

#### TypeScript
- Use strict TypeScript configuration
- Define interfaces for all data structures
- Use type guards for runtime type checking
- Prefer `interface` over `type` for object shapes

#### React Components
- Use functional components with hooks
- Implement proper prop types
- Use React.memo for performance optimization
- Follow single responsibility principle

#### Backend
- Use async/await for asynchronous operations
- Implement proper error handling
- Use dependency injection for services
- Follow RESTful API conventions

### 3. Testing Strategy

#### Frontend Testing
```typescript
// Component testing with React Testing Library
import { render, screen, fireEvent } from '@testing-library/react';
import { CutoutCard } from '../CutoutCard';

describe('CutoutCard', () => {
  it('renders cutout information correctly', () => {
    const mockCutout = {
      id: '1',
      title: 'Test Cutout',
      prompt: 'A beautiful landscape',
      generatedImageUrl: 'https://example.com/image.jpg'
    };
    
    render(<CutoutCard cutout={mockCutout} />);
    
    expect(screen.getByText('Test Cutout')).toBeInTheDocument();
    expect(screen.getByText('A beautiful landscape')).toBeInTheDocument();
  });
});
```

#### Backend Testing
```typescript
// API endpoint testing with Jest
import request from 'supertest';
import { app } from '../app';

describe('POST /api/cutouts', () => {
  it('creates a new cutout', async () => {
    const cutoutData = {
      title: 'Test Cutout',
      prompt: 'A beautiful landscape',
      tags: ['landscape', 'nature']
    };
    
    const response = await request(app)
      .post('/api/cutouts')
      .set('Authorization', 'Bearer valid-token')
      .send(cutoutData)
      .expect(201);
    
    expect(response.body.success).toBe(true);
    expect(response.body.data.title).toBe('Test Cutout');
  });
});
```

### 4. Environment Configuration

#### Development Environment
```bash
# Backend .env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/prompt-image-generator-dev
GOOGLE_CLIENT_ID=your-dev-client-id
GOOGLE_CLIENT_SECRET=your-dev-client-secret
GEMINI_API_KEY=your-gemini-api-key
CLOUDINARY_CLOUD_NAME=your-cloudinary-name
CLOUDINARY_API_KEY=your-cloudinary-key
CLOUDINARY_API_SECRET=your-cloudinary-secret
JWT_SECRET=your-jwt-secret
REDIS_URL=redis://localhost:6379
```

#### Production Environment
```bash
# Backend .env
NODE_ENV=production
PORT=5000
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/prompt-image-generator
GOOGLE_CLIENT_ID=your-prod-client-id
GOOGLE_CLIENT_SECRET=your-prod-client-secret
GEMINI_API_KEY=your-gemini-api-key
CLOUDINARY_CLOUD_NAME=your-cloudinary-name
CLOUDINARY_API_KEY=your-cloudinary-key
CLOUDINARY_API_SECRET=your-cloudinary-secret
JWT_SECRET=your-secure-jwt-secret
REDIS_URL=redis://your-redis-instance:6379
```

## API Development

### 1. Creating New Endpoints

1. **Define Route**
```typescript
// backend/src/routes/cutouts.ts
import { Router } from 'express';
import { cutoutController } from '../controllers/cutoutController';

const router = Router();

router.get('/', cutoutController.getAllCutouts);
router.post('/', cutoutController.createCutout);
router.get('/:id', cutoutController.getCutoutById);
router.put('/:id', cutoutController.updateCutout);
router.delete('/:id', cutoutController.deleteCutout);

export default router;
```

2. **Implement Controller**
```typescript
// backend/src/controllers/cutoutController.ts
import { Request, Response } from 'express';
import { cutoutService } from '../services/cutoutService';

export const cutoutController = {
  async getAllCutouts(req: Request, res: Response) {
    try {
      const { page = 1, limit = 10 } = req.query;
      const cutouts = await cutoutService.getAllCutouts(
        Number(page),
        Number(limit)
      );
      res.json({ success: true, data: cutouts });
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  }
};
```

3. **Add Service Logic**
```typescript
// backend/src/services/cutoutService.ts
import { Cutout } from '../models/Cutout';

export const cutoutService = {
  async getAllCutouts(page: number, limit: number) {
    const skip = (page - 1) * limit;
    const cutouts = await Cutout.find()
      .populate('userId', 'name profilePicture')
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });
    
    const total = await Cutout.countDocuments();
    
    return {
      cutouts,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    };
  }
};
```

### 2. Frontend API Integration

1. **Create API Service**
```typescript
// frontend/src/services/cutout.ts
import { apiClient } from './api';

export const cutoutService = {
  async getAllCutouts(page = 1, limit = 10) {
    const response = await apiClient.get('/cutouts', {
      params: { page, limit }
    });
    return response.data;
  },
  
  async createCutout(cutoutData: CreateCutoutRequest) {
    const response = await apiClient.post('/cutouts', cutoutData);
    return response.data;
  }
};
```

2. **Use in Component**
```typescript
// frontend/src/hooks/useCutouts.ts
import { useState, useEffect } from 'react';
import { cutoutService } from '../services/cutout';

export const useCutouts = () => {
  const [cutouts, setCutouts] = useState([]);
  const [loading, setLoading] = useState(false);
  
  const loadCutouts = async (page = 1) => {
    setLoading(true);
    try {
      const response = await cutoutService.getAllCutouts(page);
      setCutouts(response.data.cutouts);
    } catch (error) {
      console.error('Failed to load cutouts:', error);
    } finally {
      setLoading(false);
    }
  };
  
  useEffect(() => {
    loadCutouts();
  }, []);
  
  return { cutouts, loading, loadCutouts };
};
```

## Deployment

### 1. Local Testing

```bash
# Start all services
npm run dev

# Test API endpoints
curl http://localhost:5000/api/health

# Test frontend
open http://localhost:3000
```

### 2. Production Deployment

1. **Build Applications**
```bash
# Build frontend
npm run build:frontend

# Build backend
npm run build:backend
```

2. **Deploy to Cloud**
```bash
# Deploy backend to Heroku/Railway
npm run deploy:backend

# Deploy frontend to Vercel/Netlify
npm run deploy:frontend
```

### 3. Environment Variables

Set up environment variables in your deployment platform:
- MongoDB connection string
- Google OAuth credentials
- Gemini API key
- Cloudinary credentials
- JWT secret

## Troubleshooting

### Common Issues

1. **CORS Errors**
   - Check CORS configuration in backend
   - Ensure frontend URL is whitelisted

2. **Authentication Issues**
   - Verify Google OAuth credentials
   - Check JWT token expiration
   - Ensure proper token storage

3. **Image Generation Failures**
   - Check Gemini API key and quotas
   - Verify prompt formatting
   - Check network connectivity

4. **Database Connection Issues**
   - Verify MongoDB connection string
   - Check network access
   - Ensure database is running

### Debug Mode

Enable debug mode for detailed logging:
```bash
# Backend
DEBUG=app:* npm run dev:backend

# Frontend
REACT_APP_DEBUG=true npm run dev:frontend
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

### Pull Request Guidelines

- Include description of changes
- Add tests for new functionality
- Update documentation if needed
- Ensure all tests pass
- Follow code style guidelines
