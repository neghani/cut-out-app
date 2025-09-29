#!/bin/bash

# Prompt Image Generator Setup Script
echo "🚀 Setting up Prompt Image Generator with Gemini..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo "❌ Node.js version 18+ is required. Current version: $(node -v)"
    exit 1
fi

echo "✅ Node.js $(node -v) detected"

# Install root dependencies
echo "📦 Installing root dependencies..."
npm install

# Install backend dependencies
echo "📦 Installing backend dependencies..."
cd backend
npm install
cd ..

# Install frontend dependencies
echo "📦 Installing frontend dependencies..."
cd frontend
npm install
cd ..

# Copy environment files
echo "📝 Setting up environment files..."

# Backend environment
if [ ! -f backend/.env ]; then
    cp backend/env.example backend/.env
    echo "✅ Created backend/.env from template"
else
    echo "⚠️  backend/.env already exists, skipping..."
fi

# Frontend environment
if [ ! -f frontend/.env.local ]; then
    cp frontend/env.example frontend/.env.local
    echo "✅ Created frontend/.env.local from template"
else
    echo "⚠️  frontend/.env.local already exists, skipping..."
fi

# Create necessary directories
echo "📁 Creating necessary directories..."
mkdir -p backend/logs
mkdir -p frontend/public/images

echo ""
echo "🎉 Setup complete! Next steps:"
echo ""
echo "1. Configure your environment variables:"
echo "   - Edit backend/.env with your API keys"
echo "   - Edit frontend/.env.local with your configuration"
echo ""
echo "2. Set up external services:"
echo "   - Google Cloud Console (for Gemini API)"
echo "   - Cloudinary (for image storage)"
echo "   - MongoDB (local or Atlas)"
echo ""
echo "3. Start development:"
echo "   npm run dev"
echo ""
echo "4. Or start individual services:"
echo "   npm run dev:backend  # Backend on http://localhost:5000"
echo "   npm run dev:frontend # Frontend on http://localhost:3000"
echo ""
echo "📚 Documentation:"
echo "   - Quick Start: docs/QUICK_START.md"
echo "   - Development Guide: docs/DEVELOPMENT_GUIDE.md"
echo "   - TODO Tracker: docs/TODO_TRACKER.md"
echo ""
echo "Happy coding! 🚀"

