#!/bin/bash

# 🚀 AI Engineer Portfolio Deployment Script
# This script helps build and deploy the portfolio

echo "🚀 Starting AI Engineer Portfolio Deployment..."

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

echo "✅ Node.js version: $(node -v)"

# Install dependencies
echo "📦 Installing dependencies..."
npm install

if [ $? -ne 0 ]; then
    echo "❌ Failed to install dependencies"
    exit 1
fi

echo "✅ Dependencies installed successfully"

# Build the project
echo "🔨 Building the project..."
npm run build

if [ $? -ne 0 ]; then
    echo "❌ Build failed"
    exit 1
fi

echo "✅ Build completed successfully"

# Check if .env.local exists for OpenAI API
if [ ! -f .env.local ]; then
    echo "⚠️  Warning: .env.local file not found"
    echo "   The AI chat feature will work in offline mode"
    echo "   To enable AI chat, create .env.local with:"
    echo "   OPENAI_API_KEY=your_api_key_here"
fi

# Start the production server
echo "🚀 Starting production server..."
echo "   Your portfolio is now running at: http://localhost:3000"
echo "   Press Ctrl+C to stop the server"
echo ""

npm start
