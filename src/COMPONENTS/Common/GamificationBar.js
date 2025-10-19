import React from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../../contexts/AuthContext';
import { FaLeaf, FaFire, FaTrophy, FaStar, FaCrown, FaMedal } from 'react-icons/fa';

const GamificationBar = () => {
  const { user } = useAuth();

  if (!user) return null;

  const getTitleIcon = (title) => {
    switch (title) {
      case 'Eco Legend':
        return <FaCrown className="h-5 w-5 text-yellow-500" />;
      case 'Eco Champion':
        return <FaTrophy className="h-5 w-5 text-yellow-600" />;
      case 'Eco Explorer':
        return <FaStar className="h-5 w-5 text-blue-500" />;
      case 'Green Enthusiast':
        return <FaLeaf className="h-5 w-5 text-green-500" />;
      default:
        return <FaMedal className="h-5 w-5 text-gray-500" />;
    }
  };

  const getBadgeIcon = (badge) => {
    switch (badge) {
      case 'eco_champion':
        return <FaCrown className="h-4 w-4 text-yellow-500" />;
      case 'streak_master':
        return <FaFire className="h-4 w-4 text-orange-500" />;
      case 'carbon_saver':
        return <FaLeaf className="h-4 w-4 text-green-500" />;
      case 'zero_waste':
        return <FaStar className="h-4 w-4 text-blue-500" />;
      default:
        return <FaMedal className="h-4 w-4 text-gray-400" />;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl shadow-lg p-6 mb-8"
    >
      <div className="flex flex-col lg:flex-row items-center justify-between space-y-4 lg:space-y-0">
        {/* User Info */}
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 bg-eco-green rounded-full flex items-center justify-center">
            <span className="text-2xl font-bold text-eco-dark-green">
              {user.username?.charAt(0).toUpperCase()}
            </span>
          </div>
          <div>
            <h2 className="text-xl font-bold text-eco-dark-green">{user.username}</h2>
            <div className="flex items-center space-x-2">
              {getTitleIcon(user.title)}
              <span className="text-sm text-gray-600">{user.title}</span>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Eco Points */}
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-2">
              <FaLeaf className="h-6 w-6 text-eco-green" />
              <span className="text-2xl font-bold text-eco-green">{user.eco_points || 0}</span>
            </div>
            <p className="text-sm text-gray-600">EcoPoints</p>
          </div>

          {/* Streak */}
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-2">
              <FaFire className="h-6 w-6 text-eco-orange" />
              <span className="text-2xl font-bold text-eco-orange">{user.streak_days || 0}</span>
            </div>
            <p className="text-sm text-gray-600">Day Streak</p>
          </div>

          {/* CO2 Saved */}
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-2">
              <span className="text-2xl">🌱</span>
              <span className="text-2xl font-bold text-eco-dark-green">
                {user.total_co2_saved?.toFixed(1) || 0}
              </span>
            </div>
            <p className="text-sm text-gray-600">kg CO₂ Saved</p>
          </div>

          {/* Badges Count */}
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-2">
              <FaTrophy className="h-6 w-6 text-eco-purple" />
              <span className="text-2xl font-bold text-eco-purple">
                {user.badges?.length || 0}
              </span>
            </div>
            <p className="text-sm text-gray-600">Badges</p>
          </div>
        </div>

        {/* Recent Badges */}
        <div className="flex flex-col items-center space-y-2">
          <p className="text-sm font-medium text-eco-dark-green">Recent Badges</p>
          <div className="flex space-x-2">
            {user.badges?.slice(0, 3).map((badge, index) => (
              <motion.div
                key={index}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className="w-8 h-8 bg-eco-teal rounded-full flex items-center justify-center"
                title={badge.replace('_', ' ').toUpperCase()}
              >
                {getBadgeIcon(badge)}
              </motion.div>
            ))}
            {user.badges?.length > 3 && (
              <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-xs font-bold text-gray-500">
                +{user.badges.length - 3}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Progress Bar for Next Level */}
      <div className="mt-6">
        <div className="flex justify-between text-sm text-gray-600 mb-2">
          <span>Progress to next level</span>
          <span>{user.eco_points || 0} / 1000 points</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${Math.min(((user.eco_points || 0) / 1000) * 100, 100)}%` }}
            transition={{ duration: 1, delay: 0.5 }}
            className="bg-gradient-to-r from-eco-green to-eco-cyan h-3 rounded-full"
          />
        </div>
      </div>
    </motion.div>
  );
};

export default GamificationBar;
