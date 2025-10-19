import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useData } from '../../contexts/DataContext';
import { useAuth } from '../../contexts/AuthContext';
import LocationPicker from '../Common/LocationPicker';
import { FaPlus, FaUtensils, FaCar, FaBolt, FaRunning, FaMapMarkerAlt, FaSave } from 'react-icons/fa';
import toast from 'react-hot-toast';

const ActivityTracker = () => {
  const [formData, setFormData] = useState({
    activity_type: '',
    category: '',
    value: '',
    unit: '',
    location: '',
    notes: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const { logActivity } = useData();
  const { user } = useAuth();

  const categories = {
    food: {
      label: 'Food & Diet',
      icon: FaUtensils,
      activities: [
        { value: 'beef', label: 'Beef', unit: 'kg' },
        { value: 'chicken', label: 'Chicken', unit: 'kg' },
        { value: 'fish', label: 'Fish', unit: 'kg' },
        { value: 'vegetables', label: 'Vegetables', unit: 'kg' },
        { value: 'fruits', label: 'Fruits', unit: 'kg' },
        { value: 'dairy', label: 'Dairy Products', unit: 'kg' },
        { value: 'grains', label: 'Grains & Cereals', unit: 'kg' }
      ]
    },
    transport: {
      label: 'Transportation',
      icon: FaCar,
      activities: [
        { value: 'car', label: 'Car', unit: 'km' },
        { value: 'bus', label: 'Bus', unit: 'km' },
        { value: 'train', label: 'Train', unit: 'km' },
        { value: 'plane', label: 'Plane', unit: 'km' },
        { value: 'motorcycle', label: 'Motorcycle', unit: 'km' },
        { value: 'bicycle', label: 'Bicycle', unit: 'km' },
        { value: 'walking', label: 'Walking', unit: 'km' }
      ]
    },
    electricity: {
      label: 'Energy Usage',
      icon: FaBolt,
      activities: [
        { value: 'coal', label: 'Coal Power', unit: 'kWh' },
        { value: 'natural_gas', label: 'Natural Gas', unit: 'kWh' },
        { value: 'oil', label: 'Oil Power', unit: 'kWh' },
        { value: 'solar', label: 'Solar Power', unit: 'kWh' },
        { value: 'wind', label: 'Wind Power', unit: 'kWh' },
        { value: 'hydro', label: 'Hydro Power', unit: 'kWh' },
        { value: 'nuclear', label: 'Nuclear Power', unit: 'kWh' }
      ]
    },
    activities: {
      label: 'Daily Activities',
      icon: FaRunning,
      activities: [
        { value: 'heating', label: 'Heating', unit: 'hours' },
        { value: 'cooling', label: 'Cooling/AC', unit: 'hours' },
        { value: 'cooking', label: 'Cooking', unit: 'hours' },
        { value: 'laundry', label: 'Laundry', unit: 'hours' },
        { value: 'showering', label: 'Showering', unit: 'hours' }
      ]
    }
  };

  const handleCategoryChange = (category) => {
    setFormData({
      ...formData,
      category,
      activity_type: '',
      unit: ''
    });
  };

  const handleActivityChange = (activity) => {
    const selectedActivity = categories[formData.category].activities.find(a => a.value === activity);
    setFormData({
      ...formData,
      activity_type: activity,
      unit: selectedActivity?.unit || ''
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.category || !formData.activity_type || !formData.value) {
      toast.error('Please fill in all required fields');
      return;
    }

    setIsSubmitting(true);
    
    const result = await logActivity({
      activity_type: formData.activity_type,
      category: formData.category,
      value: parseFloat(formData.value),
      unit: formData.unit,
      location: formData.location,
      notes: formData.notes
    });

    if (result.success) {
      toast.success(`Activity logged! CO₂ emission: ${result.data.co2_emission} kg`);
      setFormData({
        activity_type: '',
        category: '',
        value: '',
        unit: '',
        location: '',
        notes: ''
      });
    } else {
      toast.error(result.error);
    }
    
    setIsSubmitting(false);
  };

  const selectedCategory = formData.category ? categories[formData.category] : null;
  const selectedActivity = selectedCategory?.activities.find(a => a.value === formData.activity_type);

  return (
    <div className="min-h-screen bg-eco-teal">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl font-bold text-eco-dark-green mb-2">
            Track Your Activities 🌱
          </h1>
          <p className="text-gray-600">Log your daily activities and see their environmental impact</p>
        </motion.div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl shadow-lg p-8"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Category Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Select Category
              </label>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {Object.entries(categories).map(([key, category]) => {
                  const Icon = category.icon;
                  return (
                    <motion.button
                      key={key}
                      type="button"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleCategoryChange(key)}
                      className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                        formData.category === key
                          ? 'border-eco-green bg-eco-teal text-eco-dark-green'
                          : 'border-gray-200 hover:border-eco-green hover:bg-eco-teal'
                      }`}
                    >
                      <Icon className="h-8 w-8 mx-auto mb-2" />
                      <p className="text-sm font-medium">{category.label}</p>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Activity Selection */}
            {selectedCategory && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                transition={{ duration: 0.3 }}
              >
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Select Activity
                </label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {selectedCategory.activities.map((activity) => (
                    <motion.button
                      key={activity.value}
                      type="button"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleActivityChange(activity.value)}
                      className={`p-3 rounded-lg border-2 text-left transition-all duration-200 ${
                        formData.activity_type === activity.value
                          ? 'border-eco-green bg-eco-teal text-eco-dark-green'
                          : 'border-gray-200 hover:border-eco-green hover:bg-eco-teal'
                      }`}
                    >
                      <p className="font-medium">{activity.label}</p>
                      <p className="text-sm text-gray-500">Unit: {activity.unit}</p>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Value Input */}
            {selectedActivity && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-6"
              >
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Amount ({selectedActivity.unit})
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    min="0"
                    value={formData.value}
                    onChange={(e) => setFormData({ ...formData, value: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-eco-green focus:border-eco-green"
                    placeholder={`Enter amount in ${selectedActivity.unit}`}
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Location (Optional)
                  </label>
                  <LocationPicker
                    onLocationSelect={(location) => setFormData({ ...formData, location })}
                    initialLocation={formData.location}
                    placeholder="Enter location"
                  />
                </div>
              </motion.div>
            )}

            {/* Notes */}
            {selectedActivity && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                transition={{ duration: 0.3 }}
              >
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Notes (Optional)
                </label>
                <textarea
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-eco-green focus:border-eco-green"
                  placeholder="Add any additional notes about this activity..."
                />
              </motion.div>
            )}

            {/* Submit Button */}
            {selectedActivity && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="pt-6"
              >
                <motion.button
                  type="submit"
                  disabled={isSubmitting || !formData.value}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full flex items-center justify-center space-x-2 py-4 px-6 bg-eco-green text-white font-semibold rounded-lg hover:bg-eco-dark-green disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                      <span>Logging Activity...</span>
                    </>
                  ) : (
                    <>
                      <FaSave className="h-5 w-5" />
                      <span>Log Activity</span>
                    </>
                  )}
                </motion.button>
              </motion.div>
            )}
          </form>
        </motion.div>

        {/* Quick Tips */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-8 bg-white rounded-2xl shadow-lg p-6"
        >
          <h3 className="text-lg font-semibold text-eco-dark-green mb-4">💡 Quick Tips</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
            <div>
              <p className="font-medium text-eco-dark-green mb-1">Food & Diet</p>
              <p>Choose plant-based options and local produce to reduce your carbon footprint.</p>
            </div>
            <div>
              <p className="font-medium text-eco-dark-green mb-1">Transportation</p>
              <p>Walk, cycle, or use public transport whenever possible.</p>
            </div>
            <div>
              <p className="font-medium text-eco-dark-green mb-1">Energy Usage</p>
              <p>Switch to renewable energy sources and use energy-efficient appliances.</p>
            </div>
            <div>
              <p className="font-medium text-eco-dark-green mb-1">Daily Activities</p>
              <p>Reduce heating/cooling usage and take shorter showers.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ActivityTracker;