import React, { useState, useEffect } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { EnhancedHomePage } from './components/EnhancedHomePage';
import { AboutPage } from './components/AboutPage';
import { LocationPage } from './components/LocationPage';
import { ContactPage } from './components/ContactPage';
import { MenuPage } from './components/MenuPage';
import { CartPage } from './components/CartPage';
import { CheckoutPage } from './components/CheckoutPage';
import { LoginPage } from './components/LoginPage';
import { CashierDashboard } from './components/CashierDashboard';
import { AdminDashboard } from './components/AdminDashboard';
import { Toaster } from './components/ui/sonner';

type Page = 'home' | 'about' | 'location' | 'contact' | 'menu' | 'cart' | 'checkout' | 'login' | 'dashboard';

const AppContent: React.FC = () => {
  const { currentUser, cart } = useApp();
  const [currentPage, setCurrentPage] = useState<Page>('home');

  // Auto navigate to dashboard after login
  useEffect(() => {
    if (currentUser) {
      setCurrentPage('dashboard');
    }
  }, [currentUser]);

  const handleNavigate = (page: string) => {
    setCurrentPage(page as Page);
  };

  const handleCheckoutComplete = () => {
    setCurrentPage('home');
  };

  // Render appropriate page based on user role and current page
  const renderPage = () => {
    // If user is logged in and on dashboard, show role-specific dashboard
    if (currentUser && currentPage === 'dashboard') {
      if (currentUser.role === 'admin') {
        return <AdminDashboard onNavigate={handleNavigate} />;
      } else if (currentUser.role === 'cashier') {
        return <CashierDashboard onNavigate={handleNavigate} />;
      }
    }

    // Regular pages
    switch (currentPage) {
      case 'home':
        return <EnhancedHomePage onNavigate={handleNavigate} />;
      case 'about':
        return <AboutPage />;
      case 'location':
        return <LocationPage />;
      case 'contact':
        return <ContactPage />;
      case 'menu':
        return <MenuPage onNavigate={handleNavigate} />;
      case 'cart':
        return <CartPage onNavigate={handleNavigate} />;
      case 'checkout':
        return <CheckoutPage onBack={() => handleNavigate('cart')} onComplete={handleCheckoutComplete} />;
      case 'login':
        return <LoginPage onNavigate={handleNavigate} />;
      default:
        return <EnhancedHomePage onNavigate={handleNavigate} />;
    }
  };

  return (
    <>
      {renderPage()}
      <Toaster position="top-right" />
    </>
  );
};

const App: React.FC = () => {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
};

export default App;