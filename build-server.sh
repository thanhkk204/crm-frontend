#!/bin/bash

# Build script optimized for Ubuntu server with 3.7GB RAM
echo "🚀 Starting optimized build for low-memory server..."

# Set swap usage to be more aggressive
echo "📊 Current memory status:"
free -h

# Optimize system for build
echo "⚙️ Optimizing system settings..."
# Increase swap usage priority
sudo sysctl vm.swappiness=60
# Clear cache
sudo sync && sudo sysctl vm.drop_caches=3

echo "🧹 Cleaning previous build..."
rm -rf .next out

echo "📦 Installing dependencies..."
yarn install --frozen-lockfile --production=false

echo "🔨 Building with memory optimization..."
# Try different memory configurations in order of preference
if NODE_OPTIONS='--max-old-space-size=2048 --max-semi-space-size=512 --optimize-for-size --gc-interval=100' yarn build; then
    echo "✅ Build successful with 2GB heap"
elif NODE_OPTIONS='--max-old-space-size=1536 --max-semi-space-size=256 --optimize-for-size --gc-interval=50 --expose-gc' yarn build; then
    echo "✅ Build successful with 1.5GB heap"
elif NODE_OPTIONS='--max-old-space-size=1024 --max-semi-space-size=128 --optimize-for-size --gc-interval=25 --expose-gc' yarn build; then
    echo "✅ Build successful with 1GB heap"
else
    echo "❌ Build failed with all memory configurations"
    echo "💡 Try running: sudo swapoff -a && sudo swapon -a"
    echo "💡 Or increase server RAM"
    exit 1
fi

echo "📊 Final memory status:"
free -h

echo "🎉 Build completed successfully!"
