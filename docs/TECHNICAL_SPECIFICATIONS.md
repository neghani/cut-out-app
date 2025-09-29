# Technical Specifications

## System Architecture

### Frontend Architecture
```
┌─────────────────────────────────────────────────────────────┐
│                    React Frontend                          │
├─────────────────────────────────────────────────────────────┤
│  Components Layer                                          │
│  ├── UI Components (Button, Modal, Input)                 │
│  ├── Cutout Components (CutoutCard, SwipeContainer)       │
│  └── Auth Components (Login, Profile)                     │
├─────────────────────────────────────────────────────────────┤
│  State Management (Zustand)                               │
│  ├── Auth Store (user, token, permissions)               │
│  ├── Cutout Store (cutouts, currentIndex, loading)       │
│  └── UI Store (theme, modals, notifications)             │
├─────────────────────────────────────────────────────────────┤
│  Services Layer                                            │
│  ├── API Client (axios with interceptors)                │
│  ├── Auth Service (Google OAuth)                         │
│  └── Cutout Service (CRUD operations)                    │
├─────────────────────────────────────────────────────────────┤
│  Hooks Layer                                               │
│  ├── useAuth (authentication logic)                      │
│  ├── useCutouts (cutout management)                      │
│  └── useSwipe (gesture handling)                         │
└─────────────────────────────────────────────────────────────┘
```

### Backend Architecture
```
┌─────────────────────────────────────────────────────────────┐
│                    Express Backend                         │
├─────────────────────────────────────────────────────────────┤
│  Controllers Layer                                        │
│  ├── Auth Controller (login, logout, refresh)            │
│  ├── Cutout Controller (CRUD operations)                 │
│  └── Generate Controller (image generation)              │
├─────────────────────────────────────────────────────────────┤
│  Services Layer                                            │
│  ├── Gemini Service (AI image generation)                │
│  ├── Cloudinary Service (image storage)                  │
│  └── Auth Service (JWT, OAuth)                           │
├─────────────────────────────────────────────────────────────┤
│  Middleware Layer                                          │
│  ├── Authentication (JWT verification)                   │
│  ├── Validation (request validation)                     │
│  └── Error Handling (centralized errors)                 │
├─────────────────────────────────────────────────────────────┤
│  Data Layer                                                │
│  ├── MongoDB (user data, cutouts)                        │
│  └── Cloudinary (image storage)                          │
└─────────────────────────────────────────────────────────────┘
```

## API Specifications

### Authentication Endpoints

