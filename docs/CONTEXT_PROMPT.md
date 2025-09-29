# Context Prompt for AI Assistant

## How to Use This Prompt

When you return to development and want to continue with AI assistance, use this prompt to provide context about your project and current status.

---

## Context Prompt

```
I'm working on a prompt image generator app with Instagram-like interface using Google Gemini. Here's my project context:

**Project**: Prompt Image Generator with Gemini
**Location**: /Users/ganeshkumar/Projects/prompt-image-generator-gemini
**Current Phase**: [Update based on your progress]

**Key Features**:
- Instagram Reels-like swipe interface for "Cutouts" (AI-generated images)
- Google Gemini Nano Bana model for image generation
- Google OAuth authentication
- Cutout creation and sharing
- Instagram integration for posting

**Tech Stack**:
- Frontend: React + TypeScript + Tailwind CSS
- Backend: Node.js + Express + MongoDB
- AI: Google Gemini API
- Storage: Cloudinary
- Auth: Google OAuth 2.0

**Current Status**: [Update based on your progress]
- What I've completed: [List completed tasks]
- What I'm working on: [Current focus]
- Any issues: [Problems or blockers]

**Files to Reference**:
- Main TODO: docs/TODO_TRACKER.md
- Daily Progress: docs/DAILY_PROGRESS.md
- Implementation Plan: docs/IMPLEMENTATION_PLAN.md
- Technical Specs: docs/TECHNICAL_SPECIFICATIONS.md
- Development Guide: docs/DEVELOPMENT_GUIDE.md

Please help me continue development from where I left off.
```

---

## Quick Status Updates

### When Starting a New Session
1. Update the "Current Phase" and "Current Status" sections
2. List what you've completed since last session
3. Mention any issues or blockers
4. Specify what you want to work on next

### Example Updates

#### After Phase 1 Setup
```
**Current Phase**: Phase 1 - Foundation Setup
**Current Status**: 
- Completed: Project structure, documentation, Google Gemini API setup
- Working on: React app initialization and Express server setup
- Issues: None
```

#### After Phase 2 Core Features
```
**Current Phase**: Phase 2 - Core Features
**Current Status**:
- Completed: Basic React app, Express server, Gemini API integration
- Working on: Instagram-like swipe interface implementation
- Issues: Having trouble with React Spring gestures
```

#### After Phase 3 Authentication
```
**Current Phase**: Phase 3 - Authentication & User Management
**Current Status**:
- Completed: Swipe interface, cutout management, image generation
- Working on: Google OAuth integration
- Issues: OAuth callback not working properly
```

---

## Project Structure Reminder

```
prompt-image-generator-gemini/
├── frontend/                 # React app
├── backend/                  # Express server
├── shared/                   # Shared types
├── docs/                     # Documentation
│   ├── TODO_TRACKER.md      # Main todo list
│   ├── DAILY_PROGRESS.md    # Daily progress log
│   ├── IMPLEMENTATION_PLAN.md
│   ├── TECHNICAL_SPECIFICATIONS.md
│   ├── DEVELOPMENT_GUIDE.md
│   ├── API_REFERENCE.md
│   └── QUICK_START.md
├── docker-compose.yml
├── package.json
└── env.example
```

---

## Common Development Tasks

### Starting Development
```bash
cd /Users/ganeshkumar/Projects/prompt-image-generator-gemini
npm run dev
```

### Checking Status
```bash
# Check if services are running
curl http://localhost:5000/api/health
curl http://localhost:3000

# Check logs
docker-compose logs -f backend
docker-compose logs -f frontend
```

### Common Issues & Solutions

#### CORS Errors
- Check CORS_ORIGIN in backend/.env
- Ensure frontend URL is whitelisted

#### Database Connection
- Verify MongoDB is running
- Check MONGODB_URI in backend/.env

#### API Errors
- Check Google Gemini API key
- Verify Cloudinary credentials
- Check rate limits

#### Authentication Issues
- Verify Google OAuth credentials
- Check redirect URIs
- Ensure JWT secret is set

---

## Progress Tracking Commands

### Update TODO Status
```bash
# Mark task as completed (update TODO_TRACKER.md)
# Change [ ] to [x] for completed tasks
```

### Log Daily Progress
```bash
# Add entry to DAILY_PROGRESS.md
# Include what you worked on, issues, next steps
```

### Check Project Health
```bash
# Run tests
npm run test

# Check linting
npm run lint

# Build project
npm run build
```

---

## Getting Help

### When Stuck
1. Check the error logs
2. Review the relevant documentation
3. Search for similar issues online
4. Use this context prompt to get AI assistance
5. Ask in the project community

### Useful Resources
- [Google Gemini API Docs](https://ai.google.dev/docs)
- [React Documentation](https://react.dev/)
- [Express.js Guide](https://expressjs.com/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Cloudinary Documentation](https://cloudinary.com/documentation)

---

**Remember**: Update this context prompt with your current status each time you return to development. This will help the AI assistant understand exactly where you are and what you need help with.
