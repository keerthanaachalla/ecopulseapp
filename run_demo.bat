@echo off
REM EcoPulse Demo Runner Script for Windows
REM This script starts the complete EcoPulse application for demonstration

echo 🌱 Starting EcoPulse Demo Environment...
echo ========================================

REM Check if Docker is running
docker info >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Docker is not running. Please start Docker and try again.
    exit /b 1
)

REM Check if docker-compose is available
docker-compose --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ docker-compose is not installed. Please install docker-compose and try again.
    exit /b 1
)

REM Create .env file if it doesn't exist
if not exist .env (
    echo 📝 Creating .env file from template...
    copy env.sample .env
    echo ✅ .env file created. Please review and update with your API keys if needed.
)

REM Stop any existing containers
echo 🛑 Stopping existing containers...
docker-compose down

REM Build and start services
echo 🔨 Building and starting services...
docker-compose up --build -d

REM Wait for services to be ready
echo ⏳ Waiting for services to start...
timeout /t 30 /nobreak >nul

REM Check if services are running
echo 🔍 Checking service status...

REM Check MongoDB
docker-compose exec -T mongodb mongosh --eval "db.runCommand('ping')" >nul 2>&1
if %errorlevel% equ 0 (
    echo ✅ MongoDB is running
) else (
    echo ❌ MongoDB failed to start
    docker-compose logs mongodb
    exit /b 1
)

REM Check Backend
curl -s http://localhost:5000/api/leaderboard >nul 2>&1
if %errorlevel% equ 0 (
    echo ✅ Backend API is running
) else (
    echo ❌ Backend API failed to start
    docker-compose logs backend
    exit /b 1
)

REM Check Frontend
curl -s http://localhost:3000 >nul 2>&1
if %errorlevel% equ 0 (
    echo ✅ Frontend is running
) else (
    echo ❌ Frontend failed to start
    docker-compose logs frontend
    exit /b 1
)

REM Train ML model
echo 🧠 Training ML model...
docker-compose exec -T backend python train_model.py

REM Seed sample data
echo 🌱 Seeding sample data...
docker-compose exec -T backend python seed_data.py

echo.
echo 🎉 EcoPulse Demo Environment is Ready!
echo ======================================
echo.
echo 📱 Frontend: http://localhost:3000
echo 🔧 Backend API: http://localhost:5000
echo 🗄️  MongoDB: localhost:27017
echo.
echo 📋 Demo Credentials:
echo    Email: ecowarrior@example.com
echo    Password: password123
echo.
echo    Email: greenthumb@example.com
echo    Password: password123
echo.
echo 📖 Demo Script: docs/demo_script.md
echo 🏗️  Architecture: docs/architecture.md
echo.
echo 🛑 To stop the demo: docker-compose down
echo.

REM Open browser
echo 🌐 Opening browser...
start http://localhost:3000

echo ✨ Demo environment started successfully!
echo    Follow the demo script in docs/demo_script.md for a guided tour.

pause
