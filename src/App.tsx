import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { StoreProvider } from './context/StoreContext';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { InteractiveLookbook } from './components/InteractiveLookbook';
import { ProductCatalog } from './components/ProductCatalog';
import { SocialAndTikTokSection } from './components/SocialAndTikTokSection';
import { ProductModal } from './components/ProductModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { AuthModal } from './components/AuthModal';
import { AdminPanel } from './components/AdminPanel';
import { ToastContainer } from './components/ToastContainer';

const AppShell: React.FC = () => {
  const [showSplash, setShowSplash] = useState(true);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 900);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF7F4] text-[#191416] relative">
      {/* Top Scroll Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#5B162C] via-[#A2405D] to-[#5B162C] origin-left z-50"
      />

      {/* Brand Heart Entrance Preloader */}
      <AnimatePresence>
        {showSplash && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.45 } }}
            className="fixed inset-0 z-[70] bg-[#FAF7F4] flex flex-col items-center justify-center gap-3"
          >
            <motion.img
              src="./photos/logo.jpg"
              alt="გულიდან"
              initial={{ scale: 0.72, opacity: 0 }}
              animate={{ scale: [0.72, 1.08, 1], opacity: 1 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="w-24 h-24 object-contain logo-multiply"
            />
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="font-serif-ka text-2xl font-bold text-[#5B162C] tracking-wide"
            >
              გულიდან
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Navbar />
      <main>
        <HeroSection />
        <InteractiveLookbook />
        <ProductCatalog />
        <SocialAndTikTokSection />
      </main>

      <ProductModal />
      <CartDrawer />
      <CheckoutModal />
      <AuthModal />
      <AdminPanel />
      <ToastContainer />
    </div>
  );
};

export function App() {
  return (
    <StoreProvider>
      <AppShell />
    </StoreProvider>
  );
}

export default App;
