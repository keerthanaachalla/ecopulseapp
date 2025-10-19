import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useData } from '../../contexts/DataContext';
import { useAuth } from '../../contexts/AuthContext';
import { FaStore, FaShoppingCart, FaLeaf, FaStar, FaCoins, FaGift, FaTicket } from 'react-icons/fa';
import toast from 'react-hot-toast';

const EcoStore = () => {
  const { products, fetchProducts, generateScratchCard } = useData();
  const { user } = useAuth();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [isGeneratingCard, setIsGeneratingCard] = useState(false);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const categories = ['all', 'personal_care', 'kitchen', 'electronics', 'fashion', 'home', 'cleaning'];

  const filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter(product => product.category === selectedCategory);

  const handleGenerateScratchCard = async () => {
    if (!user || user.eco_points < 100) {
      toast.error('You need at least 100 EcoPoints to generate a scratch card');
      return;
    }

    setIsGeneratingCard(true);
    const result = await generateScratchCard();
    
    if (result.success) {
      toast.success('Scratch card generated! Check your rewards!');
    } else {
      toast.error(result.error);
    }
    
    setIsGeneratingCard(false);
  };

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'personal_care':
        return '🧴';
      case 'kitchen':
        return '🍽️';
      case 'electronics':
        return '📱';
      case 'fashion':
        return '👕';
      case 'home':
        return '🏠';
      case 'cleaning':
        return '🧽';
      default:
        return '🌱';
    }
  };

  const getCategoryLabel = (category) => {
    switch (category) {
      case 'personal_care':
        return 'Personal Care';
      case 'kitchen':
        return 'Kitchen';
      case 'electronics':
        return 'Electronics';
      case 'fashion':
        return 'Fashion';
      case 'home':
        return 'Home';
      case 'cleaning':
        return 'Cleaning';
      default:
        return 'All Products';
    }
  };

  return (
    <div className="min-h-screen bg-eco-teal">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl font-bold text-eco-dark-green mb-2 flex items-center justify-center">
            <FaStore className="h-10 w-10 mr-3 text-eco-green" />
            EcoStore
          </h1>
          <p className="text-gray-600">Shop sustainable products with your EcoPoints</p>
        </motion.div>

        {/* User Points & Scratch Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8"
        >
          {/* User Points */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-eco-dark-green">Your EcoPoints</h3>
                <p className="text-3xl font-bold text-eco-green flex items-center">
                  <FaCoins className="h-8 w-8 mr-2" />
                  {user?.eco_points || 0}
                </p>
              </div>
              <FaLeaf className="h-12 w-12 text-eco-green" />
            </div>
          </div>

          {/* Scratch Card Generator */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-eco-dark-green">Scratch Card</h3>
                <p className="text-sm text-gray-600 mb-3">Generate a scratch card for 100 EcoPoints</p>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleGenerateScratchCard}
                  disabled={isGeneratingCard || (user?.eco_points || 0) < 100}
                  className="flex items-center space-x-2 px-4 py-2 bg-eco-green text-white rounded-lg hover:bg-eco-dark-green disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
                >
                  {isGeneratingCard ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                      <span>Generating...</span>
                    </>
                  ) : (
                    <>
                      <FaTicket className="h-4 w-4" />
                      <span>Generate Card</span>
                    </>
                  )}
                </motion.button>
              </div>
              <FaGift className="h-12 w-12 text-eco-orange" />
            </div>
          </div>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-8"
        >
          <h3 className="text-lg font-semibold text-eco-dark-green mb-4">Categories</h3>
          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <motion.button
                key={category}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setSelectedCategory(category)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg border-2 transition-all duration-200 ${
                  selectedCategory === category
                    ? 'border-eco-green bg-eco-teal text-eco-dark-green'
                    : 'border-gray-200 hover:border-eco-green hover:bg-eco-teal'
                }`}
              >
                <span className="text-lg">{getCategoryIcon(category)}</span>
                <span className="font-medium">{getCategoryLabel(category)}</span>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Products Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {filteredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 + index * 0.1 }}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
            >
              {/* Product Image */}
              <div className="h-48 bg-eco-teal flex items-center justify-center">
                {product.image_url ? (
                  <img
                    src={product.image_url}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="text-6xl">{getCategoryIcon(product.category)}</div>
                )}
              </div>

              {/* Product Info */}
              <div className="p-6">
                <h3 className="text-lg font-semibold text-eco-dark-green mb-2">
                  {product.name}
                </h3>
                <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                  {product.description}
                </p>

                {/* Sustainability Score */}
                <div className="flex items-center space-x-2 mb-4">
                  <FaStar className="h-4 w-4 text-yellow-500" />
                  <span className="text-sm font-medium text-eco-dark-green">
                    Sustainability: {product.sustainability_score}/10
                  </span>
                </div>

                {/* Price and Points */}
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-lg font-bold text-eco-dark-green">
                      ${product.price}
                    </p>
                    <p className="text-sm text-gray-500">or</p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-eco-green flex items-center">
                      <FaCoins className="h-4 w-4 mr-1" />
                      {product.eco_points_cost}
                    </p>
                    <p className="text-sm text-gray-500">EcoPoints</p>
                  </div>
                </div>

                {/* Add to Cart Button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full flex items-center justify-center space-x-2 py-3 bg-eco-green text-white rounded-lg hover:bg-eco-dark-green transition-colors duration-200"
                >
                  <FaShoppingCart className="h-4 w-4" />
                  <span>Add to Cart</span>
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Empty State */}
        {filteredProducts.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <div className="text-6xl mb-4">🛍️</div>
            <h3 className="text-xl font-semibold text-eco-dark-green mb-2">
              No products found
            </h3>
            <p className="text-gray-600">
              Try selecting a different category or check back later for new products.
            </p>
          </motion.div>
        )}

        {/* Store Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0 }}
          className="mt-12 bg-white rounded-2xl shadow-lg p-8"
        >
          <h3 className="text-2xl font-bold text-eco-dark-green mb-6 text-center">
            Why Shop at EcoStore?
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaLeaf className="h-8 w-8 text-green-500" />
              </div>
              <h4 className="text-lg font-semibold text-eco-dark-green mb-2">Sustainable Products</h4>
              <p className="text-gray-600">
                Every product is carefully selected for its environmental impact and sustainability.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaCoins className="h-8 w-8 text-blue-500" />
              </div>
              <h4 className="text-lg font-semibold text-eco-dark-green mb-2">EcoPoints Rewards</h4>
              <p className="text-gray-600">
                Use your earned EcoPoints to purchase products or generate scratch cards for discounts.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaStar className="h-8 w-8 text-purple-500" />
              </div>
              <h4 className="text-lg font-semibold text-eco-dark-green mb-2">Quality Guaranteed</h4>
              <p className="text-gray-600">
                All products come with our sustainability guarantee and quality assurance.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default EcoStore;