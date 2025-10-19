import React from 'react';
import { motion } from 'framer-motion';
import { FaExclamationTriangle, FaRedo, FaHome } from 'react-icons/fa';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    this.setState({
      error: error,
      errorInfo: errorInfo
    });
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-eco-teal flex items-center justify-center px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-2xl mx-auto text-center bg-white rounded-2xl shadow-lg p-8"
          >
            <motion.div
              initial={{ y: -20 }}
              animate={{ y: 0 }}
              className="mb-8"
            >
              <div className="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <FaExclamationTriangle className="h-12 w-12 text-red-500" />
              </div>
              <h1 className="text-3xl font-bold text-eco-dark-green mb-4">
                Oops! Something went wrong
              </h1>
              <p className="text-lg text-gray-600 mb-6">
                We encountered an unexpected error. Don't worry, our eco-warriors are on it!
              </p>
            </motion.div>

            <div className="space-y-4">
              <button
                onClick={() => window.location.reload()}
                className="flex items-center justify-center space-x-2 px-6 py-3 bg-eco-green text-white rounded-lg hover:bg-eco-dark-green transition-colors duration-200 mx-auto"
              >
                <FaRedo className="h-5 w-5" />
                <span>Refresh Page</span>
              </button>
              
              <button
                onClick={() => window.location.href = '/dashboard'}
                className="flex items-center justify-center space-x-2 px-6 py-3 bg-white text-eco-dark-green border-2 border-eco-green rounded-lg hover:bg-eco-teal transition-colors duration-200 mx-auto"
              >
                <FaHome className="h-5 w-5" />
                <span>Go Home</span>
              </button>
            </div>

            {process.env.NODE_ENV === 'development' && this.state.error && (
              <details className="mt-8 text-left">
                <summary className="cursor-pointer text-sm font-medium text-gray-700 mb-2">
                  Error Details (Development)
                </summary>
                <pre className="text-xs text-red-600 bg-red-50 p-4 rounded-lg overflow-auto">
                  {this.state.error && this.state.error.toString()}
                  <br />
                  {this.state.errorInfo.componentStack}
                </pre>
              </details>
            )}
          </motion.div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
