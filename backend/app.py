"""
EcoPulse Backend API
A comprehensive carbon footprint tracking application with gamification and AI insights.
"""

from flask import Flask, request, jsonify
from flask_restful import Api, Resource
from flask_cors import CORS
from flask_jwt_extended import JWTManager, jwt_required, create_access_token, get_jwt_identity
from pymongo import MongoClient
from bson import ObjectId
import os
from datetime import datetime, timedelta
import json
import pickle
import numpy as np
from dotenv import load_dotenv
import bcrypt
import random
import string

# Load environment variables
load_dotenv()

app = Flask(__name__)
app.config['JWT_SECRET_KEY'] = os.getenv('SECRET_KEY', 'your-secret-key')
app.config['JWT_ACCESS_TOKEN_EXPIRES'] = timedelta(days=7)

# Initialize extensions
jwt = JWTManager(app)
CORS(app)
api = Api(app)

# MongoDB connection
MONGO_URI = os.getenv('MONGO_URI', 'mongodb://localhost:27017/ecopulse')
client = MongoClient(MONGO_URI)
db = client.ecopulse

# Collections
users_collection = db.users
activities_collection = db.activities
products_collection = db.products
stores_collection = db.stores
purchases_collection = db.purchases
scratch_cards_collection = db.scratch_cards
leaderboard_collection = db.leaderboard

# Load ML model
try:
    with open('eco_model.pkl', 'rb') as f:
        eco_model = pickle.load(f)
except FileNotFoundError:
    eco_model = None
    print("Warning: ML model not found. Run train_model.py first.")

class UserRegistration(Resource):
    """User registration endpoint"""
    
    def post(self):
        data = request.get_json()
        
        # Validate required fields
        required_fields = ['username', 'email', 'password']
        if not all(field in data for field in required_fields):
            return {'error': 'Missing required fields'}, 400
        
        # Check if user already exists
        if users_collection.find_one({'email': data['email']}):
            return {'error': 'User already exists'}, 400
        
        # Hash password
        hashed_password = bcrypt.hashpw(data['password'].encode('utf-8'), bcrypt.gensalt())
        
        # Create user document
        user_doc = {
            'username': data['username'],
            'email': data['email'],
            'password': hashed_password,
            'eco_points': 0,
            'streak_days': 0,
            'last_activity': None,
            'badges': [],
            'title': 'Eco Beginner',
            'total_co2_saved': 0,
            'created_at': datetime.utcnow(),
            'is_active': True
        }
        
        result = users_collection.insert_one(user_doc)
        user_doc['_id'] = str(result.inserted_id)
        del user_doc['password']  # Remove password from response
        
        # Create access token
        access_token = create_access_token(identity=str(result.inserted_id))
        
        return {
            'message': 'User created successfully',
            'user': user_doc,
            'access_token': access_token
        }, 201

class UserLogin(Resource):
    """User login endpoint"""
    
    def post(self):
        data = request.get_json()
        
        if not data.get('email') or not data.get('password'):
            return {'error': 'Email and password required'}, 400
        
        user = users_collection.find_one({'email': data['email']})
        if not user:
            return {'error': 'Invalid credentials'}, 401
        
        if not bcrypt.checkpw(data['password'].encode('utf-8'), user['password']):
            return {'error': 'Invalid credentials'}, 401
        
        # Create access token
        access_token = create_access_token(identity=str(user['_id']))
        
        # Remove password from response
        user['_id'] = str(user['_id'])
        del user['password']
        
        return {
            'message': 'Login successful',
            'user': user,
            'access_token': access_token
        }, 200

