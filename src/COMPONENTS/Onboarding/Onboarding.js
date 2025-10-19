import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaArrowRight, FaArrowLeft, FaCheck, FaLeaf, FaTrophy, FaStore, FaGift } from 'react-icons/fa';

const Onboarding = ({ onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    {
      title: 'Welcome to EcoPulse!',
      subtitle: 'Your journey to a sustainable future starts here',
      content: (
        <div className="text-center">
          <div className="w-32 h-32 bg-eco-green rounded-full flex items-center justify-center mx-auto mb-8">
            <FaLeaf className="h-16 w-16 text-eco-dark-green" />
          </div>
          <p className="text-lg text-gray-600 mb-6">
            EcoPulse helps you track your carbon footprint, earn rewards, and make a positive impact on the environment.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-4 bg-eco-teal rounded-lg">
              <h3 className="font-semibold text-eco-dark-green mb-2">Track Activities</h3>
              <p className="text-sm text-gray-600">Log your daily activities and see their environmental impact</p>
            </div>
            <div className="p-4 bg-eco-teal rounded-lg">
              <h3 className="font-semibold text-eco-dark-green mb-2">Earn Rewards</h3>
              <p className="text-sm text-gray-600">Get EcoPoints and unlock achievements for sustainable actions</p>
            </div>
            <div className="p-4 bg-eco-teal rounded-lg">
              <h3 className="font-semibold text-eco-dark-green mb-2">Make Impact</h3>
              <p className="text-sm text-gray-600">Join a community of eco-conscious individuals</p>
            </div>
          </div>
        </div>
      )
    },
    {
      title: 'Track Your Activities',
      subtitle: 'Log daily activities and see their carbon impact',
      content: (
        <div className="space-y-6">
          <div className="text-center">
            <div className="w-24 h-24 bg-eco-green rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">📱</span>
            </div>
            <p className="text-lg text-gray-600 mb-6">
              Simply select a category, choose your activity, and enter the amount. We'll calculate the CO₂ emissions automatically!
            </p>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 border-2 border-eco-green bg-eco-teal rounded-lg text-center">
              <div className="text-2xl mb-2">🍽️</div>
              <h3 className="font-semibold text-eco-dark-green">Food</h3>
              <p className="text-sm text-gray-600">Track your meals and dietary choices</p>
            </div>
            <div className="p-4 border-2 border-eco-green bg-eco-teal rounded-lg text-center">
              <div className="text-2xl mb-2">🚗</div>
              <h3 className="font-semibold text-eco-dark-green">Transport</h3>
              <p className="text-sm text-gray-600">Log your travel and commuting</p>
            </div>
            <div className="p-4 border-2 border-eco-green bg-eco-teal rounded-lg text-center">
              <div className="text-2xl mb-2">⚡</div>
              <h3 className="font-semibold text-eco-dark-green">Energy</h3>
              <p className="text-sm text-gray-600">Monitor electricity usage</p>
            </div>
            <div className="p-4 border-2 border-eco-green bg-eco-teal rounded-lg text-center">
              <div className="text-2xl mb-2">🏠</div>
              <h3 className="font-semibold text-eco-dark-green">Activities</h3>
              <p className="text-sm text-gray-600">Daily household activities</p>
            </div>
          </div>
        </div>
      )
    },
    {
      title: 'Earn EcoPoints & Badges',
      subtitle: 'Get rewarded for your sustainable actions',
      content: (
        <div className="space-y-6">
          <div className="text-center">
            <div className="w-24 h-24 bg-eco-orange rounded-full flex items-center justify-center mx-auto mb-4">
              <FaTrophy className="h-12 w-12 text-white" />
            </div>
            <p className="text-lg text-gray-600 mb-6">
              Every sustainable action earns you EcoPoints. Reduce your carbon footprint below the daily average to earn more points!
            </p>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center space-x-4 p-4 bg-eco-teal rounded-lg">
              <div className="w-12 h-12 bg-eco-green rounded-full flex items-center justify-center">
                <FaLeaf className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-eco-dark-green">EcoPoints Formula</h3>
                <p className="text-sm text-gray-600">(Baseline CO₂ - Your CO₂) × 10 × Streak Multiplier</p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 border border-eco-green rounded-lg text-center">
                <div className="text-2xl mb-2">🏆</div>
                <h3 className="font-semibold text-eco-dark-green">Badges</h3>
                <p className="text-sm text-gray-600">Unlock achievements for milestones</p>
              </div>
              <div className="p-4 border border-eco-green rounded-lg text-center">
                <div className="text-2xl mb-2">🔥</div>
                <h3 className="font-semibold text-eco-dark-green">Streaks</h3>
                <p className="text-sm text-gray-600">Maintain daily activity logging</p>
              </div>
              <div className="p-4 border border-eco-green rounded-lg text-center">
                <div className="text-2xl mb-2">👑</div>
                <h3 className="font-semibold text-eco-dark-green">Titles</h3>
                <p className="text-sm text-gray-600">Progress from Beginner to Legend</p>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      title: 'Shop & Redeem Rewards',
      subtitle: 'Use your EcoPoints in our sustainable store',
      content: (
        <div className="space-y-6">
          <div className="text-center">
            <div className="w-24 h-24 bg-eco-purple rounded-full flex items-center justify-center mx-auto mb-4">
              <FaStore className="h-12 w-12 text-white" />
            </div>
            <p className="text-lg text-gray-600 mb-6">
              Spend your hard-earned EcoPoints on sustainable products or generate scratch cards for exciting rewards!
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 bg-eco-teal rounded-lg">
              <h3 className="font-semibold text-eco-dark-green mb-3 flex items-center">
                <FaStore className="h-5 w-5 mr-2" />
                EcoStore
              </h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Sustainable products</li>
                <li>• Eco-friendly alternatives</li>
                <li>• Quality guaranteed</li>
                <li>• EcoPoints as currency</li>
              </ul>
            </div>
            
            <div className="p-6 bg-eco-teal rounded-lg">
              <h3 className="font-semibold text-eco-dark-green mb-3 flex items-center">
                <FaGift className="h-5 w-5 mr-2" />
                Scratch Cards
              </h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Generate for 100 EcoPoints</li>
                <li>• Random rewards</li>
                <li>• Discounts & bonuses</li>
                <li>• Free shipping offers</li>
              </ul>
            </div>
          </div>
        </div>
      )
    },
    {
      title: 'You\'re All Set!',
      subtitle: 'Start your sustainable journey today',
      content: (
        <div className="text-center">
          <div className="w-32 h-32 bg-eco-green rounded-full flex items-center justify-center mx-auto mb-8">
            <FaCheck className="h-16 w-16 text-white" />
          </div>
          <h3 className="text-2xl font-bold text-eco-dark-green mb-4">
            Ready to make a difference?
          </h3>
          <p className="text-lg text-gray-600 mb-8">
            You now know everything you need to start tracking your carbon footprint and earning rewards. Let's begin your eco-friendly journey!
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="p-4 bg-eco-teal rounded-lg">
              <h4 className="font-semibold text-eco-dark-green mb-2">1. Log Activities</h4>
              <p className="text-sm text-gray-600">Start by logging your first activity</p>
            </div>
            <div className="p-4 bg-eco-teal rounded-lg">
              <h4 className="font-semibold text-eco-dark-green mb-2">2. Check Dashboard</h4>
              <p className="text-sm text-gray-600">Monitor your progress and insights</p>
            </div>
            <div className="p-4 bg-eco-teal rounded-lg">
              <h4 className="font-semibold text-eco-dark-green mb-2">3. Earn Rewards</h4>
              <p className="text-sm text-gray-600">Use EcoPoints in the store</p>
            </div>
          </div>
        </div>
      )
    }
  ];

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete();
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const currentStepData = steps[currentStep];

  return (
    <div className="min-h-screen bg-eco-teal flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-4xl w-full bg-white rounded-2xl shadow-2xl overflow-hidden"
      >
        {/* Progress Bar */}
        <div className="h-2 bg-gray-200">
          <motion.div
            className="h-full bg-eco-green"
            initial={{ width: 0 }}
            animate={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>

        {/* Content */}
        <div className="p-8 md:p-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.3 }}
            >
              <div className="text-center mb-8">
                <h1 className="text-3xl md:text-4xl font-bold text-eco-dark-green mb-2">
                  {currentStepData.title}
                </h1>
                <p className="text-lg text-gray-600">
                  {currentStepData.subtitle}
                </p>
              </div>

              <div className="mb-8">
                {currentStepData.content}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-between">
            <button
              onClick={prevStep}
              disabled={currentStep === 0}
              className={`flex items-center space-x-2 px-6 py-3 rounded-lg transition-colors duration-200 ${
                currentStep === 0
                  ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  : 'bg-gray-500 text-white hover:bg-gray-600'
              }`}
            >
              <FaArrowLeft className="h-4 w-4" />
              <span>Previous</span>
            </button>

            <div className="flex space-x-2">
              {steps.map((_, index) => (
                <div
                  key={index}
                  className={`w-3 h-3 rounded-full transition-colors duration-200 ${
                    index === currentStep ? 'bg-eco-green' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={nextStep}
              className="flex items-center space-x-2 px-6 py-3 bg-eco-green text-white rounded-lg hover:bg-eco-dark-green transition-colors duration-200"
            >
              <span>{currentStep === steps.length - 1 ? 'Get Started' : 'Next'}</span>
              {currentStep === steps.length - 1 ? (
                <FaCheck className="h-4 w-4" />
              ) : (
                <FaArrowRight className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Onboarding;
