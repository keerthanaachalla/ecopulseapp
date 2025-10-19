import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaHome, FaArrowLeft, FaLeaf } from 'react-icons/fa';

const NotFound = () => {
  return (
    <div className="min-h-screen bg-eco-teal flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center max-w-2xl mx-auto"
      >
        {/* 404 Animation */}
        <motion.div
          initial={{ y: -20 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.6, repeat: Infinity, repeatType: "reverse" }}
          className="mb-8"
        >
          <div className="text-9xl font-bold text-eco-green mb-4">404</div>
          <div className="w-32 h-32 bg-eco-green rounded-full flex items-center justify-center mx-auto mb-6">
            <FaLeaf className="h-16 w-16 text-eco-dark-green" />
          </div>
        </motion.div>

        {/* Error Message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold text-eco-dark-green mb-4">
            Oops! Page Not Found
          </h1>
          <p className="text-lg text-gray-600 mb-6">
            The page you're looking for seems to have wandered off into the digital wilderness. 
            Don't worry, even the best eco-warriors sometimes take a wrong turn!
          </p>
          <p className="text-sm text-gray-500">
            The page might have been moved, deleted, or you might have entered the wrong URL.
          </p>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4"
        >
          <Link
            to="/dashboard"
            className="flex items-center space-x-2 px-6 py-3 bg-eco-green text-white rounded-lg hover:bg-eco-dark-green transition-colors duration-200"
          >
            <FaHome className="h-5 w-5" />
            <span>Go Home</span>
          </Link>
          
          <button
            onClick={() => window.history.back()}
            className="flex items-center space-x-2 px-6 py-3 bg-white text-eco-dark-green border-2 border-eco-green rounded-lg hover:bg-eco-teal transition-colors duration-200"
          >
            <FaArrowLeft className="h-5 w-5" />
            <span>Go Back</span>
          </button>
        </motion.div>

        {/* Fun Facts */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="mt-12 p-6 bg-white rounded-2xl shadow-lg"
        >
          <h3 className="text-lg font-semibold text-eco-dark-green mb-4">
            🌱 Did You Know?
          </h3>
          <p className="text-gray-600">
            While you're here, here's an eco-fact: A single tree can absorb up to 48 pounds of CO₂ per year. 
            That's why every small action counts in our journey towards a sustainable future!
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default NotFound;
