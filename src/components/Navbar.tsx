import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShoppingBag,
  Heart,
  ShieldCheck,
  User,
  Menu,
  X,
  Home,
  LayoutGrid,
  PlayCircle,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';

const NAV_LINKS = [
  { id: 'lookbook', label: 'ლუქბუქი' },
  { id: 'catalog', label: 'კოლექცია' },
  { id: 'tiktok-reels', label: 'ვიდეოები' },
  { id: 'social', label: 'სოციალური' },
];

export const Navbar: React.FC = () => {
  const {
    cart,
    wishlist,
    settings,
    currentUser,
    setIsCartOpen,
    setIsAdminOpen,
    setIsAuthOpen,
  } = useStore();

  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('top');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [heartBursts, setHeartBursts] = useState<
    Array<{
      id: number;
      x: number;
      y: number;
      rotate: number;
      scale: number;
      color: string;
      delay: number;
    }>
  >([]);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const triggerLogoHearts = () => {
    const palette = ['#5B162C', '#8A2646', '#D44D7A', '#F48FB1', '#B82952', '#E57399'];
    const batchId = Date.now();
    const particles = Array.from({ length: 20 }, (_, i) => ({
      id: batchId + i,
      x: (Math.random() - 0.18) * 260,
      y: 60 + Math.random() * 220,
      rotate: (Math.random() - 0.5) * 90,
      scale: 0.65 + Math.random() * 0.9,
      color: palette[i % palette.length],
      delay: Math.random() * 0.16,
    }));
    setHeartBursts((prev) => [...prev, ...particles]);
    setTimeout(() => {
      setHeartBursts((prev) => prev.filter((p) => p.id < batchId || p.id >= batchId + 20));
    }, 1500);
    scrollToSection('top');
  };

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 28);
      const scrollPos = window.scrollY + 240;
      let current = 'top';
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (el && el.offsetTop <= scrollPos) {
          current = link.id;
        }
      }
      setActiveSection(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          scrolled ? 'py-2 px-3 sm:py-2.5 sm:px-6' : 'py-3 px-3 sm:py-4 sm:px-8'
        }`}
      >
        <div
          className={`mx-auto max-w-7xl rounded-full transition-all duration-500 ${
            scrolled
              ? 'bg-white/88 backdrop-blur-xl shadow-[0_12px_40px_rgba(91,22,44,0.09)] border border-[#5B162C]/10 px-3.5 py-2 sm:px-5 sm:py-2.5'
              : 'bg-white/70 backdrop-blur-md border border-white/75 px-3.5 py-2 sm:px-5 sm:py-3'
          }`}
        >
          <div className="flex items-center justify-between gap-2 sm:gap-4">
            {/* Brand Logo with Magical Floating Hearts Burst */}
            <div className="relative">
              <button
                onClick={triggerLogoHearts}
                className="flex items-center gap-2.5 sm:gap-3 group cursor-pointer"
                title="გულიდან ♥"
              >
                <motion.div
                  whileHover={{ scale: 1.14, rotate: -6 }}
                  whileTap={{ scale: 0.86, rotate: 6 }}
                  transition={{ type: 'spring', stiffness: 450, damping: 16 }}
                  className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white shadow-sm border border-[#5B162C]/15 flex items-center justify-center overflow-hidden shrink-0"
                >
                  <img
                    src="./photos/logo.jpg"
                    alt={settings.brandName}
                    className="w-7 h-7 sm:w-8 sm:h-8 object-contain logo-multiply"
                  />
                </motion.div>
                <div className="flex flex-col text-left">
                  <span className="font-serif-ka text-lg sm:text-xl font-bold tracking-tight text-[#5B162C] leading-none">
                    {settings.brandName}
                  </span>
                  <span className="text-[8.5px] sm:text-[10px] uppercase tracking-[0.16em] sm:tracking-[0.22em] text-[#6E6266] mt-0.5 whitespace-nowrap">
                    Georgian Design
                  </span>
                </div>
              </button>

              {/* Floating Heart Fountain Burst Layer */}
              <div className="pointer-events-none fixed top-6 left-10 z-[90]">
                <AnimatePresence>
                  {heartBursts.map((p) => (
                    <motion.div
                      key={p.id}
                      initial={{ x: 0, y: 0, scale: 0, opacity: 1, rotate: 0 }}
                      animate={{
                        x: p.x,
                        y: [0, -35, p.y],
                        scale: [0, p.scale * 1.25, p.scale * 0.85, 0],
                        opacity: [0, 1, 0.9, 0],
                        rotate: p.rotate,
                      }}
                      exit={{ opacity: 0 }}
                      transition={{
                        duration: 1.35,
                        delay: p.delay,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      style={{ color: p.color }}
                      className="absolute"
                    >
                      <Heart className="w-5 h-5 fill-current drop-shadow-sm" />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-1 bg-[#FAF7F4]/70 p-1 rounded-full border border-[#5B162C]/8">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <button
                    key={link.id}
                    onClick={() => scrollToSection(link.id)}
                    className={`relative px-4 py-2 text-sm font-medium rounded-full transition-colors cursor-pointer ${
                      isActive
                        ? 'text-white'
                        : 'text-[#2E2528] hover:text-[#5B162C]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="navActivePill"
                        transition={{
                          type: 'spring',
                          stiffness: 420,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-full bg-[#5B162C] shadow-[0_6px_18px_rgba(91,22,44,0.28)] z-0"
                      />
                    )}
                    <span className="relative z-10">{link.label}</span>
                  </button>
                );
              })}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsAuthOpen(true)}
                className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold text-[#2E2528] bg-white/90 border border-[#5B162C]/15 hover:border-[#5B162C] hover:text-[#5B162C] transition-colors cursor-pointer"
              >
                <User className="w-3.5 h-3.5 text-[#5B162C]" />
                <span>{currentUser ? currentUser.name.split(' ')[0] : 'შესვლა'}</span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                onClick={() => setIsAdminOpen(true)}
                className="hidden sm:inline-flex items-center justify-center p-2.5 rounded-full text-[#5B162C] bg-[#5B162C]/8 hover:bg-[#5B162C]/16 transition-colors cursor-pointer"
                title="ადმინ პანელი"
                aria-label="ადმინ პანელი"
              >
                <ShieldCheck className="w-4 h-4" />
              </motion.button>

              <button
                onClick={() => scrollToSection('catalog')}
                className="hidden sm:inline-flex relative p-2.5 rounded-full text-[#2E2528] hover:text-[#5B162C] hover:bg-[#5B162C]/8 transition-colors cursor-pointer"
                title="რჩეულები"
              >
                <Heart className="w-4.5 h-4.5" />
                {wishlist.length > 0 && (
                  <motion.span
                    key={wishlist.length}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-[#5B162C] text-white text-[10px] font-bold flex items-center justify-center"
                  >
                    {wishlist.length}
                  </motion.span>
                )}
              </button>

              {/* Cart Button */}
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsCartOpen(true)}
                className="relative inline-flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-full bg-[#5B162C] hover:bg-[#3D0D1D] text-white text-xs sm:text-sm font-medium shadow-[0_8px_22px_rgba(91,22,44,0.28)] transition-colors cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                <span className="hidden sm:inline">კალათა</span>
                <AnimatePresence mode="popLayout">
                  {cartCount > 0 && (
                    <motion.span
                      key={cartCount}
                      initial={{ scale: 0, rotate: -20 }}
                      animate={{ scale: 1, rotate: 0 }}
                      exit={{ scale: 0 }}
                      transition={{ type: 'spring', stiffness: 500, damping: 20 }}
                      className="min-w-4.5 h-4.5 sm:min-w-5 sm:h-5 px-1 sm:px-1.5 rounded-full bg-white text-[#5B162C] text-[10px] sm:text-xs font-bold flex items-center justify-center"
                    >
                      {cartCount}
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>

              {/* Mobile Hamburger */}
              <button
                onClick={() => setMobileMenuOpen((v) => !v)}
                className="md:hidden p-2 rounded-full text-[#191416] hover:bg-[#5B162C]/8"
                aria-label="მენიუ"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Mobile Drawer */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="md:hidden overflow-hidden border-t border-[#5B162C]/10 mt-2.5 pt-2.5 pb-1"
              >
                <div className="flex flex-col gap-1">
                  {NAV_LINKS.map((link) => (
                    <button
                      key={link.id}
                      onClick={() => scrollToSection(link.id)}
                      className="px-4 py-2.5 rounded-2xl text-sm font-medium text-left text-[#191416] hover:bg-[#5B162C]/8 hover:text-[#5B162C]"
                    >
                      {link.label}
                    </button>
                  ))}
                  <div className="h-px bg-[#5B162C]/10 my-1" />
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setIsAuthOpen(true);
                    }}
                    className="flex items-center gap-2.5 px-4 py-2.5 rounded-2xl text-sm font-semibold text-[#191416] hover:bg-[#5B162C]/8 text-left"
                  >
                    <User className="w-4 h-4 text-[#5B162C]" />
                    <span>{currentUser ? currentUser.name : 'ავტორიზაცია'}</span>
                  </button>
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setIsAdminOpen(true);
                    }}
                    className="flex items-center gap-2.5 px-4 py-2.5 rounded-2xl text-sm font-semibold text-[#5B162C] hover:bg-[#5B162C]/8 text-left"
                  >
                    <ShieldCheck className="w-4 h-4" />
                    <span>ადმინ პანელი</span>
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.header>

      {/* Native-Style Floating Mobile Bottom Navigation Bar */}
      <nav
        aria-label="მობილური ნავიგაცია"
        className="md:hidden fixed bottom-3 inset-x-3 z-40 rounded-full bg-white/92 backdrop-blur-xl border border-[#5B162C]/12 shadow-[0_14px_40px_rgba(25,20,22,0.18)] px-2 py-1.5"
      >
        <div className="grid grid-cols-5 items-center">
          <button
            onClick={() => scrollToSection('top')}
            className={`flex flex-col items-center gap-0.5 py-1 rounded-full transition-colors ${
              activeSection === 'top' ? 'text-[#5B162C]' : 'text-[#6E6266]'
            }`}
          >
            <Home className="w-4.5 h-4.5" />
            <span className="text-[9.5px] font-semibold">მთავარი</span>
          </button>

          <button
            onClick={() => scrollToSection('catalog')}
            className={`flex flex-col items-center gap-0.5 py-1 rounded-full transition-colors ${
              activeSection === 'catalog' ? 'text-[#5B162C]' : 'text-[#6E6266]'
            }`}
          >
            <LayoutGrid className="w-4.5 h-4.5" />
            <span className="text-[9.5px] font-semibold">კოლექცია</span>
          </button>

          <button
            onClick={() => scrollToSection('tiktok-reels')}
            className={`flex flex-col items-center gap-0.5 py-1 rounded-full transition-colors ${
              activeSection === 'tiktok-reels' ? 'text-[#5B162C]' : 'text-[#6E6266]'
            }`}
          >
            <PlayCircle className="w-4.5 h-4.5" />
            <span className="text-[9.5px] font-semibold">ვიდეო</span>
          </button>

          <button
            onClick={() => setIsCartOpen(true)}
            className="relative flex flex-col items-center gap-0.5 py-1 rounded-full text-[#6E6266] active:text-[#5B162C]"
          >
            <div className="relative">
              <ShoppingBag className="w-4.5 h-4.5" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-2 min-w-4 h-4 px-1 rounded-full bg-[#5B162C] text-white text-[9px] font-bold flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </div>
            <span className="text-[9.5px] font-semibold">კალათა</span>
          </button>

          <button
            onClick={() => setIsAuthOpen(true)}
            className="flex flex-col items-center gap-0.5 py-1 rounded-full text-[#6E6266] active:text-[#5B162C]"
          >
            <User className="w-4.5 h-4.5" />
            <span className="text-[9.5px] font-semibold">
              {currentUser ? 'პროფილი' : 'შესვლა'}
            </span>
          </button>
        </div>
      </nav>
    </>
  );
};
