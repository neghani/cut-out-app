# API Reference

## Base URL
- **Development**: `http://localhost:5000/api`
- **Production**: `https://your-domain.com/api`

## Authentication

All protected endpoints require a Bearer token in the Authorization header:
```
Authorization: Bearer <your-jwt-token>
```

## Response Format

All API responses follow this format:
```json
{
  "success": true,
  "data": { ... },
  "message": "Optional message",
  "pagination": { ... } // For paginated responses
}
```

Error responses:
```json
{
  "success": false,
  "error": {
    "type": "ERROR_TYPE",
    "message": "Error description",
    "code": "ERROR_CODE",
    "details": { ... }
  }
}
```

## Authentication Endpoints

### POST /auth/google
Authenticate user with Google OAuth.

**Request Body:**
```json
{
  "idToken": "google_id_token",
  "accessToken": "google_access_token"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "user_id",
      "email": "user@example.com",
      "name": "User Name",
      "profilePicture": "https://example.com/photo.jpg"
    },
    "tokens": {
      "accessToken": "jwt_access_token",
      "refreshToken": "jwt_refresh_token"
    }
  }
}
```

### POST /auth/refresh
Refresh access token using refresh token.

**Request Body:**
```json
{
  "refreshToken": "jwt_refresh_token"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "accessToken": "new_jwt_access_token",
    "refreshToken": "new_jwt_refresh_token"
  }
}
```

### POST /auth/logout
Logout user and invalidate tokens.

**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
{
  "success": true,
  "message": "Logged out successfully"
}
```

## Cutout Endpoints

### GET /cutouts
Get paginated list of cutouts.

**Query Parameters:**
- `page` (number, optional): Page number (default: 1)
- `limit` (number, optional): Items per page (default: 10)
- `userId` (string, optional): Filter by user ID
- `tags` (string[], optional): Filter by tags
- `search` (string, optional): Search in title and prompt

**Response:**
```json
{
  "success": true,
  "data": {
    "cutouts": [
      {
        "id": "cutout_id",
        "title": "Beautiful Landscape",
        "prompt": "A serene mountain landscape at sunset",
        "generatedImageUrl": "https://res.cloudinary.com/image.jpg",
        "baseImageUrl": "https://res.cloudinary.com/base.jpg",
        "tags": ["landscape", "sunset", "mountains"],
        "isPublic": true,
        "engagement": {
          "likes": 42,
          "shares": 8,
          "views": 156
        },
        "createdAt": "2024-01-01T00:00:00Z",
        "user": {
          "id": "user_id",
          "name": "User Name",
          "profilePicture": "https://example.com/photo.jpg"
        }
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 100,
      "pages": 10,
      "hasNext": true,
      "hasPrev": false
    }
  }
}
```

### POST /cutouts
Create a new cutout.

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "title": "My Amazing Cutout",
  "prompt": "A futuristic cityscape at night",
  "baseImageUrl": "https://example.com/base.jpg",
  "tags": ["futuristic", "city", "night"],
  "isPublic": true
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "new_cutout_id",
    "title": "My Amazing Cutout",
    "prompt": "A futuristic cityscape at night",
    "generatedImageUrl": "https://res.cloudinary.com/generated.jpg",
    "baseImageUrl": "https://example.com/base.jpg",
    "tags": ["futuristic", "city", "night"],
    "isPublic": true,
    "engagement": {
      "likes": 0,
      "shares": 0,
      "views": 0
    },
    "createdAt": "2024-01-01T00:00:00Z",
    "user": {
      "id": "user_id",
      "name": "User Name",
      "profilePicture": "https://example.com/photo.jpg"
    }
  }
}
```

### GET /cutouts/:id
Get a specific cutout by ID.

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "cutout_id",
    "title": "Beautiful Landscape",
    "prompt": "A serene mountain landscape at sunset",
    "generatedImageUrl": "https://res.cloudinary.com/image.jpg",
    "baseImageUrl": "https://res.cloudinary.com/base.jpg",
    "tags": ["landscape", "sunset", "mountains"],
    "isPublic": true,
    "engagement": {
      "likes": 42,
      "shares": 8,
      "views": 156
    },
    "createdAt": "2024-01-01T00:00:00Z",
    "user": {
      "id": "user_id",
      "name": "User Name",
      "profilePicture": "https://example.com/photo.jpg"
    }
  }
}
```

### PUT /cutouts/:id
Update a cutout (only by owner).

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "title": "Updated Title",
  "tags": ["new", "tags"],
  "isPublic": false
}
```

### DELETE /cutouts/:id
Delete a cutout (only by owner).

**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
{
  "success": true,
  "message": "Cutout deleted successfully"
}
```

## Image Generation Endpoints

### POST /generate
Generate an image from a prompt.

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "prompt": "A beautiful sunset over mountains",
  "baseImageUrl": "https://example.com/base.jpg",
  "style": "photorealistic",
  "quality": "standard"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "imageUrl": "https://res.cloudinary.com/generated.jpg",
    "cloudinaryPublicId": "generated_image_id",
    "generationId": "gen_123456",
    "cost": 0.01,
    "metadata": {
      "generationTime": 15.5,
      "model": "gemini-nano-bana",
      "imageSize": 1024000
    }
  }
}
```