class ActivityLogging(Resource):
    """Activity logging endpoint"""
    
    @jwt_required()
    def post(self):
        data = request.get_json()
        user_id = get_jwt_identity()
        
        # Validate required fields
        required_fields = ['activity_type', 'category', 'value', 'unit']
        if not all(field in data for field in required_fields):
            return {'error': 'Missing required fields'}, 400
        
        # Calculate CO2 equivalent
        co2_emission = self.calculate_co2_emission(
            data['activity_type'],
            data['category'],
            data['value'],
            data['unit']
        )
        
        # Create activity document
        activity_doc = {
            'user_id': ObjectId(user_id),
            'activity_type': data['activity_type'],
            'category': data['category'],
            'value': data['value'],
            'unit': data['unit'],
            'co2_emission': co2_emission,
            'timestamp': datetime.utcnow(),
            'location': data.get('location', {}),
            'notes': data.get('notes', '')
        }
        
        result = activities_collection.insert_one(activity_doc)
        
        # Update user stats
        self.update_user_stats(user_id, co2_emission)
        
        return {
            'message': 'Activity logged successfully',
            'activity_id': str(result.inserted_id),
            'co2_emission': co2_emission
        }, 201
    
    def calculate_co2_emission(self, activity_type, category, value, unit):
        """Calculate CO2 emission based on activity type and category"""
        # CO2 emission factors (kg CO2 per unit)
        emission_factors = {
            'food': {
                'beef': 27.0,  # kg CO2 per kg
                'chicken': 6.9,
                'fish': 3.0,
                'vegetables': 2.0,
                'fruits': 1.0,
                'dairy': 3.2,
                'grains': 2.0
            },
            'transport': {
                'car': 0.192,  # kg CO2 per km
                'bus': 0.089,
                'train': 0.041,
                'plane': 0.285,
                'motorcycle': 0.103,
                'bicycle': 0.0,
                'walking': 0.0
            },
            'electricity': {
                'coal': 0.820,  # kg CO2 per kWh
                'natural_gas': 0.490,
                'oil': 0.650,
                'solar': 0.041,
                'wind': 0.011,
                'hydro': 0.024,
                'nuclear': 0.012
            },
            'activities': {
                'heating': 0.200,  # kg CO2 per hour
                'cooling': 0.300,
                'cooking': 0.150,
                'laundry': 0.100,
                'showering': 0.050
            }
        }
        
        factor = emission_factors.get(category, {}).get(activity_type, 0.1)
        
        # Convert units if necessary
        if unit == 'grams' and category == 'food':
            value = value / 1000  # Convert to kg
        elif unit == 'minutes' and category == 'activities':
            value = value / 60  # Convert to hours
        
        return round(factor * value, 2)
    
    def update_user_stats(self, user_id, co2_emission):
        """Update user statistics after logging activity"""
        user = users_collection.find_one({'_id': ObjectId(user_id)})
        if not user:
            return
        
        # Calculate baseline CO2 (average person emits ~16 kg CO2/day)
        baseline_co2 = 16.0
        
        # Get today's total CO2
        today = datetime.utcnow().replace(hour=0, minute=0, second=0, microsecond=0)
        today_activities = activities_collection.find({
            'user_id': ObjectId(user_id),
            'timestamp': {'$gte': today}
        })
        
        today_co2 = sum(activity['co2_emission'] for activity in today_activities)
        
        # Calculate eco points
        eco_points = round((baseline_co2 - today_co2) * 10) * (1 + 0.1 * user.get('streak_days', 0))
        eco_points = max(0, eco_points)
        
        # Update streak
        last_activity = user.get('last_activity')
        if last_activity:
            days_diff = (datetime.utcnow() - last_activity).days
            if days_diff == 1:
                new_streak = user.get('streak_days', 0) + 1
            elif days_diff > 1:
                new_streak = 1
            else:
                new_streak = user.get('streak_days', 0)
        else:
            new_streak = 1
        
        # Update user
        users_collection.update_one(
            {'_id': ObjectId(user_id)},
            {
                '$set': {
                    'eco_points': eco_points,
                    'streak_days': new_streak,
                    'last_activity': datetime.utcnow(),
                    'total_co2_saved': user.get('total_co2_saved', 0) + max(0, baseline_co2 - today_co2)
                }
            }
        )

