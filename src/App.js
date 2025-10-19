import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './contexts/AuthContext';
import { DataProvider } from './contexts/DataContext';
import Navbar from './COMPONENTS/Common/Navbar';
import Dashboard from './COMPONENTS/DASHBOARD/Dashboard';
import ActivityTracker from './COMPONENTS/Activities/ActivityTracker';
import Leaderboard from './COMPONENTS/Leaderboard/Leaderboard';
import EcoStore from './COMPONENTS/EcoStore/EcoStore';
import Login from './COMPONENTS/Auth/Login';
import Register from './COMPONENTS/Auth/Register';
import ProtectedRoute from './COMPONENTS/Auth/ProtectedRoute';
import ScratchCard from './COMPONENTS/ScratchCard/ScratchCard';
import Settings from './COMPONENTS/Settings/Settings';
import Analytics from './COMPONENTS/Analytics/Analytics';
import Onboarding from './COMPONENTS/Onboarding/Onboarding';
import NotFound from './COMPONENTS/Common/NotFound';
import ErrorBoundary from './COMPONENTS/Common/ErrorBoundary';
import LoadingSpinner from './COMPONENTS/Common/LoadingSpinner';
import Footer from './COMPONENTS/Common/Footer';
import './App.css';

function App() {
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Simulate app initialization
  React.useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <LoadingSpinner message="Initializing EcoPulse..." />;
  }

  return (
    <ErrorBoundary>
      <AuthProvider>
        <DataProvider>
          <Router>
            <div className="min-h-screen bg-eco-teal">
              <Toaster 
                position="top-right"
                toastOptions={{
                  duration: 4000,
                  style: {
                    background: '#C1E3D3',
                    color: '#2D5016',
                    border: '1px solid #7CFF91',
                  },
                }}
              />
              {showOnboarding ? (
                <Onboarding onComplete={() => setShowOnboarding(false)} />
              ) : (
                <>
                  <Navbar />
                  <main className="container mx-auto px-4 py-8">
              <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route 
                  path="/dashboard" 
                  element={
                    <ProtectedRoute>
                      <Dashboard />
                    </ProtectedRoute>
                  } 
                />
                <Route 
                  path="/track" 
                  element={
                    <ProtectedRoute>
                      <ActivityTracker />
                    </ProtectedRoute>
                  } 
                />
                <Route 
                  path="/leaderboard" 
                  element={
                    <ProtectedRoute>
                      <Leaderboard />
                    </ProtectedRoute>
                  } 
                />
                <Route 
                  path="/store" 
                  element={
                    <ProtectedRoute>
                      <EcoStore />
                    </ProtectedRoute>
                  } 
                />
                <Route 
                  path="/scratch-card" 
                  element={
                    <ProtectedRoute>
                      <ScratchCard />
                    </ProtectedRoute>
                  } 
                />
                <Route 
                  path="/settings" 
                  element={
                    <ProtectedRoute>
                      <Settings />
                    </ProtectedRoute>
                  } 
                />
                <Route 
                  path="/analytics" 
                  element={
                    <ProtectedRoute>
                      <Analytics />
                    </ProtectedRoute>
                  } 
                />
                <Route path="/" element={<Navigate to="/dashboard" replace />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
                  </main>
                  <Footer />
                </>
              )}
            </div>
          </Router>
        </DataProvider>
      </AuthProvider>
    </ErrorBoundary>
  );
}

export default App;