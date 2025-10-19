#!/usr/bin/env python3
"""
EcoPulse Complete Application Test Script
This script tests all major functionality of the EcoPulse application
"""

import requests
import json
import time
import sys
from datetime import datetime

# Configuration
BACKEND_URL = "http://localhost:5000"
FRONTEND_URL = "http://localhost:3000"

def test_backend_health():
    """Test backend health endpoint"""
    print("Testing backend health...")
    try:
        response = requests.get(f"{BACKEND_URL}/api/health", timeout=5)
        if response.status_code == 200:
            data = response.json()
            print(f"✅ Backend is healthy: {data['status']}")
            print(f"   Database: {data['database']}")
            print(f"   Version: {data['version']}")
            return True
        else:
            print(f"❌ Backend health check failed: {response.status_code}")
            return False
    except Exception as e:
        print(f"❌ Backend health check error: {e}")
        return False

def test_user_registration():
    """Test user registration"""
    print("\n🔍 Testing user registration...")
    try:
        user_data = {
            "username": "testuser",
            "email": "test@example.com",
            "password": "testpass123"
        }
        response = requests.post(f"{BACKEND_URL}/api/auth/register", json=user_data, timeout=10)
        if response.status_code == 201:
            print("✅ User registration successful")
            return True
        elif response.status_code == 400 and "already exists" in response.text:
            print("✅ User already exists (expected)")
            return True
        else:
            print(f"❌ User registration failed: {response.status_code} - {response.text}")
            return False
    except Exception as e:
        print(f"❌ User registration error: {e}")
        return False

def test_user_login():
    """Test user login"""
    print("\n🔍 Testing user login...")
    try:
        login_data = {
            "email": "test@example.com",
            "password": "testpass123"
        }
        response = requests.post(f"{BACKEND_URL}/api/auth/login", json=login_data, timeout=10)
        if response.status_code == 200:
            data = response.json()
            print("✅ User login successful")
            print(f"   Token received: {len(data.get('access_token', ''))} characters")
            return data.get('access_token')
        else:
            print(f"❌ User login failed: {response.status_code} - {response.text}")
            return None
    except Exception as e:
        print(f"❌ User login error: {e}")
        return None

def test_activity_logging(token):
    """Test activity logging"""
    print("\n🔍 Testing activity logging...")
    try:
        headers = {"Authorization": f"Bearer {token}"}
        activity_data = {
            "user_id": "testuser",
            "activity_type": "food",
            "timestamp": datetime.utcnow().isoformat(),
            "details": {
                "meal_type": "Lunch",
                "item": "Vegetarian Pasta",
                "quantity": 200,
                "dietary_preference": "Vegetarian"
            },
            "notes": "Test activity"
        }
        response = requests.post(f"{BACKEND_URL}/api/activities", json=activity_data, headers=headers, timeout=10)
        if response.status_code == 201:
            print("✅ Activity logging successful")
            return True
        else:
            print(f"❌ Activity logging failed: {response.status_code} - {response.text}")
            return False
    except Exception as e:
        print(f"❌ Activity logging error: {e}")
        return False

def test_dashboard_data(token):
    """Test dashboard data retrieval"""
    print("\n🔍 Testing dashboard data...")
    try:
        headers = {"Authorization": f"Bearer {token}"}
        response = requests.get(f"{BACKEND_URL}/api/dashboard", headers=headers, timeout=10)
        if response.status_code == 200:
            data = response.json()
            print("✅ Dashboard data retrieved successfully")
            print(f"   Total CO2 today: {data.get('total_co2_today', 0)} kg")
            print(f"   AI insights: {len(data.get('ai_insights', []))} items")
            return True
        else:
            print(f"❌ Dashboard data failed: {response.status_code} - {response.text}")
            return False
    except Exception as e:
        print(f"❌ Dashboard data error: {e}")
        return False

def test_leaderboard():
    """Test leaderboard data"""
    print("\n🔍 Testing leaderboard...")
    try:
        response = requests.get(f"{BACKEND_URL}/api/leaderboard", timeout=10)
        if response.status_code == 200:
            data = response.json()
            print("✅ Leaderboard data retrieved successfully")
            print(f"   Top users: {len(data.get('top_users', []))} items")
            return True
        else:
            print(f"❌ Leaderboard failed: {response.status_code} - {response.text}")
            return False
    except Exception as e:
        print(f"❌ Leaderboard error: {e}")
        return False

def test_ecostore():
    """Test EcoStore data"""
    print("\n🔍 Testing EcoStore...")
    try:
        response = requests.get(f"{BACKEND_URL}/api/store", timeout=10)
        if response.status_code == 200:
            data = response.json()
            print("✅ EcoStore data retrieved successfully")
            print(f"   Products: {len(data.get('products', []))} items")
            return True
        else:
            print(f"❌ EcoStore failed: {response.status_code} - {response.text}")
            return False
    except Exception as e:
        print(f"❌ EcoStore error: {e}")
        return False

def test_frontend_access():
    """Test frontend accessibility"""
    print("\n🔍 Testing frontend access...")
    try:
        response = requests.get(FRONTEND_URL, timeout=10)
        if response.status_code == 200:
            print("✅ Frontend is accessible")
            return True
        else:
            print(f"❌ Frontend access failed: {response.status_code}")
            return False
    except Exception as e:
        print(f"❌ Frontend access error: {e}")
        return False

def main():
    """Run all tests"""
    print("EcoPulse Complete Application Test")
    print("=" * 50)
    
    tests_passed = 0
    total_tests = 8
    
    # Test backend health
    if test_backend_health():
        tests_passed += 1
    
    # Test user registration
    if test_user_registration():
        tests_passed += 1
    
    # Test user login
    token = test_user_login()
    if token:
        tests_passed += 1
        
        # Test authenticated endpoints
        if test_activity_logging(token):
            tests_passed += 1
        
        if test_dashboard_data(token):
            tests_passed += 1
    
    # Test public endpoints
    if test_leaderboard():
        tests_passed += 1
    
    if test_ecostore():
        tests_passed += 1
    
    # Test frontend
    if test_frontend_access():
        tests_passed += 1
    
    # Summary
    print("\n" + "=" * 50)
    print(f"🎯 Test Results: {tests_passed}/{total_tests} tests passed")
    
    if tests_passed == total_tests:
        print("🎉 All tests passed! EcoPulse is 100% functional!")
        return True
    else:
        print(f"⚠️  {total_tests - tests_passed} tests failed. Please check the issues above.")
        return False

if __name__ == "__main__":
    success = main()
    sys.exit(0 if success else 1)
