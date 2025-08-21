import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import './i18n';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import DestinationsPage from './pages/DestinationsPage';
import OffersPage from './pages/OffersPage';
import ContactPage from './pages/ContactPage';
import AdminLogin from './pages/AdminLogin';
import AdminPanel from './pages/AdminPanel';
import { initializeData } from './utils/dataManager';

// Global CSS for Arabic font
const globalStyles = `
  .font-cairo {
    font-family: 'Cairo', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  }
  
  [dir="rtl"] {
    text-align: right;
  }
  
  [dir="rtl"] .space-x-reverse > :not([hidden]) ~ :not([hidden]) {
    --tw-space-x-reverse: 1;
  }
  
  /* Performance optimizations */
  img {
    content-visibility: auto;
  }
  
  .animate-fade-in {
    animation: fadeIn 1s ease-in-out;
  }
  
  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
  
  /* Lazy loading placeholder */
  .lazy-placeholder {
    background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
    background-size: 200% 100%;
    animation: loading 1.5s infinite;
  }
  
  @keyframes loading {
    0% { background-position: 200% 0; }
    100% { background-position: -200% 0; }
  }
`;
function App() {
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);

  useEffect(() => {
    initializeData();
    
    // Add global styles
    const styleSheet = document.createElement('style');
    styleSheet.textContent = globalStyles;
    document.head.appendChild(styleSheet);
    
    return () => {
      document.head.removeChild(styleSheet);
    };
  }, []);

  const handleAdminLogin = () => {
    setIsAdminLoggedIn(true);
  };

  const handleAdminLogout = () => {
    setIsAdminLoggedIn(false);
  };

  return (
    <HelmetProvider>
      <Router>
        <div className="App">
          <Routes>
            {/* Admin Routes */}
            <Route 
              path="/admin" 
              element={
                !isAdminLoggedIn ? (
                  <AdminLogin onLogin={handleAdminLogin} />
                ) : (
                  <Navigate to="/admin/dashboard" replace />
                )
              } 
            />
            <Route 
              path="/admin/dashboard" 
              element={
                isAdminLoggedIn ? (
                  <AdminPanel onLogout={handleAdminLogout} />
                ) : (
                  <Navigate to="/admin" replace />
                )
              } 
            />

            {/* Public Routes */}
            <Route path="/*" element={
              <div>
                <Header />
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/destinations" element={<DestinationsPage />} />
                  <Route path="/offers" element={<OffersPage />} />
                  <Route path="/contact" element={<ContactPage />} />
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </div>
            } />
          </Routes>
        </div>
      </Router>
    </HelmetProvider>
  );
}

export default App;