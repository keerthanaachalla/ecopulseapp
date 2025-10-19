import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useData } from '../../contexts/DataContext';
import { useAuth } from '../../contexts/AuthContext';
import { FaGift, FaCoins, FaTicket, FaCheckCircle, FaTimes } from 'react-icons/fa';
import toast from 'react-hot-toast';

const ScratchCard = () => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [isRedeeming, setIsRedeeming] = useState(false);
  const [cardId, setCardId] = useState('');
  const [generatedCard, setGeneratedCard] = useState(null);
  const [redeemedCard, setRedeemedCard] = useState(null);
  const [showRedeemForm, setShowRedeemForm] = useState(false);
  
  const { generateScratchCard, redeemScratchCard } = useData();
  const { user } = useAuth();

  const handleGenerateCard = async () => {
    if (!user || user.eco_points < 100) {
      toast.error('You need at least 100 EcoPoints to generate a scratch card');
      return;
    }

    setIsGenerating(true);
    const result = await generateScratchCard();
    
    if (result.success) {
      setGeneratedCard(result.data);
      toast.success('Scratch card generated successfully!');
    } else {
      toast.error(result.error);
    }
    
    setIsGenerating(false);
  };

  const handleRedeemCard = async () => {
    if (!cardId.trim()) {
      toast.error('Please enter a card ID');
      return;
    }

    setIsRedeeming(true);
    const result = await redeemScratchCard(cardId);
    
    if (result.success) {
      setRedeemedCard(result.data);
      toast.success('Scratch card redeemed successfully!');
      setCardId('');
    } else {
      toast.error(result.error);
    }
    
    setIsRedeeming(false);
  };

  const getRewardIcon = (type) => {
    switch (type) {
      case 'discount':
        return <FaTicket className="h-8 w-8 text-blue-500" />;
      case 'points':
        return <FaCoins className="h-8 w-8 text-yellow-500" />;
      case 'free_shipping':
        return <FaCheckCircle className="h-8 w-8 text-green-500" />;
      default:
        return <FaGift className="h-8 w-8 text-purple-500" />;
    }
  };

  const getRewardColor = (type) => {
    switch (type) {
      case 'discount':
        return 'bg-blue-100 border-blue-300';
      case 'points':
        return 'bg-yellow-100 border-yellow-300';
      case 'free_shipping':
        return 'bg-green-100 border-green-300';
      default:
        return 'bg-purple-100 border-purple-300';
    }
  };

  return (
    <div className="min-h-screen bg-eco-teal">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl font-bold text-eco-dark-green mb-2 flex items-center justify-center">
            <FaGift className="h-10 w-10 mr-3 text-eco-orange" />
            Scratch Cards
          </h1>
          <p className="text-gray-600">Generate and redeem scratch cards for amazing rewards!</p>
        </motion.div>

        {/* User Points Display */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl shadow-lg p-6 mb-8 text-center"
        >
          <div className="flex items-center justify-center space-x-4">
            <FaCoins className="h-12 w-12 text-eco-green" />
            <div>
              <h2 className="text-2xl font-bold text-eco-dark-green">Your EcoPoints</h2>
              <p className="text-4xl font-bold text-eco-green">{user?.eco_points || 0}</p>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Generate Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-2xl shadow-lg p-8"
          >
            <h3 className="text-2xl font-bold text-eco-dark-green mb-6 text-center">
              Generate Scratch Card
            </h3>
            
            <div className="text-center mb-6">
              <div className="w-24 h-24 bg-eco-teal rounded-full flex items-center justify-center mx-auto mb-4">
                <FaGift className="h-12 w-12 text-eco-dark-green" />
              </div>
              <p className="text-gray-600 mb-4">
                Generate a scratch card for 100 EcoPoints and win amazing rewards!
              </p>
              <div className="bg-eco-teal rounded-lg p-4 mb-6">
                <p className="text-sm text-eco-dark-green">
                  <strong>Possible Rewards:</strong>
                </p>
                <ul className="text-sm text-eco-dark-green mt-2 space-y-1">
                  <li>• 10-20% discount on next purchase</li>
                  <li>• 50-100 bonus EcoPoints</li>
                  <li>• Free shipping on next order</li>
                </ul>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleGenerateCard}
              disabled={isGenerating || (user?.eco_points || 0) < 100}
              className="w-full py-4 px-6 bg-eco-green text-white font-semibold rounded-lg hover:bg-eco-dark-green disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
            >
              {isGenerating ? (
                <div className="flex items-center justify-center space-x-2">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  <span>Generating...</span>
                </div>
              ) : (
                <div className="flex items-center justify-center space-x-2">
                  <FaCoins className="h-5 w-5" />
                  <span>Generate Card (100 EcoPoints)</span>
                </div>
              )}
            </motion.button>

            {generatedCard && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg"
              >
                <div className="text-center">
                  <FaCheckCircle className="h-8 w-8 text-green-500 mx-auto mb-2" />
                  <p className="font-semibold text-green-800">Card Generated!</p>
                  <p className="text-sm text-green-600">Card ID: {generatedCard.card_id}</p>
                </div>
              </motion.div>
            )}
          </motion.div>

          {/* Redeem Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-white rounded-2xl shadow-lg p-8"
          >
            <h3 className="text-2xl font-bold text-eco-dark-green mb-6 text-center">
              Redeem Scratch Card
            </h3>
            
            <div className="text-center mb-6">
              <div className="w-24 h-24 bg-eco-teal rounded-full flex items-center justify-center mx-auto mb-4">
                <FaTicket className="h-12 w-12 text-eco-dark-green" />
              </div>
              <p className="text-gray-600 mb-4">
                Have a scratch card? Enter the card ID to redeem your reward!
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Card ID
                </label>
                <input
                  type="text"
                  value={cardId}
                  onChange={(e) => setCardId(e.target.value.toUpperCase())}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-eco-green focus:border-eco-green"
                  placeholder="Enter card ID (e.g., ABC12345)"
                  maxLength={8}
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleRedeemCard}
                disabled={isRedeeming || !cardId.trim()}
                className="w-full py-4 px-6 bg-eco-orange text-white font-semibold rounded-lg hover:bg-orange-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
              >
                {isRedeeming ? (
                  <div className="flex items-center justify-center space-x-2">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    <span>Redeeming...</span>
                  </div>
                ) : (
                  <div className="flex items-center justify-center space-x-2">
                    <FaTicket className="h-5 w-5" />
                    <span>Redeem Card</span>
                  </div>
                )}
              </motion.button>
            </div>

            {redeemedCard && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className={`mt-6 p-6 border-2 rounded-lg ${getRewardColor(redeemedCard.reward.type)}`}
              >
                <div className="text-center">
                  <div className="flex justify-center mb-4">
                    {getRewardIcon(redeemedCard.reward.type)}
                  </div>
                  <h4 className="text-lg font-bold text-eco-dark-green mb-2">
                    Congratulations! 🎉
                  </h4>
                  <p className="text-eco-dark-green font-semibold">
                    {redeemedCard.reward.description}
                  </p>
                  {redeemedCard.reward.type === 'discount' && (
                    <p className="text-sm text-eco-dark-green mt-2">
                      {redeemedCard.reward.value}% off your next purchase
                    </p>
                  )}
                  {redeemedCard.reward.type === 'points' && (
                    <p className="text-sm text-eco-dark-green mt-2">
                      {redeemedCard.reward.value} bonus EcoPoints added to your account
                    </p>
                  )}
                </div>
              </motion.div>
            )}
          </motion.div>
        </div>

        {/* How It Works */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-12 bg-white rounded-2xl shadow-lg p-8"
        >
          <h3 className="text-2xl font-bold text-eco-dark-green mb-6 text-center">
            How Scratch Cards Work
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-eco-green rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-white">1</span>
              </div>
              <h4 className="text-lg font-semibold text-eco-dark-green mb-2">Earn EcoPoints</h4>
              <p className="text-gray-600">
                Log activities and reduce your carbon footprint to earn EcoPoints.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-eco-orange rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-white">2</span>
              </div>
              <h4 className="text-lg font-semibold text-eco-dark-green mb-2">Generate Card</h4>
              <p className="text-gray-600">
                Use 100 EcoPoints to generate a scratch card with random rewards.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-eco-purple rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-white">3</span>
              </div>
              <h4 className="text-lg font-semibold text-eco-dark-green mb-2">Redeem Rewards</h4>
              <p className="text-gray-600">
                Use your card ID to redeem discounts, points, or free shipping.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ScratchCard;
