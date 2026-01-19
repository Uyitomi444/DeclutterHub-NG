
import React, { useState, createContext, useMemo, useEffect } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';

// Pages
import LandingPage from './pages/LandingPage';
import HomePage from './pages/HomePage';
import CategoryPage from './pages/CategoryPage';
import ProductPage from './pages/ProductPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import SearchPage from './pages/SearchPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import CheckoutPage from './pages/CheckoutPage';
import PaymentSuccessPage from './pages/PaymentSuccessPage';
import AdminLayout from './pages/admin/AdminLayout';
import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import UsersManagementPage from './pages/admin/UsersManagementPage';
import BusinessesManagementPage from './pages/admin/BusinessesManagementPage';
import ProductsManagementPage from './pages/admin/ProductsManagementPage';
import TransactionsManagementPage from './pages/admin/TransactionsManagementPage';
import ReportsPage from './pages/admin/ReportsPage';
import AdminSettingsPage from './pages/admin/AdminSettingsPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import TermsPage from './pages/TermsPage';
import ContactPage from './pages/ContactPage';
import DeclutterPartnersPage from './pages/DeclutterPartnersPage';
import BusinessProfilePage from './pages/BusinessProfilePage';
import RegisterBusinessPage from './pages/RegisterBusinessPage';
import ChatPage from './pages/ChatPage';
import ConversationPage from './pages/ConversationPage';
import ChatLogsPage from './pages/admin/ChatLogsPage';
import DisputesManagementPage from './pages/admin/DisputesManagementPage';
import SafetyTipsPage from './pages/SafetyTipsPage';
import WishlistPage from './pages/WishlistPage';
import ItemReportsManagementPage from './pages/admin/ItemReportsManagementPage';
import PartnerSubscriptionPage from './pages/PartnerSubscriptionPage';


// Components
import Header from './components/Header';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';
import ProtectedRoute from './components/ProtectedRoute';
import Notification from './components/Notification';
import ScrollToTop from './components/ScrollToTop';

// Contexts
import { AuthProvider } from './contexts/AuthContext';
import { NotificationProvider } from './contexts/NotificationContext';

export const ThemeContext = createContext({
  theme: 'light',
  toggleTheme: () => {},
});

// Fix: Loosened children prop type to React.ReactNode to handle potential whitespace and find the element to clone.
// Fix: Made children prop optional to fix error where it was considered missing.
const PageWrapper = ({ children }: { children?: React.ReactNode }) => {
  const location = useLocation();
  const [displayLocation, setDisplayLocation] = useState(location);
  const [transitionStage, setTransitionStage] = useState("fadeIn");

  useEffect(() => {
    if (location !== displayLocation) setTransitionStage("fadeOut");
  }, [location, displayLocation]);

  const childToClone = React.Children.toArray(children).find(React.isValidElement);

  return (
    <div
      className={`${transitionStage} main-content`}
      onAnimationEnd={() => {
        if (transitionStage === "fadeOut") {
          setTransitionStage("fadeIn");
          setDisplayLocation(location);
        }
      }}
    >
       {childToClone ? React.cloneElement(childToClone, { key: location.pathname }) : children}
    </div>
  );
};


