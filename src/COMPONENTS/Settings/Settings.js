import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../../contexts/AuthContext';
import { FaUser, FaCog, FaBell, FaShield, FaPalette, FaSave, FaEdit, FaTimes } from 'react-icons/fa';
import toast from 'react-hot-toast';

const Settings = () => {
  const { user, updateUser } = useAuth();
  const [activeTab, setActiveTab] = useState('profile');
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    username: user?.username || '',
    email: user?.email || '',
    title: user?.title || 'Eco Beginner'
  });

  const tabs = [
    { id: 'profile', label: 'Profile', icon: FaUser },
    { id: 'notifications', label: 'Notifications', icon: FaBell },
    { id: 'privacy', label: 'Privacy', icon: FaShield },
    { id: 'appearance', label: 'Appearance', icon: FaPalette }
  ];

  const handleSave = () => {
    // In a real app, this would make an API call to update the user
    updateUser(formData);
    setIsEditing(false);
    toast.success('Profile updated successfully!');
  };

  const handleCancel = () => {
    setFormData({
      username: user?.username || '',
      email: user?.email || '',
      title: user?.title || 'Eco Beginner'
    });
    setIsEditing(false);
  };

  const renderProfileTab = () => (
    <div className="space-y-6">
      <div className="text-center">
        <div className="w-24 h-24 bg-eco-green rounded-full flex items-center justify-center mx-auto mb-4">
          <span className="text-3xl font-bold text-eco-dark-green">
            {user?.username?.charAt(0).toUpperCase()}
          </span>
        </div>
        <h3 className="text-xl font-semibold text-eco-dark-green">{user?.username}</h3>
        <p className="text-gray-600">{user?.title}</p>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Username
          </label>
          <input
            type="text"
            value={formData.username}
            onChange={(e) => setFormData({ ...formData, username: e.target.value })}
            disabled={!isEditing}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-eco-green focus:border-eco-green disabled:bg-gray-100"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Email
          </label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            disabled={!isEditing}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-eco-green focus:border-eco-green disabled:bg-gray-100"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Title
          </label>
          <select
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            disabled={!isEditing}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-eco-green focus:border-eco-green disabled:bg-gray-100"
          >
            <option value="Eco Beginner">Eco Beginner</option>
            <option value="Green Enthusiast">Green Enthusiast</option>
            <option value="Eco Explorer">Eco Explorer</option>
            <option value="Eco Champion">Eco Champion</option>
            <option value="Eco Legend">Eco Legend</option>
          </select>
        </div>
      </div>

      <div className="flex space-x-4">
        {!isEditing ? (
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setIsEditing(true)}
            className="flex items-center space-x-2 px-6 py-3 bg-eco-green text-white rounded-lg hover:bg-eco-dark-green transition-colors duration-200"
          >
            <FaEdit className="h-4 w-4" />
            <span>Edit Profile</span>
          </motion.button>
        ) : (
          <>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleSave}
              className="flex items-center space-x-2 px-6 py-3 bg-eco-green text-white rounded-lg hover:bg-eco-dark-green transition-colors duration-200"
            >
              <FaSave className="h-4 w-4" />
              <span>Save Changes</span>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleCancel}
              className="flex items-center space-x-2 px-6 py-3 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors duration-200"
            >
              <FaTimes className="h-4 w-4" />
              <span>Cancel</span>
            </motion.button>
          </>
        )}
      </div>
    </div>
  );

  const renderNotificationsTab = () => (
    <div className="space-y-6">
      <h3 className="text-xl font-semibold text-eco-dark-green">Notification Preferences</h3>
      
      <div className="space-y-4">
        <div className="flex items-center justify-between p-4 bg-eco-teal rounded-lg">
          <div>
            <h4 className="font-medium text-eco-dark-green">Achievement Notifications</h4>
            <p className="text-sm text-gray-600">Get notified when you earn badges or unlock achievements</p>
          </div>
          <input type="checkbox" defaultChecked className="h-4 w-4 text-eco-green" />
        </div>

        <div className="flex items-center justify-between p-4 bg-eco-teal rounded-lg">
          <div>
            <h4 className="font-medium text-eco-dark-green">Streak Reminders</h4>
            <p className="text-sm text-gray-600">Remind me to log activities to maintain my streak</p>
          </div>
          <input type="checkbox" defaultChecked className="h-4 w-4 text-eco-green" />
        </div>

        <div className="flex items-center justify-between p-4 bg-eco-teal rounded-lg">
          <div>
            <h4 className="font-medium text-eco-dark-green">Weekly Reports</h4>
            <p className="text-sm text-gray-600">Receive weekly carbon footprint summaries</p>
          </div>
          <input type="checkbox" defaultChecked className="h-4 w-4 text-eco-green" />
        </div>

        <div className="flex items-center justify-between p-4 bg-eco-teal rounded-lg">
          <div>
            <h4 className="font-medium text-eco-dark-green">EcoStore Updates</h4>
            <p className="text-sm text-gray-600">Get notified about new products and special offers</p>
          </div>
          <input type="checkbox" className="h-4 w-4 text-eco-green" />
        </div>
      </div>
    </div>
  );

  const renderPrivacyTab = () => (
    <div className="space-y-6">
      <h3 className="text-xl font-semibold text-eco-dark-green">Privacy Settings</h3>
      
      <div className="space-y-4">
        <div className="flex items-center justify-between p-4 bg-eco-teal rounded-lg">
          <div>
            <h4 className="font-medium text-eco-dark-green">Public Profile</h4>
            <p className="text-sm text-gray-600">Allow others to see your profile on the leaderboard</p>
          </div>
          <input type="checkbox" defaultChecked className="h-4 w-4 text-eco-green" />
        </div>

        <div className="flex items-center justify-between p-4 bg-eco-teal rounded-lg">
          <div>
            <h4 className="font-medium text-eco-dark-green">Activity Sharing</h4>
            <p className="text-sm text-gray-600">Share your eco-friendly activities with the community</p>
          </div>
          <input type="checkbox" defaultChecked className="h-4 w-4 text-eco-green" />
        </div>

        <div className="flex items-center justify-between p-4 bg-eco-teal rounded-lg">
          <div>
            <h4 className="font-medium text-eco-dark-green">Data Analytics</h4>
            <p className="text-sm text-gray-600">Help improve the app by sharing anonymous usage data</p>
          </div>
          <input type="checkbox" defaultChecked className="h-4 w-4 text-eco-green" />
        </div>
      </div>

      <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
        <h4 className="font-medium text-yellow-800 mb-2">Data Export</h4>
        <p className="text-sm text-yellow-700 mb-3">
          Download a copy of your data including activities, achievements, and settings.
        </p>
        <button className="px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors duration-200">
          Export My Data
        </button>
      </div>
    </div>
  );

  const renderAppearanceTab = () => (
    <div className="space-y-6">
      <h3 className="text-xl font-semibold text-eco-dark-green">Appearance Settings</h3>
      
      <div className="space-y-4">
        <div>
          <h4 className="font-medium text-eco-dark-green mb-3">Theme</h4>
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 border-2 border-eco-green bg-eco-teal rounded-lg cursor-pointer">
              <div className="w-full h-16 bg-eco-teal rounded mb-2"></div>
              <p className="text-sm font-medium text-eco-dark-green">Eco Light</p>
              <p className="text-xs text-gray-600">Default theme</p>
            </div>
            <div className="p-4 border-2 border-gray-300 rounded-lg cursor-pointer hover:border-eco-green">
              <div className="w-full h-16 bg-gray-800 rounded mb-2"></div>
              <p className="text-sm font-medium text-eco-dark-green">Eco Dark</p>
              <p className="text-xs text-gray-600">Coming soon</p>
            </div>
          </div>
        </div>

        <div>
          <h4 className="font-medium text-eco-dark-green mb-3">Language</h4>
          <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-eco-green focus:border-eco-green">
            <option value="en">English</option>
            <option value="es">Español</option>
            <option value="fr">Français</option>
            <option value="de">Deutsch</option>
          </select>
        </div>

        <div>
          <h4 className="font-medium text-eco-dark-green mb-3">Units</h4>
          <div className="space-y-2">
            <label className="flex items-center">
              <input type="radio" name="units" value="metric" defaultChecked className="mr-3" />
              <span>Metric (kg, km, °C)</span>
            </label>
            <label className="flex items-center">
              <input type="radio" name="units" value="imperial" className="mr-3" />
              <span>Imperial (lbs, miles, °F)</span>
            </label>
          </div>
        </div>
      </div>
    </div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'profile':
        return renderProfileTab();
      case 'notifications':
        return renderNotificationsTab();
      case 'privacy':
        return renderPrivacyTab();
      case 'appearance':
        return renderAppearanceTab();
      default:
        return renderProfileTab();
    }
  };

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
            <FaCog className="h-10 w-10 mr-3 text-eco-green" />
            Settings
          </h1>
          <p className="text-gray-600">Customize your EcoPulse experience</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-2xl shadow-lg p-6 h-fit"
          >
            <nav className="space-y-2">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors duration-200 ${
                      activeTab === tab.id
                        ? 'bg-eco-green text-white'
                        : 'text-gray-700 hover:bg-eco-teal'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </nav>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="lg:col-span-3 bg-white rounded-2xl shadow-lg p-8"
          >
            {renderTabContent()}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
