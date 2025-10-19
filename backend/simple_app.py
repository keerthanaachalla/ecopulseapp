#!/usr/bin/env python3
"""
EcoPulse Simplified Backend - No ML dependencies
"""

from flask import Flask, request, jsonify
from flask_cors import CORS
from flask_jwt_extended import JWTManager, create_access_token, jwt_required, get_jwt_identity
from datetime import datetime, timedelta
import os
import json
import random

app = Flask(__name__)
CORS(app)

# Configuration
app.config['JWT_SECRET_KEY'] = 'your-secret-key-change-in-production'
app.config['JWT_ACCESS_TOKEN_EXPIRES'] = timedelta(hours=24)

jwt = JWTManager(app)

# Mock data storage (in production, use MongoDB)
users_db = {}
activities_db = []
products_db = []
scratch_cards_db = {}

# Sample data
sample_products = [
    {
        "id": "1",
        "name": "Bamboo Toothbrush",
        "description": "Eco-friendly bamboo toothbrush with replaceable heads",
        "price": 12.99,
        "eco_points_cost": 500,
        "category": "personal_care",
        "sustainability_score": 9,
        "image_url": None
    },
    {
        "id": "2", 
        "name": "Reusable Water Bottle",
        "description": "Stainless steel water bottle with leak-proof design",
        "price": 24.99,
        "eco_points_cost": 1000,
        "category": "kitchen",
        "sustainability_score": 8,
        "image_url": None
    },
    {
        "id": "3",
        "name": "Solar Phone Charger",
        "description": "Portable solar charger for mobile devices",
        "price": 89.99,
        "eco_points_cost": 3500,
        "category": "electronics",
        "sustainability_score": 10,
        "image_url": None
    }
]

# Initialize sample data
products_db.extend(sample_products)

# Sample users
users_db["test@example.com"] = {
    "id": "user1",
    "username": "EcoWarrior",
    "email": "test@example.com",
    "password": "password123",  # In production, hash passwords
    "eco_points": 2500,
    "streak_days": 7,
    "badges": ["first_activity", "week_streak"],
    "created_at": datetime.utcnow().isoformat()
}

@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return {
        'status': 'healthy',
        'timestamp': datetime.utcnow().isoformat(),
        'database': 'mock_storage',
        'version': '1.0.0',
        'environment': 'development'
    }

@app.route('/api/auth/register', methods=['POST'])
def register():
    """User registration"""
    data = request.get_json()
    
    if not data or not data.get('email') or not data.get('password'):
        return {'error': 'Email and password are required'}, 400
    
    email = data['email']
    if email in users_db:
        return {'error': 'User already exists'}, 400
    
    user_id = f"user_{len(users_db) + 1}"
    users_db[email] = {
        "id": user_id,
        "username": data.get('username', 'EcoUser'),
        "email": email,
        "password": data['password'],
        "eco_points": 100,  # Starting points
        "streak_days": 0,
        "badges": [],
        "created_at": datetime.utcnow().isoformat()
    }
    
    return {'message': 'User registered successfully'}, 201

@app.route('/api/auth/login', methods=['POST'])
def login():
    """User login"""
    data = request.get_json()
    
    if not data or not data.get('email') or not data.get('password'):
        return {'error': 'Email and password are required'}, 400
    
    email = data['email']
    password = data['password']
    
    if email not in users_db or users_db[email]['password'] != password:
        return {'error': 'Invalid credentials'}, 401
    
    user = users_db[email]
    access_token = create_access_token(identity=user['id'])
    
    return {
        'access_token': access_token,
        'user': {
            'id': user['id'],
            'username': user['username'],
            'email': user['email'],
            'eco_points': user['eco_points'],
            'streak_days': user['streak_days'],
            'badges': user['badges']
        }
    }

