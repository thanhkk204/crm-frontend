#!/bin/bash

# Deploy script - Build locally and upload to server
SERVER_USER="your-username"
SERVER_HOST="your-server-ip"
SERVER_PATH="/path/to/your/project"

echo "🏗️ Building locally..."
yarn build

if [ $? -ne 0 ]; then
    echo "❌ Build failed!"
    exit 1
fi

echo "📦 Creating archive with all files..."
# Include all files and preserve structure
tar -czf next-build.tar.gz .next/

echo "📤 Uploading to server..."
scp next-build.tar.gz $SERVER_USER@$SERVER_HOST:$SERVER_PATH/

echo "🚀 Deploying on server..."
ssh $SERVER_USER@$SERVER_HOST "cd $SERVER_PATH && \
    echo 'Stopping server...' && \
    pm2 stop all || true && \
    echo 'Removing old build...' && \
    rm -rf .next && \
    echo 'Extracting new build...' && \
    tar -xzf next-build.tar.gz && \
    echo 'Setting permissions...' && \
    chmod -R 755 .next && \
    echo 'Verifying build...' && \
    ls -la .next/ && \
    cat .next/BUILD_ID && \
    echo 'Starting server...' && \
    rm next-build.tar.gz && \
    pm2 start ecosystem.config.js --env production"

echo "🧹 Cleaning up..."
rm next-build.tar.gz

echo "✅ Deployment completed!"