#### POST /api/auth/google
**Description**: Authenticate user with Google OAuth
**Request Body**:
```json
{
  "idToken": "string",
  "accessToken": "string"
}
```
**Response**:
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "string",
      "email": "string",
      "name": "string",
      "profilePicture": "string"
    },
    "tokens": {
      "accessToken": "string",
      "refreshToken": "string"
    }
  }
}
```

#### POST /api/auth/refresh
**Description**: Refresh access token
**Request Body**:
```json
{
  "refreshToken": "string"
}
```

#### POST /api/auth/logout
**Description**: Logout user and invalidate tokens
**Headers**: `Authorization: Bearer <token>`

### Cutout Endpoints

#### GET /api/cutouts
**Description**: Get paginated list of cutouts
**Query Parameters**:
- `page`: number (default: 1)
- `limit`: number (default: 10)
- `userId`: string (optional, filter by user)
- `tags`: string[] (optional, filter by tags)

**Response**:
```json
{
  "success": true,
  "data": {
    "cutouts": [
      {
        "id": "string",
        "title": "string",
        "prompt": "string",
        "generatedImageUrl": "string",
        "baseImageUrl": "string",
        "tags": ["string"],
        "likes": 0,
        "shares": 0,
        "createdAt": "2024-01-01T00:00:00Z",
        "user": {
          "id": "string",
          "name": "string",
          "profilePicture": "string"
        }
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 100,
      "pages": 10
    }
  }
}
```

#### POST /api/cutouts
**Description**: Create new cutout
**Headers**: `Authorization: Bearer <token>`
**Request Body**:
```json
{
  "title": "string",
  "prompt": "string",
  "baseImageUrl": "string",
  "tags": ["string"],
  "isPublic": true
}
```

#### GET /api/cutouts/:id
**Description**: Get specific cutout by ID
**Response**:
```json
{
  "success": true,
  "data": {
    "id": "string",
    "title": "string",
    "prompt": "string",
    "generatedImageUrl": "string",
    "baseImageUrl": "string",
    "tags": ["string"],
    "likes": 0,
    "shares": 0,
    "createdAt": "2024-01-01T00:00:00Z",
    "user": {
      "id": "string",
      "name": "string",
      "profilePicture": "string"
    }
  }
}
```

### Image Generation Endpoints

#### POST /api/generate
**Description**: Generate image from prompt
**Headers**: `Authorization: Bearer <token>`
**Request Body**:
```json
{
  "prompt": "string",
  "baseImageUrl": "string",
  "style": "string",
  "quality": "standard" | "high"
}
```
**Response**:
```json
{
  "success": true,
  "data": {
    "imageUrl": "string",
    "cloudinaryPublicId": "string",
    "generationId": "string",
    "cost": 0.01
  }
}
```

#### POST /api/generate/variation
**Description**: Generate variation of existing image
**Headers**: `Authorization: Bearer <token>`
**Request Body**:
```json
{
  "imageUrl": "string",
  "prompt": "string",
  "variationStrength": 0.5
}
```

## Database Schema

### User Collection
```typescript
interface User {
  _id: ObjectId;
  googleId: string;
  email: string;
  name: string;
  profilePicture?: string;
  preferences: {
    theme: 'light' | 'dark';
    notifications: boolean;
  };
  stats: {
    totalGenerations: number;
    totalLikes: number;
    totalShares: number;
  };
  subscription: {
    plan: 'free' | 'premium';
    monthlyLimit: number;
    usedThisMonth: number;
  };
  createdAt: Date;
  updatedAt: Date;
}
```

### Cutout Collection
```typescript
interface Cutout {
  _id: ObjectId;
  userId: ObjectId;
  title: string;
  prompt: string;
  baseImageUrl?: string;
  generatedImageUrl: string;
  cloudinaryPublicId: string;
  tags: string[];
  isPublic: boolean;
  engagement: {
    likes: number;
    shares: number;
    views: number;
  };
  metadata: {
    generationTime: number;
    model: string;
    cost: number;
  };
  createdAt: Date;
  updatedAt: Date;
}
```

### Generation Collection
```typescript
interface Generation {
  _id: ObjectId;
  userId: ObjectId;
  cutoutId?: ObjectId;
  prompt: string;
  baseImageUrl?: string;
  generatedImageUrl: string;
  model: string;
  cost: number;
  status: 'pending' | 'completed' | 'failed';
  error?: string;
  metadata: {
    generationTime: number;
    imageSize: number;
    quality: string;
  };
  createdAt: Date;
  completedAt?: Date;
}
```

## Frontend Component Specifications

### SwipeContainer Component
```typescript
interface SwipeContainerProps {
  cutouts: Cutout[];
  onSwipeUp: (cutout: Cutout) => void;
  onSwipeDown: (cutout: Cutout) => void;
  onLike: (cutoutId: string) => void;
  onShare: (cutoutId: string) => void;
  onGenerate: (cutout: Cutout) => void;
}

interface SwipeContainerState {
  currentIndex: number;
  isTransitioning: boolean;
  direction: 'up' | 'down' | null;
}
```

### CutoutCard Component
```typescript
interface CutoutCardProps {
  cutout: Cutout;
  isActive: boolean;
  onLike: () => void;
  onShare: () => void;
  onGenerate: () => void;
  onUserClick: (userId: string) => void;
}

interface CutoutCardState {
  isLiked: boolean;
  isGenerating: boolean;
  showActions: boolean;
}
```

## State Management

### Auth Store (Zustand)
```typescript
interface AuthStore {
  user: User | null;
  tokens: {
    accessToken: string | null;
    refreshToken: string | null;
  };
  isAuthenticated: boolean;
  isLoading: boolean;
  
  // Actions
  login: (user: User, tokens: Tokens) => void;
  logout: () => void;
  updateUser: (user: Partial<User>) => void;
  refreshTokens: () => Promise<void>;
}
```

### Cutout Store (Zustand)
```typescript
interface CutoutStore {
  cutouts: Cutout[];
  currentIndex: number;
  isLoading: boolean;
  hasMore: boolean;
  error: string | null;
  
  // Actions
  loadCutouts: (page?: number) => Promise<void>;
  addCutout: (cutout: Cutout) => void;
  updateCutout: (id: string, updates: Partial<Cutout>) => void;
  deleteCutout: (id: string) => void;
  nextCutout: () => void;
  previousCutout: () => void;
  likeCutout: (id: string) => Promise<void>;
  shareCutout: (id: string) => Promise<void>;
}
```

## Security Specifications

### Authentication Flow
1. User clicks "Login with Google"
2. Frontend redirects to Google OAuth consent screen
3. Google returns authorization code
4. Frontend sends code to backend
5. Backend exchanges code for access token
6. Backend fetches user info from Google
7. Backend creates/updates user in database
8. Backend returns JWT tokens to frontend
9. Frontend stores tokens and user info

### JWT Token Structure
```typescript
interface JWTPayload {
  userId: string;
  email: string;
  iat: number;
  exp: number;
  type: 'access' | 'refresh';
}
```

### Rate Limiting
- **Image Generation**: 10 requests per minute per user
- **API Calls**: 100 requests per minute per user
- **Authentication**: 5 attempts per minute per IP

### Input Validation
- **Prompts**: Max 500 characters, no malicious content
- **Images**: Max 10MB, allowed formats: JPG, PNG, WebP
- **Titles**: Max 100 characters, no special characters
- **Tags**: Max 10 tags, 20 characters each

## Performance Specifications

### Frontend Performance
- **First Contentful Paint**: < 1.5s
- **Largest Contentful Paint**: < 2.5s
- **Cumulative Layout Shift**: < 0.1
- **Time to Interactive**: < 3.5s

### Backend Performance
- **API Response Time**: < 200ms (95th percentile)
- **Image Generation Time**: < 30s (95th percentile)
- **Database Query Time**: < 100ms (95th percentile)

### Caching Strategy
- **Static Assets**: 1 year (CDN)
- **API Responses**: 5 minutes (Redis)
- **User Data**: 1 hour (Memory)
- **Generated Images**: 1 year (Cloudinary)

## Error Handling

### Frontend Error Types
```typescript
interface AppError {
  type: 'network' | 'validation' | 'authentication' | 'generation' | 'unknown';
  message: string;
  code?: string;
  details?: any;
}
```

### Backend Error Responses
```json
{
  "success": false,
  "error": {
    "type": "VALIDATION_ERROR",
    "message": "Invalid input data",
    "code": "INVALID_INPUT",
    "details": {
      "field": "prompt",
      "reason": "Prompt is required"
    }
  }
}
```

## Monitoring & Analytics

### Key Metrics
- **User Metrics**: DAU, MAU, retention rate
- **Engagement**: Cutouts generated, likes, shares
- **Performance**: API response times, error rates
- **Business**: Cost per generation, revenue per user

### Logging
- **Frontend**: User actions, errors, performance metrics
- **Backend**: API requests, errors, generation costs
- **Database**: Query performance, connection issues

### Alerts
- **High Error Rate**: > 5% error rate for 5 minutes
- **High Response Time**: > 1s average response time
- **High Cost**: > $100/day in generation costs
- **Database Issues**: Connection failures or slow queries
