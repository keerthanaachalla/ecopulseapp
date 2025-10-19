import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const DataContext = createContext();

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};

export const DataProvider = ({ children }) => {
  const [dashboardData, setDashboardData] = useState(null);
  const [leaderboard, setLeaderboard] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${process.env.REACT_APP_BACKEND_URL}/api/dashboard`);
      setDashboardData(response.data);
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchLeaderboard = async () => {
    try {
      const response = await axios.get(`${process.env.REACT_APP_BACKEND_URL}/api/leaderboard`);
      setLeaderboard(response.data.leaderboard);
    } catch (error) {
      console.error('Failed to fetch leaderboard:', error);
    }
  };

  const fetchProducts = async () => {
    try {
      const response = await axios.get(`${process.env.REACT_APP_BACKEND_URL}/api/store`);
      setProducts(response.data.products);
    } catch (error) {
      console.error('Failed to fetch products:', error);
    }
  };

  const logActivity = async (activityData) => {
    try {
      const response = await axios.post(`${process.env.REACT_APP_BACKEND_URL}/api/activities`, activityData);
      
      // Refresh dashboard data after logging activity
      await fetchDashboardData();
      
      return { success: true, data: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.error || 'Failed to log activity' 
      };
    }
  };

  const generateScratchCard = async () => {
    try {
      const response = await axios.post(`${process.env.REACT_APP_BACKEND_URL}/api/scratch-card`, {
        action: 'generate'
      });
      
      // Refresh dashboard data after generating scratch card
      await fetchDashboardData();
      
      return { success: true, data: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.error || 'Failed to generate scratch card' 
      };
    }
  };

  const redeemScratchCard = async (cardId) => {
    try {
      const response = await axios.post(`${process.env.REACT_APP_BACKEND_URL}/api/scratch-card`, {
        action: 'redeem',
        card_id: cardId
      });
      
      // Refresh dashboard data after redeeming scratch card
      await fetchDashboardData();
      
      return { success: true, data: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.error || 'Failed to redeem scratch card' 
      };
    }
  };

  // Load initial data
  useEffect(() => {
    fetchDashboardData();
    fetchLeaderboard();
    fetchProducts();
  }, []);

  const value = {
    dashboardData,
    leaderboard,
    products,
    loading,
    fetchDashboardData,
    fetchLeaderboard,
    fetchProducts,
    logActivity,
    generateScratchCard,
    redeemScratchCard
  };

  return (
    <DataContext.Provider value={value}>
      {children}
    </DataContext.Provider>
  );
};
