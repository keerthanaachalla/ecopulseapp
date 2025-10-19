import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { LineChart, Line, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { useData } from '../../contexts/DataContext';
import { useAuth } from '../../contexts/AuthContext';
import { FaChartLine, FaLeaf, FaTrophy, FaCalendar, FaDownload, FaFilter } from 'react-icons/fa';

const Analytics = () => {
  const { dashboardData } = useData();
  const { user } = useAuth();
  const [timeRange, setTimeRange] = useState('week');
  const [selectedMetric, setSelectedMetric] = useState('co2');

  // Mock data for different time ranges
  const generateMockData = (range) => {
    const data = [];
    const now = new Date();
    
    if (range === 'week') {
      for (let i = 6; i >= 0; i--) {
        const date = new Date(now);
        date.setDate(date.getDate() - i);
        data.push({
          date: date.toISOString().split('T')[0],
          co2: Math.random() * 10 + 5,
          points: Math.floor(Math.random() * 50 + 20),
          activities: Math.floor(Math.random() * 8 + 2)
        });
      }
    } else if (range === 'month') {
      for (let i = 29; i >= 0; i--) {
        const date = new Date(now);
        date.setDate(date.getDate() - i);
        data.push({
          date: date.toISOString().split('T')[0],
          co2: Math.random() * 15 + 8,
          points: Math.floor(Math.random() * 100 + 50),
          activities: Math.floor(Math.random() * 12 + 3)
        });
      }
    } else if (range === 'year') {
      for (let i = 11; i >= 0; i--) {
        const date = new Date(now);
        date.setMonth(date.getMonth() - i);
        data.push({
          month: date.toLocaleDateString('en-US', { month: 'short' }),
          co2: Math.random() * 20 + 10,
          points: Math.floor(Math.random() * 200 + 100),
          activities: Math.floor(Math.random() * 50 + 20)
        });
      }
    }
    
    return data;
  };

  const [analyticsData, setAnalyticsData] = useState(generateMockData(timeRange));

  useEffect(() => {
    setAnalyticsData(generateMockData(timeRange));
  }, [timeRange]);

  const timeRanges = [
    { value: 'week', label: 'Last 7 Days' },
    { value: 'month', label: 'Last 30 Days' },
    { value: 'year', label: 'Last 12 Months' }
  ];

  const metrics = [
    { value: 'co2', label: 'CO₂ Emissions', color: '#7CFF91', unit: 'kg' },
    { value: 'points', label: 'EcoPoints', color: '#00FFD5', unit: 'pts' },
    { value: 'activities', label: 'Activities', color: '#C1E3D3', unit: 'count' }
  ];

  const categoryData = [
    { name: 'Transport', value: 45, color: '#FF6B6B' },
    { name: 'Food', value: 30, color: '#4ECDC4' },
    { name: 'Electricity', value: 20, color: '#45B7D1' },
    { name: 'Activities', value: 5, color: '#96CEB4' }
  ];

  const achievements = [
    { name: 'First Steps', description: 'Logged your first activity', earned: true, date: '2024-01-15' },
    { name: 'Eco Warrior', description: 'Reduced CO₂ by 50% for a week', earned: true, date: '2024-01-20' },
    { name: 'Streak Master', description: '7-day activity streak', earned: true, date: '2024-01-25' },
    { name: 'Carbon Crusher', description: 'Saved 100kg CO₂ total', earned: false, date: null },
    { name: 'Eco Legend', description: 'Reached 1000 EcoPoints', earned: false, date: null }
  ];

  const insights = [
    {
      type: 'positive',
      title: 'Great Progress!',
      message: 'Your CO₂ emissions have decreased by 25% this week compared to last week.',
      icon: '📈'
    },
    {
      type: 'suggestion',
      title: 'Optimization Opportunity',
      message: 'Consider reducing transport emissions by 15% to reach your monthly goal.',
      icon: '💡'
    },
    {
      type: 'achievement',
      title: 'Milestone Reached',
      message: 'You\'ve earned 3 new badges this month! Keep up the great work.',
      icon: '🏆'
    }
  ];

  const exportData = () => {
    const csvContent = "data:text/csv;charset=utf-8," 
      + "Date,CO2 (kg),EcoPoints,Activities\n"
      + analyticsData.map(d => `${d.date || d.month},${d.co2},${d.points},${d.activities}`).join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `ecopulse_analytics_${timeRange}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-eco-teal">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold text-eco-dark-green mb-2 flex items-center">
            <FaChartLine className="h-10 w-10 mr-3 text-eco-green" />
            Analytics & Insights
          </h1>
          <p className="text-gray-600">Deep dive into your environmental impact and progress</p>
        </motion.div>

        {/* Controls */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl shadow-lg p-6 mb-8"
        >
          <div className="flex flex-col lg:flex-row items-center justify-between space-y-4 lg:space-y-0">
            <div className="flex items-center space-x-4">
              <FaFilter className="h-5 w-5 text-eco-dark-green" />
              <span className="font-medium text-eco-dark-green">Time Range:</span>
              <select
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-eco-green focus:border-eco-green"
              >
                {timeRanges.map(range => (
                  <option key={range.value} value={range.value}>{range.label}</option>
                ))}
              </select>
            </div>

            <div className="flex items-center space-x-4">
              <span className="font-medium text-eco-dark-green">Metric:</span>
              <select
                value={selectedMetric}
                onChange={(e) => setSelectedMetric(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-eco-green focus:border-eco-green"
              >
                {metrics.map(metric => (
                  <option key={metric.value} value={metric.value}>{metric.label}</option>
                ))}
              </select>
            </div>

            <button
              onClick={exportData}
              className="flex items-center space-x-2 px-4 py-2 bg-eco-green text-white rounded-lg hover:bg-eco-dark-green transition-colors duration-200"
            >
              <FaDownload className="h-4 w-4" />
              <span>Export Data</span>
            </button>
          </div>
        </motion.div>

        {/* Main Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-2xl shadow-lg p-6 mb-8"
        >
          <h3 className="text-xl font-bold text-eco-dark-green mb-6">
            {metrics.find(m => m.value === selectedMetric)?.label} Over Time
          </h3>
          <ResponsiveContainer width="100%" height={400}>
            <AreaChart data={analyticsData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis 
                dataKey={timeRange === 'year' ? 'month' : 'date'} 
                stroke="#666"
                tick={{ fontSize: 12 }}
              />
              <YAxis stroke="#666" tick={{ fontSize: 12 }} />
              <Tooltip 
                contentStyle={{
                  backgroundColor: '#C1E3D3',
                  border: '1px solid #7CFF91',
                  borderRadius: '8px'
                }}
              />
              <Area
                type="monotone"
                dataKey={selectedMetric}
                stroke={metrics.find(m => m.value === selectedMetric)?.color}
                fill={metrics.find(m => m.value === selectedMetric)?.color}
                fillOpacity={0.3}
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Category Breakdown */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-white rounded-2xl shadow-lg p-6"
          >
            <h3 className="text-xl font-bold text-eco-dark-green mb-6">Category Breakdown</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={120}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{
                    backgroundColor: '#C1E3D3',
                    border: '1px solid #7CFF91',
                    borderRadius: '8px'
                  }}
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Achievements */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8 }}
            className="bg-white rounded-2xl shadow-lg p-6"
          >
            <h3 className="text-xl font-bold text-eco-dark-green mb-6 flex items-center">
              <FaTrophy className="h-6 w-6 mr-2 text-eco-orange" />
              Achievements
            </h3>
            <div className="space-y-4">
              {achievements.map((achievement, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.0 + index * 0.1 }}
                  className={`p-4 rounded-lg border-2 ${
                    achievement.earned 
                      ? 'border-eco-green bg-green-50' 
                      : 'border-gray-200 bg-gray-50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className={`font-semibold ${
                        achievement.earned ? 'text-eco-dark-green' : 'text-gray-500'
                      }`}>
                        {achievement.name}
                      </h4>
                      <p className={`text-sm ${
                        achievement.earned ? 'text-gray-600' : 'text-gray-400'
                      }`}>
                        {achievement.description}
                      </p>
                      {achievement.earned && achievement.date && (
                        <p className="text-xs text-eco-green mt-1">
                          Earned on {new Date(achievement.date).toLocaleDateString()}
                        </p>
                      )}
                    </div>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      achievement.earned ? 'bg-eco-green' : 'bg-gray-300'
                    }`}>
                      <FaTrophy className={`h-4 w-4 ${
                        achievement.earned ? 'text-white' : 'text-gray-500'
                      }`} />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Insights */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0 }}
          className="bg-white rounded-2xl shadow-lg p-6"
        >
          <h3 className="text-xl font-bold text-eco-dark-green mb-6 flex items-center">
            <FaLeaf className="h-6 w-6 mr-2 text-eco-green" />
            AI Insights & Recommendations
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {insights.map((insight, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.2 + index * 0.1 }}
                className={`p-6 rounded-lg border-l-4 ${
                  insight.type === 'positive' 
                    ? 'bg-green-50 border-green-400' 
                    : insight.type === 'suggestion'
                    ? 'bg-yellow-50 border-yellow-400'
                    : 'bg-blue-50 border-blue-400'
                }`}
              >
                <div className="flex items-start space-x-3">
                  <span className="text-3xl">{insight.icon}</span>
                  <div>
                    <h4 className="font-semibold text-eco-dark-green mb-2">
                      {insight.title}
                    </h4>
                    <p className="text-sm text-gray-700">{insight.message}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Analytics;
