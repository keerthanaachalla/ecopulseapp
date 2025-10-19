"""
Unit tests for ML trainer functionality
"""

import pytest
import pandas as pd
import numpy as np
from unittest.mock import patch, MagicMock
import sys
import os

# Add the backend directory to the path
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from train_model import calculate_co2_emission, generate_sample_data

class TestMLTrainer:
    """Test cases for ML trainer functions"""
    
    def test_calculate_co2_emission_food(self):
        """Test CO2 emission calculation for food items"""
        # Test beef emission
        beef_emission = calculate_co2_emission('beef', 'food', 1.0, 'kg')
        assert beef_emission == 27.0
        
        # Test vegetables emission
        veg_emission = calculate_co2_emission('vegetables', 'food', 1.0, 'kg')
        assert veg_emission == 2.0
        
        # Test unit conversion (grams to kg)
        beef_grams = calculate_co2_emission('beef', 'food', 1000, 'grams')
        assert beef_grams == 27.0
    
    def test_calculate_co2_emission_transport(self):
        """Test CO2 emission calculation for transport"""
        # Test car emission
        car_emission = calculate_co2_emission('car', 'transport', 10, 'km')
        assert car_emission == 1.92
        
        # Test bicycle emission (should be 0)
        bike_emission = calculate_co2_emission('bicycle', 'transport', 10, 'km')
        assert bike_emission == 0.0
    
    def test_calculate_co2_emission_electricity(self):
        """Test CO2 emission calculation for electricity"""
        # Test coal power
        coal_emission = calculate_co2_emission('coal', 'electricity', 10, 'kWh')
        assert coal_emission == 8.2
        
        # Test solar power
        solar_emission = calculate_co2_emission('solar', 'electricity', 10, 'kWh')
        assert solar_emission == 0.41
    
    def test_calculate_co2_emission_activities(self):
        """Test CO2 emission calculation for daily activities"""
        # Test heating
        heating_emission = calculate_co2_emission('heating', 'activities', 2, 'hours')
        assert heating_emission == 0.4
        
        # Test unit conversion (minutes to hours)
        heating_minutes = calculate_co2_emission('heating', 'activities', 120, 'minutes')
        assert heating_minutes == 0.4
    
    def test_generate_sample_data(self):
        """Test sample data generation"""
        data = generate_sample_data(100)
        
        # Check data structure
        assert isinstance(data, pd.DataFrame)
        assert len(data) == 100
        
        # Check required columns
        required_columns = [
            'meal_type', 'transport_type', 'electricity_type', 'activity_type',
            'value', 'is_eco_friendly', 'is_high_emission', 'is_medium_emission',
            'is_low_emission', 'is_zero_emission', 'co2_emission'
        ]
        for col in required_columns:
            assert col in data.columns
        
        # Check data types
        assert data['value'].dtype in [np.float64, np.int64]
        assert data['co2_emission'].dtype in [np.float64, np.int64]
        
        # Check binary columns
        binary_columns = [
            'meal_type', 'transport_type', 'electricity_type', 'activity_type',
            'is_eco_friendly', 'is_high_emission', 'is_medium_emission',
            'is_low_emission', 'is_zero_emission'
        ]
        for col in binary_columns:
            assert set(data[col].unique()).issubset({0, 1})
    
    def test_generate_sample_data_categories(self):
        """Test that sample data covers all categories"""
        data = generate_sample_data(1000)
        
        # Check that all categories are represented
        assert data['meal_type'].sum() > 0
        assert data['transport_type'].sum() > 0
        assert data['electricity_type'].sum() > 0
        assert data['activity_type'].sum() > 0
        
        # Check that only one category is active per row
        category_sums = data[['meal_type', 'transport_type', 'electricity_type', 'activity_type']].sum(axis=1)
        assert (category_sums == 1).all()
    
    def test_co2_emission_negative_values(self):
        """Test that negative values are handled correctly"""
        # Should not return negative emissions
        emission = calculate_co2_emission('beef', 'food', -1, 'kg')
        assert emission >= 0
    
    def test_unknown_activity_type(self):
        """Test handling of unknown activity types"""
        # Should use default factor
        emission = calculate_co2_emission('unknown', 'food', 1, 'kg')
        assert emission == 0.1  # Default factor
    
    def test_unknown_category(self):
        """Test handling of unknown categories"""
        # Should use default factor
        emission = calculate_co2_emission('beef', 'unknown', 1, 'kg')
        assert emission == 0.1  # Default factor

if __name__ == '__main__':
    pytest.main([__file__])
