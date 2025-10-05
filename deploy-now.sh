#!/bin/bash

echo "🚀 URGENT: Deploying Movie Background Generator to Vercel NOW!"

# Build both frontend and backend
echo "📦 Building application..."
npm run build

# Check if Vercel CLI is installed
if ! command -v vercel &> /dev/null; then
    echo "❌ Vercel CLI not found. Installing..."
    npm install -g vercel
fi

# Deploy to Vercel
echo "🚀 Deploying to Vercel..."
vercel --prod --yes

echo "✅ DEPLOYED! Your app is now live and ready to go viral!"
echo "🎬 Share the link immediately to capitalize on the movie background hype!"
