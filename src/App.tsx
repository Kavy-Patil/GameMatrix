import React, { lazy, Suspense, useState } from 'react';
import { BrowserRouter, Navigate, Routes, Route, useLocation } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { ToastProvider } from './context/ToastContext';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import { EnquiryProvider } from './context/EnquiryContext';
import { AuthProvider } from './context/AuthContext';

import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { MobileMenu } from './components/layout/MobileMenu';
import { CartDrawer } from './components/cart/CartDrawer';
import { WishlistDrawer } from './components/wishlist/WishlistDrawer';
import { ToastContainer } from './components/common/Toast';
import { ScrollToTop } from './components/common/ScrollToTop';
import { ErrorBoundary } from './components/common/ErrorBoundary';

import { Home } from './pages/Home';
import { Store } from './pages/Store';
import { GameDetails } from './pages/GameDetails';
import { Categories } from './pages/Categories';
import { Highlights } from './pages/Highlights';
import { PrivacyPolicy, TermsOfService } from './pages/Legal';
import { Support } from './pages/Support';
import { NotFound } from './pages/NotFound';

const AdminRoutes = lazy(() => import('./pages/admin/AdminRoutes'));

const AppContent: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isAdmin = /^\/admin(\/|$)/.test(location.pathname);

  return (
    <div className="flex flex-col min-h-screen bg-[#080a10] text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-200">
      {/* Global Navigation (Hidden when inside Admin portal) */}
      {!isAdmin && <Navbar onOpenMobileMenu={() => setMobileMenuOpen(true)} />}

      {/* Mobile Slideout Navigation */}
      {!isAdmin && (
        <MobileMenu
          isOpen={mobileMenuOpen}
          onClose={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Main Content Viewport */}
      <main className="flex-1">
        <Routes>
          {/* Public Storefront Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/store" element={<Store />} />
          <Route path="/game/:id" element={<GameDetails />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/highlights" element={<Highlights />} />
          <Route path="/support" element={<Support />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<TermsOfService />} />
          {/* The old address of the highlights page */}
          <Route path="/deals" element={<Navigate to="/highlights" replace />} />

          {/* Admin Authentication & Management Routes */}
          <Route
            path="/admin/*"
            element={
              <Suspense
                fallback={
                  <div className="min-h-screen flex items-center justify-center" role="status" aria-label="Loading">
                    <Loader2 className="w-6 h-6 animate-spin text-cyan-400" />
                  </div>
                }
              >
                <AdminRoutes />
              </Suspense>
            }
          />

          {/* Fallback 404 Route */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      {/* Global Footer (Hidden when inside Admin portal) */}
      {!isAdmin && <Footer />}

      {/* Drawers & Notifications */}
      {!isAdmin && <CartDrawer />}
      {!isAdmin && <WishlistDrawer />}
      <ToastContainer />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <ToastProvider>
          <CartProvider>
            <WishlistProvider>
              <EnquiryProvider>
                <BrowserRouter>
                  <ScrollToTop />
                  <AppContent />
                </BrowserRouter>
              </EnquiryProvider>
            </WishlistProvider>
          </CartProvider>
        </ToastProvider>
      </AuthProvider>
    </ErrorBoundary>
  );
};

export default App;