const AppRoutes = () => (
  <Routes>
    {/* Public Routes */}
    <Route path="/" element={<LandingPage />} />
    <Route path="/login" element={<LoginPage />} />
    <Route path="/register" element={<RegisterPage />} />
    <Route path="/search" element={<SearchPage />} />
    <Route path="/forgot-password" element={<ForgotPasswordPage />} />
    <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
    <Route path="/terms-of-service" element={<TermsPage />} />
    <Route path="/contact" element={<ContactPage />} />
    <Route path="/declutter-partners" element={<DeclutterPartnersPage />} />
    <Route path="/declutter-partners/:businessId" element={<BusinessProfilePage />} />
    <Route path="/register-business" element={<RegisterBusinessPage />} />
    <Route path="/partner-subscription/:businessId" element={
        <ProtectedRoute roles={['user', 'super-admin', 'moderator', 'finance-admin']}>
            <PartnerSubscriptionPage />
        </ProtectedRoute>
    } />
    <Route path="/safety-tips" element={<SafetyTipsPage />} />


    {/* Protected Routes */}
    <Route path="/marketplace" element={<ProtectedRoute roles={['user', 'super-admin', 'moderator', 'finance-admin']}><HomePage /></ProtectedRoute>} />
    <Route path="/category/:categoryName" element={<ProtectedRoute roles={['user', 'super-admin', 'moderator', 'finance-admin']}><CategoryPage /></ProtectedRoute>} />
    <Route path="/product/:productId" element={<ProtectedRoute roles={['user', 'super-admin', 'moderator', 'finance-admin']}><ProductPage /></ProtectedRoute>} />
    <Route path="/checkout/:productId" element={<ProtectedRoute roles={['user', 'super-admin', 'moderator', 'finance-admin']}><CheckoutPage /></ProtectedRoute>} />
    <Route path="/payment-success" element={<ProtectedRoute roles={['user', 'super-admin', 'moderator', 'finance-admin']}><PaymentSuccessPage /></ProtectedRoute>} />
    <Route path="/wishlist" element={<ProtectedRoute roles={['user', 'super-admin', 'moderator', 'finance-admin']}><WishlistPage /></ProtectedRoute>} />

    <Route path="/dashboard" element={
      <ProtectedRoute roles={['user', 'super-admin', 'moderator', 'finance-admin']}>
        <DashboardPage />
      </ProtectedRoute>
    } />
    <Route path="/messages" element={
        <ProtectedRoute roles={['user', 'super-admin', 'moderator', 'finance-admin']}>
            <ChatPage />
        </ProtectedRoute>
    } />
    <Route path="/messages/:chatId" element={
        <ProtectedRoute roles={['user', 'super-admin', 'moderator', 'finance-admin']}>
            <ConversationPage />
        </ProtectedRoute>
    } />


    {/* Protected Admin Routes */}
    <Route path="/admin" element={
        <ProtectedRoute roles={['super-admin', 'moderator', 'finance-admin']}>
            <AdminLayout />
        </ProtectedRoute>
    }>
        <Route index element={<AdminDashboardPage />} />
        <Route path="users" element={<ProtectedRoute roles={['super-admin', 'moderator']}><UsersManagementPage /></ProtectedRoute>} />
        <Route path="businesses" element={<ProtectedRoute roles={['super-admin', 'moderator']}><BusinessesManagementPage /></ProtectedRoute>} />
        <Route path="products" element={<ProtectedRoute roles={['super-admin', 'moderator']}><ProductsManagementPage /></ProtectedRoute>} />
        <Route path="transactions" element={<ProtectedRoute roles={['super-admin', 'finance-admin']}><TransactionsManagementPage /></ProtectedRoute>} />
        <Route path="disputes" element={<ProtectedRoute roles={['super-admin', 'moderator']}><DisputesManagementPage /></ProtectedRoute>} />
        <Route path="item-reports" element={<ProtectedRoute roles={['super-admin', 'moderator']}><ItemReportsManagementPage /></ProtectedRoute>} />
        <Route path="reports" element={<ProtectedRoute roles={['super-admin', 'finance-admin']}><ReportsPage /></ProtectedRoute>} />
        <Route path="settings" element={<ProtectedRoute roles={['super-admin']}><AdminSettingsPage /></ProtectedRoute>} />
        <Route path="chat-logs" element={<ProtectedRoute roles={['super-admin', 'moderator']}><ChatLogsPage /></ProtectedRoute>} />
    </Route>
  </Routes>
);


const App: React.FC = () => {
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  const themeValue = useMemo(() => ({ theme, toggleTheme }), [theme]);

  return (
    <AuthProvider>
      <NotificationProvider>
        <ThemeContext.Provider value={themeValue}>
          <HashRouter>
            <ScrollToTop />
            <div className={`bg-background-light dark:bg-background-dark text-primary-light dark:text-primary-dark font-sans transition-colors duration-300`}>
              <Header />
              <main>
                <PageWrapper>
                   <AppRoutes />
                </PageWrapper>
              </main>
              <Footer />
              <Chatbot />
              <Notification />
              <style>{`
                .main-content.fadeIn { animation: fadeIn 0.4s; }
                .main-content.fadeOut { animation: fadeOut 0.4s; }
                @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
                @keyframes fadeOut { from { opacity: 1; } to { opacity: 0; } }
              `}</style>
            </div>
          </HashRouter>
        </ThemeContext.Provider>
      </NotificationProvider>
    </AuthProvider>
  );
};

export default App;