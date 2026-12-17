import { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { StoreProvider, useStore } from './context/StoreContext';
import AnnouncementBar from './components/AnnouncementBar';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import SearchOverlay from './components/SearchOverlay';
import HomePage from './pages/HomePage';

const CategoryPage = lazy(() => import('./pages/CategoryPage'));
const ProductDetailPage = lazy(() => import('./pages/ProductDetailPage'));
const WishlistPage = lazy(() => import('./pages/WishlistPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

function ToastBanner() {
  const { toastMessage } = useStore();
  return (
    <AnimatePresence>
      {toastMessage && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 bg-[#4A1023] text-[#FFF8F2] text-xs sm:text-sm font-medium px-5 py-2.5 rounded-full shadow-lg border border-[#C69A48]/50"
        >
          {toastMessage}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function AppShell() {
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF8F2] text-[#2B1218] overflow-x-clip">
      <ScrollToTop />
      <AnnouncementBar />
      <Navbar />
      <CartDrawer />
      <SearchOverlay />
      <ToastBanner />

      <div className="flex-1">
        <Suspense fallback={<div className="min-h-[60vh]" />}>
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<HomePage />} />
              <Route path="/sarees" element={<CategoryPage categoryId="sarees" />} />
              <Route path="/kurtis" element={<CategoryPage categoryId="kurtis" />} />
              <Route path="/handbags" element={<CategoryPage categoryId="handbags" />} />
              <Route path="/nightwear" element={<CategoryPage categoryId="nightwear" />} />
              <Route path="/product/:id" element={<ProductDetailPage />} />
              <Route path="/wishlist" element={<WishlistPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<HomePage />} />
            </Routes>
          </AnimatePresence>
        </Suspense>
      </div>

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <StoreProvider>
        <AppShell />
      </StoreProvider>
    </BrowserRouter>
  );
}
