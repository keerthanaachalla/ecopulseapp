import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useData } from '../../contexts/DataContext';
import { useAuth } from '../../contexts/AuthContext';
import GamificationBar from '../Common/GamificationBar';
import { FaLeaf, FaTrophy, FaFire, FaLightbulb, FaChartLine, FaArrowDown, FaArrowUp } from 'react-icons/fa';
import toast from 'react-hot-toast';

const Dashboard = () => {
  const { dashboardData, loading, fetchDashboardData } = useData();
  const { user } = useAuth();

  useEffect(() => {
    fetchDashboardData();
  }, [fetchDashboardData]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center"
        >
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-eco-green mx-auto mb-4"></div>
          <p className="text-eco-dark-green">Loading your eco data...</p>
        </motion.div>
      </div>
    );
  }

  if (!dashboardData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-eco-dark-green">Failed to load dashboard data</p>
        </div>
      </div>
    );
  }

  const COLORS = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7'];

  // Process weekly data for chart
  const weeklyData = Object.entries(dashboardData.daily_co2 || {}).map(([date, co2]) => ({
    day: new Date(date).toLocaleDateString('en-US', { weekday: 'short' }),
    co2: co2
  }));

  // Process category breakdown for pie chart
  const categoryData = Object.entries(dashboardData.category_breakdown || {}).map(([name, value]) => ({
    name: name.charAt(0).toUpperCase() + name.slice(1),
    value: value
  }));

  const baseline = 16.0;
  const todayCO2 = dashboardData.today_co2 || 0;
  const isBelowAverage = todayCO2 < baseline;
  const percentageDiff = Math.abs(((todayCO2 - baseline) / baseline) * 100);

  return (
    <div className="min-h-screen bg-eco-teal">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold text-eco-dark-green mb-2">
            Welcome back, {user?.username}! 🌱
          </h1>
          <p className="text-gray-600">Track your carbon footprint and make a difference</p>
        </motion.div>

        {/* Gamification Bar */}
        <GamificationBar />

        {/* Main CO2 Display */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-2xl p-8 shadow-lg mb-8 text-center"
        >
          <h2 className="text-2xl font-bold text-eco-dark-green mb-6">Today's Carbon Footprint</h2>
          <div className="flex items-center justify-center space-x-4 mb-6">
            <div className="text-6xl font-bold text-eco-dark-green">
              {todayCO2.toFixed(1)}
            </div>
            <div className="text-2xl text-gray-500">kg CO₂</div>
          </div>
          
          <div className="flex items-center justify-center space-x-2 mb-4">
            {isBelowAverage ? (
              <>
                <FaArrowDown className="h-5 w-5 text-eco-green" />
                <span className="text-eco-green font-semibold">
                  {percentageDiff.toFixed(1)}% below average
                </span>
              </>
            ) : (
              <>
                <FaArrowUp className="h-5 w-5 text-red-500" />
                <span className="text-red-500 font-semibold">
                  {percentageDiff.toFixed(1)}% above average
                </span>
              </>
            )}
          </div>

          <div className="w-full bg-gray-200 rounded-full h-4">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${Math.min((todayCO2 / baseline) * 100, 100)}%` }}
              transition={{ duration: 1, delay: 0.6 }}
              className={`h-4 rounded-full ${isBelowAverage ? 'bg-eco-green' : 'bg-red-500'}`}
            />
          </div>
          <p className="text-sm text-gray-500 mt-2">Baseline: {baseline} kg CO₂/day</p>
        </motion.div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Weekly Trend Chart */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-white rounded-2xl p-6 shadow-lg"
          >
            <h3 className="text-xl font-bold text-eco-dark-green mb-4 flex items-center">
              <FaChartLine className="h-5 w-5 mr-2" />
              Weekly Trend
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="day" stroke="#666" />
                <YAxis stroke="#666" />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: '#C1E3D3',
                    border: '1px solid #7CFF91',
                    borderRadius: '8px'
                  }}
                />
                <Line 
                  type="monotone" 
                  dataKey="co2" 
                  stroke="#7CFF91" 
                  strokeWidth={3}
                  dot={{ fill: '#7CFF91', strokeWidth: 2, r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Category Breakdown */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8 }}
            className="bg-white rounded-2xl p-6 shadow-lg"
          >
            <h3 className="text-xl font-bold text-eco-dark-green mb-4">Category Breakdown</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{
                    backgroundColor: '#C1E3D3',
                    border: '1px solid #7CFF91',
                    borderRadius: '8px'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {/* AI Insights */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0 }}
          className="bg-white rounded-2xl p-6 shadow-lg"
        >
          <h3 className="text-xl font-bold text-eco-dark-green mb-4 flex items-center">
            <FaLightbulb className="h-5 w-5 mr-2" />
            AI Insights & Recommendations
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {dashboardData.insights?.map((insight, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.2 + index * 0.1 }}
                className={`p-4 rounded-lg border-l-4 ${
                  insight.type === 'excellent' 
                    ? 'bg-green-50 border-green-400' 
                    : insight.type === 'good'
                    ? 'bg-blue-50 border-blue-400'
                    : 'bg-yellow-50 border-yellow-400'
                }`}
              >
                <div className="flex items-start space-x-3">
                  <span className="text-2xl">{insight.icon}</span>
                  <p className="text-sm text-gray-700">{insight.message}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;