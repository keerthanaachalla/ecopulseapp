#!/bin/bash

# EcoPulse Demo Runner Script
# This script starts the complete EcoPulse application for demonstration

echo "🌱 Starting EcoPulse Demo Environment..."
echo "========================================"

# Check if Docker is running
if ! docker info > /dev/null 2>&1; then
    echo "❌ Docker is not running. Please start Docker and try again."
    exit 1
fi

# Check if docker-compose is available
if ! command -v docker-compose &> /dev/null; then
    echo "❌ docker-compose is not installed. Please install docker-compose and try again."
    exit 1
fi

# Create .env file if it doesn't exist
if [ ! -f .env ]; then
    echo "📝 Creating .env file from template..."
    cp env.sample .env
    echo "✅ .env file created. Please review and update with your API keys if needed."
fi

# Stop any existing containers
echo "🛑 Stopping existing containers..."
docker-compose down

# Build and start services
echo "🔨 Building and starting services..."
docker-compose up --build -d

# Wait for services to be ready
echo "⏳ Waiting for services to start..."
sleep 30

# Check if services are running
echo "🔍 Checking service status..."

# Check MongoDB
if docker-compose exec -T mongodb mongosh --eval "db.runCommand('ping')" > /dev/null 2>&1; then
    echo "✅ MongoDB is running"
else
    echo "❌ MongoDB failed to start"
    docker-compose logs mongodb
    exit 1
fi

# Check Backend
if curl -s http://localhost:5000/api/leaderboard > /dev/null 2>&1; then
    echo "✅ Backend API is running"
else
    echo "❌ Backend API failed to start"
    docker-compose logs backend
    exit 1
fi

# Check Frontend
if curl -s http://localhost:3000 > /dev/null 2>&1; then
    echo "✅ Frontend is running"
else
    echo "❌ Frontend failed to start"
    docker-compose logs frontend
    exit 1
fi

# Train ML model
echo "🧠 Training ML model..."
docker-compose exec -T backend python train_model.py

# Seed sample data
echo "🌱 Seeding sample data..."
docker-compose exec -T backend python seed_data.py

echo ""
echo "🎉 EcoPulse Demo Environment is Ready!"
echo "======================================"
echo ""
echo "📱 Frontend: http://localhost:3000"
echo "🔧 Backend API: http://localhost:5000"
echo "🗄️  MongoDB: localhost:27017"
echo ""
echo "📋 Demo Credentials:"
echo "   Email: ecowarrior@example.com"
echo "   Password: password123"
echo ""
echo "   Email: greenthumb@example.com"
echo "   Password: password123"
echo ""
echo "📖 Demo Script: docs/demo_script.md"
echo "🏗️  Architecture: docs/architecture.md"
echo ""
echo "🛑 To stop the demo: docker-compose down"
echo ""

# Open browser (optional)
if command -v xdg-open &> /dev/null; then
    echo "🌐 Opening browser..."
    xdg-open http://localhost:3000
elif command -v open &> /dev/null; then
    echo "🌐 Opening browser..."
    open http://localhost:3000
fi

echo "✨ Demo environment started successfully!"
echo "   Follow the demo script in docs/demo_script.md for a guided tour."
