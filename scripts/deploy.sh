#!/bin/bash

# Deployment Script for Prompt Image Generator
# Usage: ./scripts/deploy.sh [platform]

set -e

PLATFORM=${1:-"local"}

echo "🚀 Deploying Prompt Image Generator to $PLATFORM..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${GREEN}✅ $1${NC}"
}

print_warning() {
    echo -e "${YELLOW}⚠️  $1${NC}"
}

print_error() {
    echo -e "${RED}❌ $1${NC}"
}

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    print_error "Node.js is not installed. Please install Node.js 18+ first."
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    print_error "Node.js version 18+ is required. Current version: $(node -v)"
    exit 1
fi

print_status "Node.js version: $(node -v)"

# Install dependencies
print_status "Installing dependencies..."
npm run install:all

# Set up environment
print_status "Setting up environment variables..."
npm run setup:env

# Build applications
print_status "Building applications..."
npm run build

case $PLATFORM in
    "local")
        print_status "Starting local development servers..."
        npm run dev
        ;;
    "docker")
        print_status "Building Docker containers..."
        docker-compose -f docker-compose.prod.yml build
        
        print_status "Starting Docker containers..."
        docker-compose -f docker-compose.prod.yml up -d
        
        print_status "Docker deployment complete!"
        print_warning "Backend: http://localhost:5000"
        print_warning "Frontend: http://localhost:3000"
        ;;
    "vercel")
        print_status "Deploying to Vercel..."
        if ! command -v vercel &> /dev/null; then
            print_error "Vercel CLI is not installed. Install with: npm i -g vercel"
            exit 1
        fi
        
        # Deploy frontend
        cd frontend
        vercel --prod
        cd ..
        
        print_status "Vercel deployment complete!"
        ;;
    "railway")
        print_status "Deploying to Railway..."
        if ! command -v railway &> /dev/null; then
            print_error "Railway CLI is not installed. Install with: npm i -g @railway/cli"
            exit 1
        fi
        
        # Deploy backend
        cd backend
        railway up
        cd ..
        
        print_status "Railway deployment complete!"
        ;;
    "aws")
        print_warning "AWS deployment requires manual setup. See docs/DEPLOYMENT_GUIDE.md"
        ;;
    "gcp")
        print_warning "Google Cloud deployment requires manual setup. See docs/DEPLOYMENT_GUIDE.md"
        ;;
    *)
        print_error "Unknown platform: $PLATFORM"
        print_warning "Available platforms: local, docker, vercel, railway, aws, gcp"
        exit 1
        ;;
esac

print_status "Deployment to $PLATFORM completed successfully! 🎉"

# Show next steps
echo ""
echo "📚 Next Steps:"
echo "1. Check the application is running"
echo "2. Configure environment variables for production"
echo "3. Set up monitoring and logging"
echo "4. Configure custom domain (if needed)"
echo ""
echo "📖 For detailed instructions, see docs/DEPLOYMENT_GUIDE.md"
