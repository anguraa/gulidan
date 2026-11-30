import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Heart, ShieldCheck, Menu, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const Navbar: React.FC = () => {
  const { cart, wishlist, settings, setIsCartOpen, setIsAdminOpen } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { href: '#lookbook', label: 'ლუქბუქი' },
    { href: '#catalog', label: 'კოლექცია' },
    { href: '#b2b', label: 'B2B შეკვეთა' },
    { href: '#social', label: 'სოციალური' },
  ];

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        scrolled
          ? 'py-2.5 px-4 sm:px-6'
          : 'py-4 px-4 sm:px-8'
      }`}
    >
      <div
        className={`mx-auto max-w-7xl rounded-full transition-all duration-500 ${
          scrolled
            ? 'bg-white/82 backdrop-blur-xl shadow-[0_10px_40px_rgba(91,22,44,0.08)] border border-[#5B162C]/10 px-5 py-2.5'
            : 'bg-white/60 backdrop-blur-md border border-white/60 px-5 py-3'
        }`}
      >
        <div className="flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <a href="#top" className="flex items-center gap-3 group">
            <motion.div
              whileHover={{ scale: 1.08, rotate: -4 }}
              transition={{ type: 'spring', stiffness: 400, damping: 18 }}
              className="relative w-10 h-10 rounded-full bg-white shadow-sm border border-[#5B162C]/15 flex items-center justify-center overflow-hidden"
            >
              <img
                src="./photos/logo.jpg"
                alt={settings.brandName}
                className="w-8 h-8 object-contain logo-multiply"
              />
            </motion.div>
            <div className="flex flex-col">
              <span className="font-serif-ka text-xl font-bold tracking-tight text-[#5B162C] leading-none">
                {settings.brandName}
              </span>
              <span className="text-[10px] uppercase tracking-[0.22em] text-[#6E6266] mt-0.5">
                Georgian Design
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative px-4 py-2 text-sm font-medium text-[#2E2528] hover:text-[#5B162C] transition-colors rounded-full hover:bg-[#5B162C]/5"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            {/* Admin Panel Trigger */}
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => setIsAdminOpen(true)}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold text-[#5B162C] bg-[#5B162C]/8 hover:bg-[#5B162C]/15 transition-colors cursor-pointer"
              title="ადმინ პანელი"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>ადმინი</span>
            </motion.button>

            {/* Wishlist Counter */}
            <a
              href="#catalog"
              className="relative p-2.5 rounded-full text-[#2E2528] hover:text-[#5B162C] hover:bg-[#5B162C]/8 transition-colors"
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
            </a>

            {/* Cart Button */}
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsCartOpen(true)}
              className="relative inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#5B162C] hover:bg-[#3D0D1D] text-white text-sm font-medium shadow-[0_8px_22px_rgba(91,22,44,0.28)] transition-colors cursor-pointer"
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
                    className="ml-0.5 min-w-5 h-5 px-1.5 rounded-full bg-white text-[#5B162C] text-xs font-bold flex items-center justify-center"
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
              className="md:hidden overflow-hidden border-t border-[#5B162C]/10 mt-3 pt-3 pb-1"
            >
              <div className="flex flex-col gap-1">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-4 py-2.5 rounded-2xl text-sm font-medium text-[#191416] hover:bg-[#5B162C]/8 hover:text-[#5B162C]"
                  >
                    {link.label}
                  </a>
                ))}
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setIsAdminOpen(true);
                  }}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-2xl text-sm font-semibold text-[#5B162C] hover:bg-[#5B162C]/8 text-left"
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
  );
};
