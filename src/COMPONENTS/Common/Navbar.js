import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../contexts/AuthContext';
import NotificationCenter from './NotificationCenter';
import { FaLeaf, FaUser, FaSignOutAlt, FaBars, FaTimes, FaTrophy, FaStore, FaChartLine, FaPlus, FaGift, FaCog, FaChartBar } from 'react-icons/fa';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const navigation = [
    { name: 'Dashboard', href: '/dashboard', icon: FaChartLine },
    { name: 'Track', href: '/track', icon: FaPlus },
    { name: 'Analytics', href: '/analytics', icon: FaChartBar },
    { name: 'Leaderboard', href: '/leaderboard', icon: FaTrophy },
    { name: 'EcoStore', href: '/store', icon: FaStore },
    { name: 'Scratch Cards', href: '/scratch-card', icon: FaGift },
  ];

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/dashboard" className="flex items-center space-x-2">
            <motion.div
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.6 }}
              className="flex-shrink-0"
            >
              <FaLeaf className="h-8 w-8 text-eco-green" />
            </motion.div>
            <span className="text-2xl font-bold text-eco-dark-green">EcoPulse</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                    isActive(item.href)
                      ? 'bg-eco-green text-eco-dark-green'
                      : 'text-gray-700 hover:text-eco-green hover:bg-eco-teal'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </div>

          {/* User Menu */}
          <div className="hidden md:flex items-center space-x-4">
            {user && (
              <>
                <NotificationCenter />
                <div className="flex items-center space-x-3">
                  <div className="text-right">
                    <p className="text-sm font-medium text-eco-dark-green">{user.username}</p>
                    <p className="text-xs text-gray-500">{user.eco_points} EcoPoints</p>
                  </div>
                  <div className="relative">
                    <button
                      onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                      className="flex items-center space-x-2 p-2 rounded-lg hover:bg-eco-teal transition-colors duration-200"
                    >
                      <div className="h-8 w-8 bg-eco-green rounded-full flex items-center justify-center">
                        <FaUser className="h-4 w-4 text-eco-dark-green" />
                      </div>
                    </button>

                    <AnimatePresence>
                    {isUserMenuOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-1 z-50"
                      >
                        <Link
                          to="/settings"
                          className="flex items-center space-x-2 w-full px-4 py-2 text-sm text-gray-700 hover:bg-eco-teal transition-colors duration-200"
                        >
                          <FaCog className="h-4 w-4" />
                          <span>Settings</span>
                        </Link>
                        <button
                          onClick={handleLogout}
                          className="flex items-center space-x-2 w-full px-4 py-2 text-sm text-gray-700 hover:bg-eco-teal transition-colors duration-200"
                        >
                          <FaSignOutAlt className="h-4 w-4" />
                          <span>Sign out</span>
                        </button>
                      </motion.div>
                    )}
                    </AnimatePresence>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-lg text-eco-dark-green hover:bg-eco-teal transition-colors duration-200"
            >
              {isMenuOpen ? <FaTimes className="h-6 w-6" /> : <FaBars className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-gray-200"
            >
              <div className="px-2 pt-2 pb-3 space-y-1">
                {navigation.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.name}
                      to={item.href}
                      onClick={() => setIsMenuOpen(false)}
                      className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-base font-medium transition-colors duration-200 ${
                        isActive(item.href)
                          ? 'bg-eco-green text-eco-dark-green'
                          : 'text-gray-700 hover:text-eco-green hover:bg-eco-teal'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                      <span>{item.name}</span>
                    </Link>
                  );
                })}
                
                {user && (
                  <div className="border-t border-gray-200 pt-3 mt-3">
                    <div className="flex items-center space-x-3 px-3 py-2">
                      <div className="h-8 w-8 bg-eco-green rounded-full flex items-center justify-center">
                        <FaUser className="h-4 w-4 text-eco-dark-green" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-eco-dark-green">{user.username}</p>
                        <p className="text-xs text-gray-500">{user.eco_points} EcoPoints</p>
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        handleLogout();
                        setIsMenuOpen(false);
                      }}
                      className="flex items-center space-x-2 w-full px-3 py-2 text-base text-gray-700 hover:bg-eco-teal rounded-lg transition-colors duration-200"
                    >
                      <FaSignOutAlt className="h-5 w-5" />
                      <span>Sign out</span>
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
};

export default Navbar;