// MongoDB initialization script
db = db.getSiblingDB('ecopulse');

// Create collections
db.createCollection('users');
db.createCollection('activities');
db.createCollection('products');
db.createCollection('stores');
db.createCollection('purchases');
db.createCollection('scratch_cards');
db.createCollection('leaderboard');

// Create indexes for better performance
db.users.createIndex({ "email": 1 }, { unique: true });
db.users.createIndex({ "username": 1 }, { unique: true });
db.activities.createIndex({ "user_id": 1, "timestamp": -1 });
db.activities.createIndex({ "timestamp": -1 });
db.products.createIndex({ "category": 1 });
db.products.createIndex({ "is_active": 1 });
db.scratch_cards.createIndex({ "user_id": 1 });
db.scratch_cards.createIndex({ "card_id": 1 }, { unique: true });
db.leaderboard.createIndex({ "eco_points": -1 });

print('EcoPulse database initialized successfully!');