class Dashboard(Resource):
    """Dashboard data endpoint"""
    
    @jwt_required()
    def get(self):
        user_id = get_jwt_identity()
        
        # Get user data
        user = users_collection.find_one({'_id': ObjectId(user_id)})
        if not user:
            return {'error': 'User not found'}, 404
        
        # Get today's activities
        today = datetime.utcnow().replace(hour=0, minute=0, second=0, microsecond=0)
        today_activities = list(activities_collection.find({
            'user_id': ObjectId(user_id),
            'timestamp': {'$gte': today}
        }))
        
        # Calculate today's CO2
        today_co2 = sum(activity['co2_emission'] for activity in today_activities)
        
        # Get weekly data for charts
        week_ago = today - timedelta(days=7)
        weekly_activities = list(activities_collection.find({
            'user_id': ObjectId(user_id),
            'timestamp': {'$gte': week_ago}
        }))
        
        # Process data for charts
        daily_co2 = {}
        category_breakdown = {}
        
        for activity in weekly_activities:
            date = activity['timestamp'].strftime('%Y-%m-%d')
            if date not in daily_co2:
                daily_co2[date] = 0
            daily_co2[date] += activity['co2_emission']
            
            category = activity['category']
            if category not in category_breakdown:
                category_breakdown[category] = 0
            category_breakdown[category] += activity['co2_emission']
        
        # Generate AI insights
        insights = self.generate_ai_insights(today_co2, category_breakdown, user)
        
        return {
            'user': {
                'username': user['username'],
                'eco_points': user['eco_points'],
                'streak_days': user['streak_days'],
                'badges': user['badges'],
                'title': user['title']
            },
            'today_co2': round(today_co2, 2),
            'daily_co2': daily_co2,
            'category_breakdown': category_breakdown,
            'insights': insights
        }
    
    def generate_ai_insights(self, today_co2, category_breakdown, user):
        """Generate AI-powered insights based on user data"""
        insights = []
        
        baseline = 16.0  # kg CO2 per day
        
        if today_co2 < baseline * 0.5:
            insights.append({
                'type': 'excellent',
                'message': 'Outstanding! You\'re emitting 50% less CO2 than average. Keep up the great work!',
                'icon': '🌟'
            })
        elif today_co2 < baseline * 0.8:
            insights.append({
                'type': 'good',
                'message': 'Great job! You\'re well below the average CO2 emission. Consider optimizing your biggest category.',
                'icon': '👍'
            })
        else:
            insights.append({
                'type': 'suggestion',
                'message': 'There\'s room for improvement. Focus on reducing your highest emission category.',
                'icon': '💡'
            })
        
        # Category-specific insights
        if category_breakdown:
            max_category = max(category_breakdown, key=category_breakdown.get)
            if max_category == 'transport' and category_breakdown[max_category] > 5:
                insights.append({
                    'type': 'suggestion',
                    'message': 'Consider walking or cycling for short trips to reduce transport emissions.',
                    'icon': '🚶'
                })
            elif max_category == 'food' and category_breakdown[max_category] > 3:
                insights.append({
                    'type': 'suggestion',
                    'message': 'Try incorporating more plant-based meals to reduce food-related emissions.',
                    'icon': '🥗'
                })
        
        return insights

class Leaderboard(Resource):
    """Leaderboard endpoint"""
    
    def get(self):
        # Get top 10 users by eco points
        top_users = list(users_collection.find(
            {'is_active': True},
            {'username': 1, 'eco_points': 1, 'streak_days': 1, 'title': 1, 'badges': 1}
        ).sort('eco_points', -1).limit(10))
        
        # Format response
        leaderboard = []
        for i, user in enumerate(top_users):
            leaderboard.append({
                'rank': i + 1,
                'username': user['username'],
                'eco_points': user['eco_points'],
                'streak_days': user['streak_days'],
                'title': user['title'],
                'badges': user.get('badges', [])
            })
        
        return {'leaderboard': leaderboard}

class EcoStore(Resource):
    """EcoStore products endpoint"""
    
    def get(self):
        # Get all products
        products = list(products_collection.find({'is_active': True}))
        
        # Format response
        formatted_products = []
        for product in products:
            formatted_products.append({
                'id': str(product['_id']),
                'name': product['name'],
                'description': product['description'],
                'price': product['price'],
                'eco_points_cost': product['eco_points_cost'],
                'image_url': product.get('image_url', ''),
                'category': product['category'],
                'sustainability_score': product['sustainability_score']
            })
        
        return {'products': formatted_products}