@app.route('/api/dashboard', methods=['GET'])
@jwt_required()
def dashboard():
    """Get dashboard data"""
    user_id = get_jwt_identity()
    
    # Find user
    user = None
    for email, user_data in users_db.items():
        if user_data['id'] == user_id:
            user = user_data
            break
    
    if not user:
        return {'error': 'User not found'}, 404
    
    # Calculate CO2 data (mock)
    total_co2_today = random.uniform(5.0, 15.0)
    baseline_co2 = 12.0
    
    co2_by_category = {
        'transport': random.uniform(2.0, 6.0),
        'food': random.uniform(1.0, 4.0),
        'electricity': random.uniform(1.0, 3.0),
        'activities': random.uniform(0.5, 2.0)
    }
    
    # Generate daily history (last 7 days)
    daily_co2_history = []
    for i in range(7):
        date = datetime.utcnow() - timedelta(days=i)
        daily_co2_history.append({
            'date': date.isoformat(),
            'co2_emission': random.uniform(5.0, 15.0)
        })
    
    # AI insights (mock)
    ai_insights = [
        "Consider walking or cycling for short trips to reduce transport emissions",
        "Try incorporating more plant-based meals into your diet",
        "Your electricity usage is below average - great job!",
        "You're on a 7-day streak! Keep up the great work!"
    ]
    
    return {
        'total_co2_today': round(total_co2_today, 2),
        'baseline_co2': baseline_co2,
        'co2_by_category': co2_by_category,
        'daily_co2_history': daily_co2_history,
        'ai_insights': ai_insights
    }

@app.route('/api/activities', methods=['POST'])
@jwt_required()
def log_activity():
    """Log a new activity"""
    data = request.get_json()
    user_id = get_jwt_identity()
    
    # Add activity to database
    activity = {
        'id': f"activity_{len(activities_db) + 1}",
        'user_id': user_id,
        'activity_type': data.get('activity_type'),
        'timestamp': data.get('timestamp', datetime.utcnow().isoformat()),
        'details': data.get('details', {}),
        'notes': data.get('notes', ''),
        'location': data.get('location', '')
    }
    
    activities_db.append(activity)
    
    # Award points (mock calculation)
    points_earned = random.randint(10, 50)
    
    # Update user points
    for email, user_data in users_db.items():
        if user_data['id'] == user_id:
            user_data['eco_points'] += points_earned
            break
    
    return {
        'message': 'Activity logged successfully',
        'points_earned': points_earned
    }, 201

@app.route('/api/leaderboard', methods=['GET'])
def leaderboard():
    """Get leaderboard data"""
    # Sort users by eco_points
    sorted_users = sorted(users_db.values(), key=lambda x: x['eco_points'], reverse=True)
    
    leaderboard_data = []
    for i, user in enumerate(sorted_users[:10]):
        leaderboard_data.append({
            'rank': i + 1,
            'username': user['username'],
            'eco_points': user['eco_points'],
            'streak_days': user['streak_days'],
            'badges': user['badges']
        })
    
    return {'leaderboard': leaderboard_data}

@app.route('/api/store', methods=['GET'])
def store():
    """Get store products"""
    return {'products': products_db}

@app.route('/api/scratch-card', methods=['POST'])
@jwt_required()
def scratch_card():
    """Generate or redeem scratch card"""
    data = request.get_json()
    user_id = get_jwt_identity()
    
    # Find user
    user = None
    for email, user_data in users_db.items():
        if user_data['id'] == user_id:
            user = user_data
            break
    
    if not user:
        return {'error': 'User not found'}, 404
    
    action = data.get('action')
    
    if action == 'generate':
        if user['eco_points'] < 100:
            return {'error': 'Insufficient EcoPoints'}, 400
        
        # Deduct points
        user['eco_points'] -= 100
        
        # Generate scratch card
        card_id = f"card_{len(scratch_cards_db) + 1}"
        rewards = ['10% discount', 'Free shipping', '500 EcoPoints', '20% discount', '1000 EcoPoints']
        reward = random.choice(rewards)
        
        scratch_cards_db[card_id] = {
            'id': card_id,
            'user_id': user_id,
            'reward': reward,
            'generated_at': datetime.utcnow().isoformat(),
            'redeemed': False
        }
        
        return {
            'message': 'Scratch card generated successfully',
            'card_id': card_id,
            'reward': reward
        }
    
    elif action == 'redeem':
        card_id = data.get('card_id')
        if not card_id or card_id not in scratch_cards_db:
            return {'error': 'Invalid card ID'}, 400
        
        card = scratch_cards_db[card_id]
        if card['redeemed']:
            return {'error': 'Card already redeemed'}, 400
        
        # Mark as redeemed
        card['redeemed'] = True
        
        # Award reward
        if 'EcoPoints' in card['reward']:
            points = int(card['reward'].split()[0])
            user['eco_points'] += points
        
        return {
            'message': 'Scratch card redeemed successfully',
            'reward': card['reward']
        }
    
    return {'error': 'Invalid action'}, 400

if __name__ == '__main__':
    print("Starting EcoPulse Backend...")
    print("Backend URL: http://localhost:5000")
    print("Health Check: http://localhost:5000/api/health")
    app.run(debug=True, host='0.0.0.0', port=5000)
