"""
EcoPulse Database Seeder
Seeds the database with sample data for products, stores, and initial users.
"""

import os
from pymongo import MongoClient
from datetime import datetime
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# MongoDB connection
MONGO_URI = os.getenv('MONGO_URI', 'mongodb://localhost:27017/ecopulse')
client = MongoClient(MONGO_URI)
db = client.ecopulse

def seed_products():
    """Seed the products collection with eco-friendly items"""
    products = [
        {
            'name': 'Bamboo Toothbrush Set',
            'description': 'Eco-friendly bamboo toothbrushes with biodegradable bristles',
            'price': 12.99,
            'eco_points_cost': 150,
            'category': 'personal_care',
            'sustainability_score': 9.5,
            'image_url': 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400',
            'is_active': True,
            'created_at': datetime.utcnow()
        },
        {
            'name': 'Reusable Water Bottle',
            'description': 'Stainless steel water bottle with leak-proof design',
            'price': 24.99,
            'eco_points_cost': 200,
            'category': 'kitchen',
            'sustainability_score': 9.0,
            'image_url': 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400',
            'is_active': True,
            'created_at': datetime.utcnow()
        },
        {
            'name': 'Solar Phone Charger',
            'description': 'Portable solar charger for phones and small devices',
            'price': 49.99,
            'eco_points_cost': 400,
            'category': 'electronics',
            'sustainability_score': 8.5,
            'image_url': 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400',
            'is_active': True,
            'created_at': datetime.utcnow()
        },
        {
            'name': 'Organic Cotton Tote Bag',
            'description': 'Large organic cotton tote bag for shopping',
            'price': 18.99,
            'eco_points_cost': 120,
            'category': 'fashion',
            'sustainability_score': 9.2,
            'image_url': 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400',
            'is_active': True,
            'created_at': datetime.utcnow()
        },
        {
            'name': 'LED Light Bulbs Pack',
            'description': 'Energy-efficient LED light bulbs (4-pack)',
            'price': 29.99,
            'eco_points_cost': 250,
            'category': 'home',
            'sustainability_score': 8.8,
            'image_url': 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400',
            'is_active': True,
            'created_at': datetime.utcnow()
        },
        {
            'name': 'Compost Bin',
            'description': 'Indoor compost bin for organic waste',
            'price': 39.99,
            'eco_points_cost': 300,
            'category': 'home',
            'sustainability_score': 9.8,
            'image_url': 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400',
            'is_active': True,
            'created_at': datetime.utcnow()
        },
        {
            'name': 'Beeswax Wraps Set',
            'description': 'Reusable beeswax wraps for food storage',
            'price': 22.99,
            'eco_points_cost': 180,
            'category': 'kitchen',
            'sustainability_score': 9.3,
            'image_url': 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400',
            'is_active': True,
            'created_at': datetime.utcnow()
        },
        {
            'name': 'Eco-Friendly Laundry Detergent',
            'description': 'Plant-based laundry detergent (1L)',
            'price': 16.99,
            'eco_points_cost': 130,
            'category': 'cleaning',
            'sustainability_score': 8.7,
            'image_url': 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400',
            'is_active': True,
            'created_at': datetime.utcnow()
        }
    ]
    
    # Clear existing products
    db.products.delete_many({})
    
    # Insert new products
    result = db.products.insert_many(products)
    print(f"Inserted {len(result.inserted_ids)} products")
    
    return result.inserted_ids

