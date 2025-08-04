#!/bin/bash
set -e

echo "🏗️ Starting static build process..."

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
  echo "📦 Installing dependencies..."
  bun install
else
  echo "✅ Dependencies already installed"
fi

# Check Node.js version
echo "🔍 Node.js version: $(node --version)"
echo "🔍 npm version: $(npm --version)"

# Build the application for static export
echo "🔨 Building Next.js application for static export..."
export NEXT_TELEMETRY_DISABLED=1
export NODE_ENV=production

# Run static build
npm run build:static 2>&1 | tee build.log

if [ $? -eq 0 ]; then
  echo "✅ Static build completed successfully!"

  # Show build output info
  if [ -d "out" ]; then
    echo "📁 Static export directory: out"
    echo "📊 Export size:"
    du -sh out 2>/dev/null || echo "Could not calculate size"
  fi

  if [ -f "static-deployment.zip" ]; then
    echo "📦 Deployment ZIP created: static-deployment.zip"
    echo "📊 ZIP size:"
    du -sh static-deployment.zip 2>/dev/null || echo "Could not calculate size"
  fi
else
  echo "❌ Build failed!"
  echo "📜 Build log:"
  cat build.log
  exit 1
fi

echo "🎉 Static build process completed!"