class ScratchCard(Resource):
    """Scratch card generation and redemption"""
    
    @jwt_required()
    def post(self):
        user_id = get_jwt_identity()
        data = request.get_json()
        
        if data.get('action') == 'generate':
            return self.generate_scratch_card(user_id)
        elif data.get('action') == 'redeem':
            return self.redeem_scratch_card(user_id, data.get('card_id'))
        else:
            return {'error': 'Invalid action'}, 400
    
    def generate_scratch_card(self, user_id):
        """Generate a new scratch card for the user"""
        user = users_collection.find_one({'_id': ObjectId(user_id)})
        if not user:
            return {'error': 'User not found'}, 404
        
        # Check if user has enough eco points (cost: 100 points)
        if user['eco_points'] < 100:
            return {'error': 'Insufficient eco points'}, 400
        
        # Generate scratch card
        card_id = ''.join(random.choices(string.ascii_uppercase + string.digits, k=8))
        
        # Random reward
        rewards = [
            {'type': 'discount', 'value': 10, 'description': '10% off next purchase'},
            {'type': 'discount', 'value': 20, 'description': '20% off next purchase'},
            {'type': 'points', 'value': 50, 'description': '50 bonus eco points'},
            {'type': 'points', 'value': 100, 'description': '100 bonus eco points'},
            {'type': 'free_shipping', 'value': 0, 'description': 'Free shipping on next order'}
        ]
        
        reward = random.choice(rewards)
        
        # Create scratch card document
        card_doc = {
            'card_id': card_id,
            'user_id': ObjectId(user_id),
            'reward': reward,
            'is_redeemed': False,
            'created_at': datetime.utcnow(),
            'expires_at': datetime.utcnow() + timedelta(days=30)
        }
        
        scratch_cards_collection.insert_one(card_doc)
        
        # Deduct eco points
        users_collection.update_one(
            {'_id': ObjectId(user_id)},
            {'$inc': {'eco_points': -100}}
        )
        
        return {
            'message': 'Scratch card generated successfully',
            'card_id': card_id,
            'cost': 100
        }
    
    def redeem_scratch_card(self, user_id, card_id):
        """Redeem a scratch card"""
        if not card_id:
            return {'error': 'Card ID required'}, 400
        
        card = scratch_cards_collection.find_one({
            'card_id': card_id,
            'user_id': ObjectId(user_id),
            'is_redeemed': False,
            'expires_at': {'$gt': datetime.utcnow()}
        })
        
        if not card:
            return {'error': 'Invalid or expired card'}, 400
        
        # Mark as redeemed
        scratch_cards_collection.update_one(
            {'_id': card['_id']},
            {'$set': {'is_redeemed': True, 'redeemed_at': datetime.utcnow()}}
        )
        
        # Apply reward
        reward = card['reward']
        if reward['type'] == 'points':
            users_collection.update_one(
                {'_id': ObjectId(user_id)},
                {'$inc': {'eco_points': reward['value']}}
            )
        
        return {
            'message': 'Scratch card redeemed successfully',
            'reward': reward
        }

# Health Check Endpoint
@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint for monitoring"""
    try:
        # Check database connection
        db.admin.command('ping')
        db_status = 'connected'
    except Exception as e:
        db_status = f'error: {str(e)}'
    
    return {
        'status': 'healthy',
        'timestamp': datetime.utcnow().isoformat(),
        'database': db_status,
        'version': '1.0.0',
        'environment': os.getenv('FLASK_ENV', 'development')
    }

# API Routes
api.add_resource(UserRegistration, '/api/auth/register')
api.add_resource(UserLogin, '/api/auth/login')
api.add_resource(ActivityLogging, '/api/activities')
api.add_resource(Dashboard, '/api/dashboard')
api.add_resource(Leaderboard, '/api/leaderboard')
api.add_resource(EcoStore, '/api/store')
api.add_resource(ScratchCard, '/api/scratch-card')

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
