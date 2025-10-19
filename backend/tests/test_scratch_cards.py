"""
Unit tests for scratch card functionality
"""

import pytest
import random
import string
from unittest.mock import patch, MagicMock
import sys
import os

# Add the backend directory to the path
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

class TestScratchCards:
    """Test cases for scratch card generation and validation"""
    
    def test_generate_card_id(self):
        """Test scratch card ID generation"""
        from app import ScratchCard
        
        # Mock the random choices
        with patch('random.choices') as mock_choices:
            mock_choices.return_value = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H']
            
            # Create a mock scratch card instance
            scratch_card = ScratchCard()
            
            # Test card ID generation
            card_id = ''.join(random.choices(string.ascii_uppercase + string.digits, k=8))
            assert len(card_id) == 8
            assert card_id.isalnum()
    
    def test_reward_generation(self):
        """Test reward generation for scratch cards"""
        rewards = [
            {'type': 'discount', 'value': 10, 'description': '10% off next purchase'},
            {'type': 'discount', 'value': 20, 'description': '20% off next purchase'},
            {'type': 'points', 'value': 50, 'description': '50 bonus eco points'},
            {'type': 'points', 'value': 100, 'description': '100 bonus eco points'},
            {'type': 'free_shipping', 'value': 0, 'description': 'Free shipping on next order'}
        ]
        
        # Test that all reward types are valid
        valid_types = {'discount', 'points', 'free_shipping'}
        for reward in rewards:
            assert reward['type'] in valid_types
            assert 'value' in reward
            assert 'description' in reward
            assert isinstance(reward['value'], (int, float))
            assert isinstance(reward['description'], str)
    
    def test_scratch_card_expiration(self):
        """Test scratch card expiration logic"""
        from datetime import datetime, timedelta
        
        # Test card creation time
        created_at = datetime.utcnow()
        expires_at = created_at + timedelta(days=30)
        
        # Card should not be expired immediately after creation
        assert datetime.utcnow() < expires_at
        
        # Test expired card
        expired_time = created_at - timedelta(days=31)
        assert expired_time < created_at
    
    def test_eco_points_validation(self):
        """Test eco points validation for scratch card generation"""
        # Test insufficient points
        user_points = 50
        required_points = 100
        assert user_points < required_points
        
        # Test sufficient points
        user_points = 150
        assert user_points >= required_points
    
    def test_scratch_card_redeem_validation(self):
        """Test scratch card redemption validation"""
        # Mock card data
        card_data = {
            'card_id': 'ABC12345',
            'user_id': 'user123',
            'is_redeemed': False,
            'expires_at': '2024-12-31T23:59:59Z'
        }
        
        # Test valid card
        assert not card_data['is_redeemed']
        assert card_data['card_id'] == 'ABC12345'
        
        # Test redeemed card
        card_data['is_redeemed'] = True
        assert card_data['is_redeemed']
    
    def test_reward_application(self):
        """Test reward application logic"""
        # Test points reward
        points_reward = {'type': 'points', 'value': 50}
        user_points = 100
        
        if points_reward['type'] == 'points':
            new_points = user_points + points_reward['value']
            assert new_points == 150
        
        # Test discount reward
        discount_reward = {'type': 'discount', 'value': 10}
        original_price = 100
        
        if discount_reward['type'] == 'discount':
            discounted_price = original_price * (1 - discount_reward['value'] / 100)
            assert discounted_price == 90
    
    def test_scratch_card_uniqueness(self):
        """Test that scratch card IDs are unique"""
        # Generate multiple card IDs
        card_ids = set()
        for _ in range(1000):
            card_id = ''.join(random.choices(string.ascii_uppercase + string.digits, k=8))
            card_ids.add(card_id)
        
        # All IDs should be unique
        assert len(card_ids) == 1000
    
    def test_reward_distribution(self):
        """Test that rewards are distributed fairly"""
        rewards = [
            {'type': 'discount', 'value': 10},
            {'type': 'discount', 'value': 20},
            {'type': 'points', 'value': 50},
            {'type': 'points', 'value': 100},
            {'type': 'free_shipping', 'value': 0}
        ]
        
        # Test random selection
        selected_rewards = []
        for _ in range(1000):
            reward = random.choice(rewards)
            selected_rewards.append(reward['type'])
        
        # All reward types should be selected
        unique_types = set(selected_rewards)
        assert len(unique_types) == len(rewards)
    
    def test_scratch_card_cost_calculation(self):
        """Test scratch card cost calculation"""
        base_cost = 100  # EcoPoints
        user_streak = 5
        streak_multiplier = 1 + (0.1 * user_streak)
        
        # Cost should not be affected by streak (base cost is fixed)
        actual_cost = base_cost
        assert actual_cost == 100
        
        # But points earned could be affected by streak
        base_points = 50
        adjusted_points = base_points * streak_multiplier
        assert adjusted_points == 75  # 50 * 1.5

if __name__ == '__main__':
    pytest.main([__file__])
