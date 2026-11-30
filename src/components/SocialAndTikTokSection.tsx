import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  Heart,
  ShieldCheck,
  MapPin,
  Phone,
  Mail,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';

const TikTokIcon: React.FC<{ className?: string }> = ({ className = 'w-7 h-7' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
  </svg>
);

const InstagramIcon: React.FC<{ className?: string }> = ({ className = 'w-7 h-7' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    className={className}
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

function extractTikTokVideoId(url: string): string | null {
  const match = url.match(/video\/(\d+)/);
  return match ? match[1] : null;
}

export const SocialAndTikTokSection: React.FC = () => {
  const { settings, setIsAdminOpen } = useStore();
  const [burstTarget, setBurstTarget] = useState<'tiktok' | 'instagram' | null>(null);

  const realVideoIds = (settings.tiktokVideoUrls || [])
    .map(extractTikTokVideoId)
    .filter(Boolean) as string[];

  const triggerHeartPortal = (platform: 'tiktok' | 'instagram') => {
    setBurstTarget(platform);
    const url = platform === 'tiktok' ? settings.tiktokUrl : settings.instagramUrl;
    setTimeout(() => {
      window.open(url, '_blank', 'noopener,noreferrer');
      setTimeout(() => setBurstTarget(null), 500);
    }, 680);
  };

  return (
    <>
      {/* Heart-Burst Fullscreen Portal Animation */}
      <AnimatePresence>
        {burstTarget && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] bg-[#FAF7F4]/92 backdrop-blur-xl flex flex-col items-center justify-center pointer-events-none"
          >
            {[0, 1, 2].map((ring) => (
              <motion.div
                key={ring}
                initial={{ scale: 0.4, opacity: 0.8 }}
                animate={{ scale: 3.4, opacity: 0 }}
                transition={{
                  duration: 0.9,
                  delay: ring * 0.14,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="absolute w-32 h-32 rounded-full border-2 border-[#5B162C]/45"
              />
            ))}

            {[-70, -35, 0, 35, 70].map((offsetX, i) => (
              <motion.div
                key={i}
                initial={{ y: 20, x: 0, scale: 0, opacity: 0 }}
                animate={{
                  y: -110 - i * 12,
                  x: offsetX,
                  scale: [0, 1.2, 0.7],
                  opacity: [0, 1, 0],
                }}
                transition={{ duration: 0.85, delay: i * 0.05 }}
                className="absolute text-[#5B162C]"
              >
                <Heart className="w-5 h-5 fill-current" />
              </motion.div>
            ))}

            <div className="relative flex flex-col items-center">
              <motion.img
                src="./photos/logo.jpg"
                alt="გულიდან"
                initial={{ scale: 0.85, opacity: 0 }}
                animate={{ scale: [0.85, 1.12, 1], opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="w-28 h-28 object-contain logo-multiply"
              />
              <motion.div
                initial={{ y: 28, scale: 0.2, opacity: 0 }}
                animate={{ y: -18, scale: 1.15, opacity: 1 }}
                transition={{
                  type: 'spring',
                  stiffness: 360,
                  damping: 20,
                  delay: 0.18,
                }}
                className="w-16 h-16 rounded-full bg-[#5B162C] text-white shadow-[0_18px_45px_rgba(91,22,44,0.45)] flex items-center justify-center"
              >
                {burstTarget === 'tiktok' ? (
                  <TikTokIcon className="w-8 h-8" />
                ) : (
                  <InstagramIcon className="w-8 h-8" />
                )}
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Live Real TikTok Videos Embedded Directly on the Site */}
      <section id="tiktok-reels" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="max-w-xl"
            >
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#5B162C] mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                <span>ცოცხალი ვიდეოები</span>
              </div>
              <h2 className="font-serif-ka text-3xl sm:text-4xl lg:text-5xl font-bold text-[#191416]">
                კადრები <span className="text-[#5B162C]">გულიდან</span>
              </h2>
              <p className="text-[#5C5155] mt-2.5 text-sm sm:text-base">
                უყურე ჩვენს რეალურ ვიდეოებს პირდაპირ საიტზე — გულიდან შექმნილი
                ემოციები მოძრაობაში.
              </p>
            </motion.div>

            {/* Icon-only TikTok Launch Button */}
            <motion.button
              whileHover={{ scale: 1.08, y: -2 }}
              whileTap={{ scale: 0.94 }}
              onClick={() => triggerHeartPortal('tiktok')}
              className="self-start md:self-auto inline-flex items-center gap-2.5 px-5 py-3 rounded-full bg-[#191416] hover:bg-[#5B162C] text-white text-xs font-semibold shadow-lg transition-colors cursor-pointer"
              aria-label="TikTok"
            >
              <TikTokIcon className="w-4.5 h-4.5" />
              <span>მეტი ვიდეო</span>
            </motion.button>
          </div>

          {/* 4-Column Sleek Phone-Framed Live TikTok Players */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {realVideoIds.map((vid, idx) => (
              <motion.div
                key={vid}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ delay: idx * 0.09, duration: 0.6 }}
                whileHover={{ y: -6 }}
                className="relative rounded-[2.2rem] p-2 bg-white/90 backdrop-blur-md shadow-[0_20px_55px_rgba(91,22,44,0.12)] border border-[#5B162C]/12 overflow-hidden"
              >
                <div className="relative w-full h-[540px] rounded-[1.75rem] overflow-hidden bg-[#191416]">
                  <iframe
                    src={`https://www.tiktok.com/embed/v2/${vid}?lang=ka-GE`}
                    title={`გულიდან ვიდეო ${idx + 1}`}
                    className="w-full h-full border-0"
                    allow="encrypted-media; autoplay; fullscreen; picture-in-picture"
                    allowFullScreen
                    loading="lazy"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Heart-Origin Social Portal (Icon-Only TikTok & Instagram rising from Gulidan Heart) */}
      <section id="social" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-[2.8rem] bg-white/85 backdrop-blur-xl border border-[#5B162C]/12 shadow-[0_24px_70px_rgba(91,22,44,0.1)] px-6 py-12 sm:p-14 text-center"
          >
            <div className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 w-80 h-80 rounded-full bg-[#5B162C]/8 blur-3xl" />

            <div className="relative z-10 flex flex-col items-center space-y-6">
              <motion.div
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
                className="w-20 h-20 rounded-full bg-[#FAF7F4] border border-[#5B162C]/15 shadow-inner flex items-center justify-center"
              >
                <img
                  src="./photos/logo.jpg"
                  alt="გულიდან"
                  className="w-14 h-14 object-contain logo-multiply"
                />
              </motion.div>

              <div className="space-y-2">
                <h2 className="font-serif-ka text-2xl sm:text-4xl font-bold text-[#191416]">
                  ყველაფერი <span className="text-[#5B162C]">გულიდან</span> იწყება
                </h2>
                <p className="text-xs sm:text-sm text-[#6E6266] max-w-md mx-auto">
                  დააკლიკე სასურველ სიმბოლოს — გულიდან გადახვალ ჩვენს სივრცეში
                </p>
              </div>

              {/* Icon-Only Sculptural Heart-Hover Social Buttons */}
              <div className="flex items-center justify-center gap-7 pt-2">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.12, y: -6 }}
                  whileTap={{ scale: 0.92 }}
                  onClick={() => triggerHeartPortal('tiktok')}
                  aria-label="TikTok"
                  className="group relative w-20 h-20 rounded-[1.8rem] bg-[#FAF7F4] hover:bg-[#5B162C] border-2 border-[#5B162C]/20 hover:border-[#5B162C] text-[#5B162C] hover:text-white shadow-[0_14px_35px_rgba(91,22,44,0.14)] flex items-center justify-center transition-colors duration-300 cursor-pointer"
                >
                  <span className="pointer-events-none absolute -top-2 -right-2 w-6 h-6 rounded-full bg-white border border-[#5B162C]/20 flex items-center justify-center shadow-sm group-hover:scale-125 transition-transform">
                    <Heart className="w-3 h-3 text-[#5B162C] fill-current" />
                  </span>
                  <TikTokIcon className="w-8 h-8 transition-transform duration-300 group-hover:-translate-y-0.5" />
                </motion.button>

                <motion.button
                  type="button"
                  whileHover={{ scale: 1.12, y: -6 }}
                  whileTap={{ scale: 0.92 }}
                  onClick={() => triggerHeartPortal('instagram')}
                  aria-label="Instagram"
                  className="group relative w-20 h-20 rounded-[1.8rem] bg-[#FAF7F4] hover:bg-[#5B162C] border-2 border-[#5B162C]/20 hover:border-[#5B162C] text-[#5B162C] hover:text-white shadow-[0_14px_35px_rgba(91,22,44,0.14)] flex items-center justify-center transition-colors duration-300 cursor-pointer"
                >
                  <span className="pointer-events-none absolute -top-2 -right-2 w-6 h-6 rounded-full bg-white border border-[#5B162C]/20 flex items-center justify-center shadow-sm group-hover:scale-125 transition-transform">
                    <Heart className="w-3 h-3 text-[#5B162C] fill-current" />
                  </span>
                  <InstagramIcon className="w-8 h-8 transition-transform duration-300 group-hover:-translate-y-0.5" />
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#5B162C]/10 bg-white/75 backdrop-blur-md pt-14 pb-10 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#5B162C]/10">
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-white border border-[#5B162C]/15 flex items-center justify-center shadow-sm">
                  <img
                    src="./photos/logo.jpg"
                    alt={settings.brandName}
                    className="w-9 h-9 object-contain logo-multiply"
                  />
                </div>
                <div>
                  <div className="font-serif-ka text-2xl font-bold text-[#5B162C]">
                    {settings.brandName}
                  </div>
                  <div className="text-xs text-[#6E6266]">
                    ქართული დიზაინი სიყვარულით
                  </div>
                </div>
              </div>
              <p className="text-sm text-[#5C5155] max-w-sm leading-relaxed">
                {settings.tagline}
              </p>

              <div className="flex items-center gap-3 pt-1">
                <motion.button
                  whileHover={{ scale: 1.12, y: -2 }}
                  whileTap={{ scale: 0.92 }}
                  onClick={() => triggerHeartPortal('tiktok')}
                  aria-label="TikTok"
                  className="w-11 h-11 rounded-full bg-[#FAF7F4] border border-[#5B162C]/18 text-[#5B162C] hover:bg-[#5B162C] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <TikTokIcon className="w-4.5 h-4.5" />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.12, y: -2 }}
                  whileTap={{ scale: 0.92 }}
                  onClick={() => triggerHeartPortal('instagram')}
                  aria-label="Instagram"
                  className="w-11 h-11 rounded-full bg-[#FAF7F4] border border-[#5B162C]/18 text-[#5B162C] hover:bg-[#5B162C] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <InstagramIcon className="w-4.5 h-4.5" />
                </motion.button>
              </div>
            </div>

            <div className="md:col-span-3 space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-[#5B162C]">
                ნავიგაცია
              </div>
              <ul className="space-y-2 text-sm text-[#5C5155]">
                <li>
                  <a href="#lookbook" className="hover:text-[#5B162C] transition-colors">
                    ინტერაქტიული ლუქბუქი
                  </a>
                </li>
                <li>
                  <a href="#catalog" className="hover:text-[#5B162C] transition-colors">
                    მაისურები და ჩანთები
                  </a>
                </li>
                <li>
                  <a href="#tiktok-reels" className="hover:text-[#5B162C] transition-colors">
                    ვიდეო ისტორიები
                  </a>
                </li>
                <li>
                  <button
                    onClick={() => setIsAdminOpen(true)}
                    className="inline-flex items-center gap-1.5 text-[#5B162C] font-semibold hover:underline cursor-pointer"
                  >
                    <ShieldCheck className="w-4 h-4" />
                    <span>ადმინ პანელი</span>
                  </button>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4 space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-[#5B162C]">
                კონტაქტი
              </div>
              <ul className="space-y-2.5 text-sm text-[#5C5155]">
                <li className="flex items-center gap-2.5">
                  <MapPin className="w-4 h-4 text-[#5B162C]" />
                  <span>{settings.city}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#5B162C]" />
                  <span>{settings.phone}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#5B162C]" />
                  <span>{settings.email}</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#8E8286]">
            <div>© {new Date().getFullYear()} გულიდან • ყველა უფლება დაცულია.</div>
            <div>შექმნილია სიყვარულით საქართველოში ♥</div>
          </div>
        </div>
      </footer>
    </>
  );
};
