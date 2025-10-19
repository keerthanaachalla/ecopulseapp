#!/usr/bin/env python3
"""
EcoPulse Simple Test Script
"""

import requests
import json
import time
import sys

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
            print(f"SUCCESS: Backend is healthy: {data['status']}")
            return True
        else:
            print(f"FAILED: Backend health check failed: {response.status_code}")
            return False
    except Exception as e:
        print(f"ERROR: Backend health check error: {e}")
        return False

def test_frontend_access():
    """Test frontend accessibility"""
    print("Testing frontend access...")
    try:
        response = requests.get(FRONTEND_URL, timeout=10)
        if response.status_code == 200:
            print("SUCCESS: Frontend is accessible")
            return True
        else:
            print(f"FAILED: Frontend access failed: {response.status_code}")
            return False
    except Exception as e:
        print(f"ERROR: Frontend access error: {e}")
        return False

def main():
    """Run all tests"""
    print("EcoPulse Application Test")
    print("=" * 50)
    
    tests_passed = 0
    total_tests = 2
    
    # Test backend health
    if test_backend_health():
        tests_passed += 1
    
    # Test frontend
    if test_frontend_access():
        tests_passed += 1
    
    # Summary
    print("\n" + "=" * 50)
    print(f"Test Results: {tests_passed}/{total_tests} tests passed")
    
    if tests_passed == total_tests:
        print("SUCCESS: All tests passed! EcoPulse is working!")
        return True
    else:
        print(f"WARNING: {total_tests - tests_passed} tests failed.")
        return False

if __name__ == "__main__":
    success = main()
    sys.exit(0 if success else 1)