def seed_stores():
    """Seed the stores collection with partner stores"""
    stores = [
        {
            'name': 'EcoLife Store',
            'description': 'Your one-stop shop for sustainable living',
            'website': 'https://ecolife.example.com',
            'discount_percentage': 15,
            'eco_points_multiplier': 1.2,
            'is_active': True,
            'created_at': datetime.utcnow()
        },
        {
            'name': 'Green Market',
            'description': 'Organic and eco-friendly products',
            'website': 'https://greenmarket.example.com',
            'discount_percentage': 10,
            'eco_points_multiplier': 1.1,
            'is_active': True,
            'created_at': datetime.utcnow()
        },
        {
            'name': 'Sustainable Living Co.',
            'description': 'Premium sustainable lifestyle products',
            'website': 'https://sustainable.example.com',
            'discount_percentage': 20,
            'eco_points_multiplier': 1.5,
            'is_active': True,
            'created_at': datetime.utcnow()
        }
    ]
    
    # Clear existing stores
    db.stores.delete_many({})
    
    # Insert new stores
    result = db.stores.insert_many(stores)
    print(f"Inserted {len(result.inserted_ids)} stores")
    
    return result.inserted_ids

def seed_sample_users():
    """Seed the users collection with sample users for leaderboard"""
    import bcrypt
    
    users = [
        {
            'username': 'EcoWarrior',
            'email': 'ecowarrior@example.com',
            'password': bcrypt.hashpw('password123'.encode('utf-8'), bcrypt.gensalt()),
            'eco_points': 2500,
            'streak_days': 15,
            'last_activity': datetime.utcnow(),
            'badges': ['eco_champion', 'streak_master', 'carbon_saver'],
            'title': 'Eco Champion',
            'total_co2_saved': 45.2,
            'created_at': datetime.utcnow() - timedelta(days=30),
            'is_active': True
        },
        {
            'username': 'GreenThumb',
            'email': 'greenthumb@example.com',
            'password': bcrypt.hashpw('password123'.encode('utf-8'), bcrypt.gensalt()),
            'eco_points': 1800,
            'streak_days': 8,
            'last_activity': datetime.utcnow(),
            'badges': ['plant_lover', 'energy_saver'],
            'title': 'Green Enthusiast',
            'total_co2_saved': 32.1,
            'created_at': datetime.utcnow() - timedelta(days=20),
            'is_active': True
        },
        {
            'username': 'CarbonCrusher',
            'email': 'carboncrusher@example.com',
            'password': bcrypt.hashpw('password123'.encode('utf-8'), bcrypt.gensalt()),
            'eco_points': 3200,
            'streak_days': 25,
            'last_activity': datetime.utcnow(),
            'badges': ['eco_champion', 'streak_master', 'carbon_saver', 'zero_waste'],
            'title': 'Eco Legend',
            'total_co2_saved': 67.8,
            'created_at': datetime.utcnow() - timedelta(days=45),
            'is_active': True
        },
        {
            'username': 'SustainableSue',
            'email': 'sustainable@example.com',
            'password': bcrypt.hashpw('password123'.encode('utf-8'), bcrypt.gensalt()),
            'eco_points': 1200,
            'streak_days': 5,
            'last_activity': datetime.utcnow(),
            'badges': ['recycler'],
            'title': 'Eco Beginner',
            'total_co2_saved': 18.5,
            'created_at': datetime.utcnow() - timedelta(days=10),
            'is_active': True
        },
        {
            'username': 'EcoExplorer',
            'email': 'ecoexplorer@example.com',
            'password': bcrypt.hashpw('password123'.encode('utf-8'), bcrypt.gensalt()),
            'eco_points': 2100,
            'streak_days': 12,
            'last_activity': datetime.utcnow(),
            'badges': ['transport_hero', 'energy_saver'],
            'title': 'Eco Explorer',
            'total_co2_saved': 38.9,
            'created_at': datetime.utcnow() - timedelta(days=25),
            'is_active': True
        }
    ]
    
    # Clear existing users
    db.users.delete_many({})
    
    # Insert new users
    result = db.users.insert_many(users)
    print(f"Inserted {len(result.inserted_ids)} sample users")
    
    return result.inserted_ids

def main():
    """Main seeding function"""
    print("Starting database seeding...")
    
    try:
        # Seed collections
        seed_products()
        seed_stores()
        seed_sample_users()
        
        print("Database seeding completed successfully!")
        
    except Exception as e:
        print(f"Error during seeding: {e}")
        raise

if __name__ == '__main__':
    from datetime import timedelta
    main()