### POST /generate/variation
Generate a variation of an existing image.

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "imageUrl": "https://res.cloudinary.com/original.jpg",
  "prompt": "Make it more colorful and vibrant",
  "variationStrength": 0.7
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "imageUrl": "https://res.cloudinary.com/variation.jpg",
    "cloudinaryPublicId": "variation_image_id",
    "generationId": "gen_123457",
    "cost": 0.01
  }
}
```

## User Endpoints

### GET /users/profile
Get current user's profile.

**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "user_id",
    "email": "user@example.com",
    "name": "User Name",
    "profilePicture": "https://example.com/photo.jpg",
    "preferences": {
      "theme": "light",
      "notifications": true
    },
    "stats": {
      "totalGenerations": 25,
      "totalLikes": 150,
      "totalShares": 30
    },
    "subscription": {
      "plan": "free",
      "monthlyLimit": 50,
      "usedThisMonth": 25
    },
    "createdAt": "2024-01-01T00:00:00Z"
  }
}
```

### PUT /users/profile
Update user profile.

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "name": "New Name",
  "preferences": {
    "theme": "dark",
    "notifications": false
  }
}
```

### GET /users/:id/cutouts
Get cutouts by a specific user.

**Query Parameters:**
- `page` (number, optional): Page number
- `limit` (number, optional): Items per page

## Engagement Endpoints

### POST /cutouts/:id/like
Like or unlike a cutout.

**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
{
  "success": true,
  "data": {
    "liked": true,
    "likesCount": 43
  }
}
```

### POST /cutouts/:id/share
Share a cutout (increments share count).

**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
{
  "success": true,
  "data": {
    "shareUrl": "https://your-domain.com/cutout/cutout_id",
    "sharesCount": 9
  }
}
```

## Analytics Endpoints

### GET /analytics/usage
Get user's API usage statistics.

**Headers:** `Authorization: Bearer <token>`

**Query Parameters:**
- `period` (string, optional): "day", "week", "month" (default: "month")

**Response:**
```json
{
  "success": true,
  "data": {
    "period": "month",
    "totalGenerations": 25,
    "totalCost": 2.50,
    "dailyUsage": [
      {
        "date": "2024-01-01",
        "generations": 5,
        "cost": 0.50
      }
    ],
    "remainingLimit": 25,
    "resetDate": "2024-02-01T00:00:00Z"
  }
}
```

## Error Codes

| Code | Description |
|------|-------------|
| `INVALID_INPUT` | Request validation failed |
| `UNAUTHORIZED` | Authentication required |
| `FORBIDDEN` | Insufficient permissions |
| `NOT_FOUND` | Resource not found |
| `RATE_LIMIT_EXCEEDED` | Too many requests |
| `GENERATION_FAILED` | Image generation failed |
| `QUOTA_EXCEEDED` | API quota exceeded |
| `INVALID_TOKEN` | Invalid or expired token |
| `DUPLICATE_RESOURCE` | Resource already exists |
| `FILE_TOO_LARGE` | Uploaded file exceeds size limit |
| `UNSUPPORTED_FORMAT` | Unsupported file format |

## Rate Limits

| Endpoint | Limit | Window |
|----------|-------|--------|
| `/generate` | 10 requests | 1 minute |
| `/generate/variation` | 10 requests | 1 minute |
| All other endpoints | 100 requests | 1 minute |

## Webhooks

### Cutout Generated
Sent when image generation completes.

**URL:** `POST /webhooks/generation-complete`

**Payload:**
```json
{
  "event": "generation.complete",
  "data": {
    "generationId": "gen_123456",
    "userId": "user_id",
    "cutoutId": "cutout_id",
    "status": "completed",
    "imageUrl": "https://res.cloudinary.com/image.jpg",
    "cost": 0.01
  }
}
```

## SDK Examples

### JavaScript/TypeScript
```typescript
import { PromptImageGeneratorAPI } from 'prompt-image-generator-sdk';

const api = new PromptImageGeneratorAPI({
  baseURL: 'https://api.your-domain.com',
  apiKey: 'your-api-key'
});

// Generate image
const result = await api.generate({
  prompt: 'A beautiful sunset',
  quality: 'high'
});

// Get cutouts
const cutouts = await api.cutouts.list({
  page: 1,
  limit: 10
});
```

### Python
```python
from prompt_image_generator import PromptImageGeneratorAPI

api = PromptImageGeneratorAPI(
    base_url='https://api.your-domain.com',
    api_key='your-api-key'
)

# Generate image
result = api.generate(
    prompt='A beautiful sunset',
    quality='high'
)

# Get cutouts
cutouts = api.cutouts.list(page=1, limit=10)
```

## Support

For API support:
- **Documentation**: https://docs.your-domain.com
- **Status Page**: https://status.your-domain.com
- **Support Email**: api-support@your-domain.com
- **Discord**: https://discord.gg/your-server
