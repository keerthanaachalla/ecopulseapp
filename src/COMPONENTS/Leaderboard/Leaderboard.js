import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useData } from '../../contexts/DataContext';
import { useAuth } from '../../contexts/AuthContext';
import { FaTrophy, FaMedal, FaCrown, FaStar, FaFire, FaLeaf, FaRankingStar } from 'react-icons/fa';

const Leaderboard = () => {
  const { leaderboard, fetchLeaderboard } = useData();
  const { user } = useAuth();

  useEffect(() => {
    fetchLeaderboard();
  }, [fetchLeaderboard]);

  const getRankIcon = (rank) => {
    switch (rank) {
      case 1:
        return <FaCrown className="h-6 w-6 text-yellow-500" />;
      case 2:
        return <FaMedal className="h-6 w-6 text-gray-400" />;
      case 3:
        return <FaMedal className="h-6 w-6 text-amber-600" />;
      default:
        return <FaRankingStar className="h-5 w-5 text-gray-400" />;
    }
  };

  const getRankColor = (rank) => {
    switch (rank) {
      case 1:
        return 'bg-gradient-to-r from-yellow-400 to-yellow-600';
      case 2:
        return 'bg-gradient-to-r from-gray-300 to-gray-500';
      case 3:
        return 'bg-gradient-to-r from-amber-500 to-amber-700';
      default:
        return 'bg-gradient-to-r from-eco-teal to-eco-green';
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
        return <FaStar className="h-4 w-4 text-gray-400" />;
    }
  };

  const currentUserRank = leaderboard.findIndex(entry => entry.username === user?.username) + 1;

  return (
    <div className="min-h-screen bg-eco-teal">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl font-bold text-eco-dark-green mb-2 flex items-center justify-center">
            <FaTrophy className="h-10 w-10 mr-3 text-eco-orange" />
            EcoPulse Leaderboard
          </h1>
          <p className="text-gray-600">See how you rank among eco-conscious users</p>
        </motion.div>

        {/* Current User Rank */}
        {currentUserRank > 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-2xl shadow-lg p-6 mb-8 border-2 border-eco-green"
          >
            <h2 className="text-xl font-semibold text-eco-dark-green mb-4 text-center">
              Your Current Rank
            </h2>
            <div className="flex items-center justify-center space-x-4">
              <div className="text-3xl font-bold text-eco-green">#{currentUserRank}</div>
              <div className="text-center">
                <p className="font-semibold text-eco-dark-green">{user?.username}</p>
                <p className="text-sm text-gray-500">{user?.eco_points} EcoPoints</p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Leaderboard */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-2xl shadow-lg overflow-hidden"
        >
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-2xl font-bold text-eco-dark-green">Top Eco Warriors</h2>
            <p className="text-gray-600">Ranked by EcoPoints earned</p>
          </div>

          <div className="divide-y divide-gray-200">
            {leaderboard.map((entry, index) => (
              <motion.div
                key={entry.username}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 + index * 0.1 }}
                className={`p-6 hover:bg-eco-teal transition-colors duration-200 ${
                  entry.username === user?.username ? 'bg-eco-teal' : ''
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    {/* Rank */}
                    <div className="flex items-center space-x-2">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold ${getRankColor(entry.rank)}`}>
                        {entry.rank <= 3 ? (
                          getRankIcon(entry.rank)
                        ) : (
                          <span className="text-lg">{entry.rank}</span>
                        )}
                      </div>
                    </div>

                    {/* User Info */}
                    <div>
                      <h3 className="text-lg font-semibold text-eco-dark-green flex items-center">
                        {entry.username}
                        {entry.username === user?.username && (
                          <span className="ml-2 text-sm bg-eco-green text-white px-2 py-1 rounded-full">
                            You
                          </span>
                        )}
                      </h3>
                      <p className="text-sm text-gray-500">{entry.title}</p>
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="flex items-center space-x-6">
                    {/* Eco Points */}
                    <div className="text-center">
                      <p className="text-2xl font-bold text-eco-green">{entry.eco_points}</p>
                      <p className="text-xs text-gray-500">EcoPoints</p>
                    </div>

                    {/* Streak */}
                    <div className="text-center">
                      <p className="text-lg font-semibold text-eco-orange flex items-center">
                        <FaFire className="h-4 w-4 mr-1" />
                        {entry.streak_days}
                      </p>
                      <p className="text-xs text-gray-500">Day Streak</p>
                    </div>

                    {/* Badges */}
                    <div className="flex space-x-1">
                      {entry.badges?.slice(0, 3).map((badge, badgeIndex) => (
                        <div
                          key={badgeIndex}
                          className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center"
                          title={badge.replace('_', ' ').toUpperCase()}
                        >
                          {getBadgeIcon(badge)}
                        </div>
                      ))}
                      {entry.badges?.length > 3 && (
                        <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-xs font-bold text-gray-500">
                          +{entry.badges.length - 3}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Achievement Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0 }}
          className="mt-8 bg-white rounded-2xl shadow-lg p-6"
        >
          <h3 className="text-lg font-semibold text-eco-dark-green mb-4">🏆 How to Earn EcoPoints</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
            <div className="text-center">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <FaLeaf className="h-6 w-6 text-green-500" />
              </div>
              <p className="font-medium text-eco-dark-green">Reduce CO₂</p>
              <p className="text-gray-600">Earn points for staying below daily average</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <FaFire className="h-6 w-6 text-orange-500" />
              </div>
              <p className="font-medium text-eco-dark-green">Daily Streaks</p>
              <p className="text-gray-600">Maintain consecutive days of logging</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <FaStar className="h-6 w-6 text-blue-500" />
              </div>
              <p className="font-medium text-eco-dark-green">Eco Activities</p>
              <p className="text-gray-600">Choose sustainable options</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <FaCrown className="h-6 w-6 text-purple-500" />
              </div>
              <p className="font-medium text-eco-dark-green">Achievements</p>
              <p className="text-gray-600">Unlock special badges and titles</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Leaderboard;