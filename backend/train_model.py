"""
EcoPulse ML Model Trainer
Trains a RandomForestRegressor to predict CO2 emissions based on user activities.
"""

import pandas as pd
import numpy as np
from sklearn.ensemble import RandomForestRegressor
from sklearn.model_selection import train_test_split
from sklearn.metrics import mean_squared_error, r2_score
import pickle
import os

def generate_sample_data(n_samples=1000):
    """Generate sample training data for the ML model"""
    np.random.seed(42)
    
    data = []
    
    for _ in range(n_samples):
        # Random activity type
        activity_types = ['beef', 'chicken', 'fish', 'vegetables', 'fruits', 'dairy', 'grains']
        transport_types = ['car', 'bus', 'train', 'plane', 'motorcycle', 'bicycle', 'walking']
        electricity_types = ['coal', 'natural_gas', 'oil', 'solar', 'wind', 'hydro', 'nuclear']
        activity_categories = ['heating', 'cooling', 'cooking', 'laundry', 'showering']
        
        # Random category
        category = np.random.choice(['food', 'transport', 'electricity', 'activities'])
        
        if category == 'food':
            activity_type = np.random.choice(activity_types)
            value = np.random.uniform(0.1, 2.0)  # kg
            unit = 'kg'
        elif category == 'transport':
            activity_type = np.random.choice(transport_types)
            value = np.random.uniform(1, 100)  # km
            unit = 'km'
        elif category == 'electricity':
            activity_type = np.random.choice(electricity_types)
            value = np.random.uniform(0.1, 50)  # kWh
            unit = 'kWh'
        else:  # activities
            activity_type = np.random.choice(activity_categories)
            value = np.random.uniform(0.1, 8)  # hours
            unit = 'hours'
        
        # Calculate actual CO2 emission
        co2_emission = calculate_co2_emission(activity_type, category, value, unit)
        
        # Feature engineering
        features = {
            'meal_type': 1 if category == 'food' else 0,
            'transport_type': 1 if category == 'transport' else 0,
            'electricity_type': 1 if category == 'electricity' else 0,
            'activity_type': 1 if category == 'activities' else 0,
            'value': value,
            'is_eco_friendly': 1 if activity_type in ['vegetables', 'fruits', 'bicycle', 'walking', 'solar', 'wind', 'hydro'] else 0,
            'is_high_emission': 1 if activity_type in ['beef', 'car', 'plane', 'coal'] else 0,
            'is_medium_emission': 1 if activity_type in ['chicken', 'bus', 'natural_gas', 'heating'] else 0,
            'is_low_emission': 1 if activity_type in ['fish', 'train', 'oil', 'cooking'] else 0,
            'is_zero_emission': 1 if activity_type in ['bicycle', 'walking', 'solar', 'wind', 'hydro', 'nuclear'] else 0
        }
        
        data.append({
            **features,
            'co2_emission': co2_emission
        })
    
    return pd.DataFrame(data)

def calculate_co2_emission(activity_type, category, value, unit):
    """Calculate CO2 emission based on activity type and category"""
    emission_factors = {
        'food': {
            'beef': 27.0,
            'chicken': 6.9,
            'fish': 3.0,
            'vegetables': 2.0,
            'fruits': 1.0,
            'dairy': 3.2,
            'grains': 2.0
        },
        'transport': {
            'car': 0.192,
            'bus': 0.089,
            'train': 0.041,
            'plane': 0.285,
            'motorcycle': 0.103,
            'bicycle': 0.0,
            'walking': 0.0
        },
        'electricity': {
            'coal': 0.820,
            'natural_gas': 0.490,
            'oil': 0.650,
            'solar': 0.041,
            'wind': 0.011,
            'hydro': 0.024,
            'nuclear': 0.012
        },
        'activities': {
            'heating': 0.200,
            'cooling': 0.300,
            'cooking': 0.150,
            'laundry': 0.100,
            'showering': 0.050
        }
    }
    
    factor = emission_factors.get(category, {}).get(activity_type, 0.1)
    
    # Convert units if necessary
    if unit == 'grams' and category == 'food':
        value = value / 1000
    elif unit == 'minutes' and category == 'activities':
        value = value / 60
    
    return round(factor * value, 2)

def train_model():
    """Train the RandomForestRegressor model"""
    print("Generating sample data...")
    df = generate_sample_data(5000)
    
    print("Preparing features and target...")
    feature_columns = [col for col in df.columns if col != 'co2_emission']
    X = df[feature_columns]
    y = df['co2_emission']
    
    print("Splitting data...")
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
    
    print("Training RandomForestRegressor...")
    model = RandomForestRegressor(
        n_estimators=100,
        max_depth=10,
        min_samples_split=5,
        min_samples_leaf=2,
        random_state=42
    )
    
    model.fit(X_train, y_train)
    
    print("Evaluating model...")
    y_pred = model.predict(X_test)
    mse = mean_squared_error(y_test, y_pred)
    r2 = r2_score(y_test, y_pred)
    
    print(f"Model Performance:")
    print(f"  Mean Squared Error: {mse:.4f}")
    print(f"  R² Score: {r2:.4f}")
    
    # Save the model
    model_path = 'eco_model.pkl'
    with open(model_path, 'wb') as f:
        pickle.dump(model, f)
    
    print(f"Model saved to {model_path}")
    
    # Save feature names for later use
    feature_info = {
        'feature_names': feature_columns,
        'model_performance': {
            'mse': mse,
            'r2': r2
        }
    }
    
    with open('model_info.pkl', 'wb') as f:
        pickle.dump(feature_info, f)
    
    print("Model training completed successfully!")
    return model

def predict_co2_emission(activity_type, category, value, unit):
    """Predict CO2 emission using the trained model"""
    try:
        with open('eco_model.pkl', 'rb') as f:
            model = pickle.load(f)
        
        with open('model_info.pkl', 'rb') as f:
            feature_info = pickle.load(f)
        
        # Prepare features
        features = {
            'meal_type': 1 if category == 'food' else 0,
            'transport_type': 1 if category == 'transport' else 0,
            'electricity_type': 1 if category == 'electricity' else 0,
            'activity_type': 1 if category == 'activities' else 0,
            'value': value,
            'is_eco_friendly': 1 if activity_type in ['vegetables', 'fruits', 'bicycle', 'walking', 'solar', 'wind', 'hydro'] else 0,
            'is_high_emission': 1 if activity_type in ['beef', 'car', 'plane', 'coal'] else 0,
            'is_medium_emission': 1 if activity_type in ['chicken', 'bus', 'natural_gas', 'heating'] else 0,
            'is_low_emission': 1 if activity_type in ['fish', 'train', 'oil', 'cooking'] else 0,
            'is_zero_emission': 1 if activity_type in ['bicycle', 'walking', 'solar', 'wind', 'hydro', 'nuclear'] else 0
        }
        
        # Convert to DataFrame
        feature_df = pd.DataFrame([features])
        
        # Ensure all required features are present
        for feature in feature_info['feature_names']:
            if feature not in feature_df.columns:
                feature_df[feature] = 0
        
        # Reorder columns to match training data
        feature_df = feature_df[feature_info['feature_names']]
        
        # Make prediction
        prediction = model.predict(feature_df)[0]
        return max(0, prediction)  # Ensure non-negative prediction
        
    except FileNotFoundError:
        print("Model not found. Please run train_model.py first.")
        return calculate_co2_emission(activity_type, category, value, unit)

if __name__ == '__main__':
    train_model()
