import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { CurrencyProvider } from './context/CurrencyContext';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { CustomCursor } from './components/common/CustomCursor';
import { CartDrawer } from './components/common/CartDrawer';
import { SearchOverlay } from './components/common/SearchOverlay';

import { HomePage } from './pages/HomePage';
import { CatalogPage } from './pages/CatalogPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CartPage } from './pages/CartPage';
import { WishlistPage } from './pages/WishlistPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { OrderSuccessPage } from './pages/OrderSuccessPage';
import { BespokeConsultationPage } from './pages/BespokeConsultationPage';
import { OurStoryPage } from './pages/OurStoryPage';
import { StoreLocatorPage } from './pages/StoreLocatorPage';
import { JewelleryCarePage } from './pages/JewelleryCarePage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';

// Scroll to top on route change component
const ScrollToTop = () => {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

export const App: React.FC = () => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <CurrencyProvider>
      <CartProvider>
        <WishlistProvider>
          <Router>
            <ScrollToTop />
            {/* Custom Luxury Gold Cursor on Desktop */}
            <CustomCursor />

            {/* Navigation & Global Drawers */}
            <Navbar onOpenSearch={() => setIsSearchOpen(true)} />
            <CartDrawer />
            <SearchOverlay isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />

            {/* Main Application Routes */}
            <main className="min-h-screen bg-obsidian-950 text-pearl-100 flex flex-col">
              <div className="flex-1">
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/catalog" element={<CatalogPage />} />
                  <Route path="/product/:slug" element={<ProductDetailPage />} />
                  <Route path="/cart" element={<CartPage />} />
                  <Route path="/wishlist" element={<WishlistPage />} />
                  <Route path="/checkout" element={<CheckoutPage />} />
                  <Route path="/order-confirmation/:orderId" element={<OrderSuccessPage />} />
                  <Route path="/bespoke" element={<BespokeConsultationPage />} />
                  <Route path="/our-story" element={<OurStoryPage />} />
                  <Route path="/stores" element={<StoreLocatorPage />} />
                  <Route path="/care-guide" element={<JewelleryCarePage />} />
                  <Route path="/admin" element={<AdminDashboardPage />} />
                </Routes>
              </div>
              <Footer />
            </main>
          </Router>
        </WishlistProvider>
      </CartProvider>
    </CurrencyProvider>
  );
};

export default App;
