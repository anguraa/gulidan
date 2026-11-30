import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDownRight, Sparkles, Eye, ShoppingBag } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const HeroSection: React.FC = () => {
  const { lookbook, products, addToCart, setSelectedProduct } = useStore();
  const [activeSlide, setActiveSlide] = useState(0);
  const [hoveredZoneId, setHoveredZoneId] = useState<string | null>(null);
  const [cardHovered, setCardHovered] = useState(false);

  const heroScenes = lookbook.slice(0, 2);
  const currentScene = heroScenes[activeSlide] || lookbook[0];

  const activeZone =
    currentScene.zones.find((z) => z.id === hoveredZoneId) ||
    currentScene.zones[0];
  const activeProduct = products.find((p) => p.id === activeZone?.productId);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="top"
      className="relative min-h-screen pt-28 pb-12 overflow-hidden flex flex-col justify-between"
    >
      {/* Ambient Animated Background Blobs */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="animate-float-slow absolute -top-24 -right-24 w-[540px] h-[540px] rounded-full bg-[#5B162C]/[0.07] blur-3xl" />
        <div
          className="animate-float-slow absolute top-1/2 -left-32 w-[460px] h-[460px] rounded-full bg-[#E9B8C6]/25 blur-3xl"
          style={{ animationDelay: '-3.5s' }}
        />
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage: 'radial-gradient(#5B162C 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />
      </div>

      <div className="mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 flex-1 flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center w-full py-6">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6 space-y-7">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/85 backdrop-blur-md border border-[#5B162C]/15 shadow-sm"
            >
              <span className="w-2 h-2 rounded-full bg-[#5B162C] animate-pulse" />
              <span className="text-xs font-medium tracking-wide text-[#5B162C]">
                ქართული დიზაინი • თბილისი
              </span>
            </motion.div>

            <div className="space-y-4">
              <motion.h1
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="font-serif-ka text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#191416] leading-[1.12]"
              >
                სტილი, რომელიც{' '}
                <span className="relative inline-block text-[#5B162C]">
                  გულიდან
                  <motion.svg
                    viewBox="0 0 220 14"
                    fill="none"
                    className="absolute -bottom-1.5 left-0 w-full h-3 text-[#5B162C]/45"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 1.1, delay: 0.55 }}
                  >
                    <motion.path
                      d="M3 10C58 3 162 2 217 10"
                      stroke="currentColor"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 1.1, delay: 0.55 }}
                    />
                  </motion.svg>
                </span>{' '}
                იქმნება
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.22 }}
                className="text-base sm:text-lg text-[#5C5155] max-w-xl leading-relaxed"
              >
                საავტორო ქართული კალიგრაფიითა და ილუსტრაციებით შექმნილი ოვერსაიზ
                მაისურები და ეკო ჩანთები. მიიტანე მაუსი ფოტოზე გამოსახულ მაისურზე
                ან ჩანთაზე და დააკლიკე დეტალების სანახავად.
              </motion.p>
            </div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.34 }}
              className="flex flex-wrap items-center gap-3.5"
            >
              <motion.button
                onClick={() => scrollTo('catalog')}
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.96 }}
                className="group relative overflow-hidden inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-[#5B162C] text-white font-semibold text-sm shadow-[0_14px_34px_rgba(91,22,44,0.3)] hover:bg-[#3D0D1D] transition-colors cursor-pointer"
              >
                <span className="shimmer-line pointer-events-none absolute inset-y-0 w-16 bg-white/25 blur-sm" />
                <span>კოლექციის ნახვა</span>
                <ArrowDownRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </motion.button>

              <motion.button
                onClick={() => scrollTo('lookbook')}
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.96 }}
                className="inline-flex items-center gap-2 px-6 py-4 rounded-full bg-white/85 backdrop-blur-md border border-[#5B162C]/20 text-[#5B162C] font-semibold text-sm hover:bg-white transition-colors shadow-sm cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span>ინტერაქტიული ლუქბუქი</span>
              </motion.button>
            </motion.div>

            {/* Brand Highlights (Clean consumer only, no B2B) */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.48 }}
              className="grid grid-cols-3 gap-4 pt-4 border-t border-[#5B162C]/10 max-w-lg"
            >
              <div>
                <div className="font-display text-2xl sm:text-3xl font-semibold text-[#5B162C]">
                  100%
                </div>
                <div className="text-xs text-[#6E6266] mt-0.5">ორგანული ბამბა</div>
              </div>
              <div>
                <div className="font-display text-2xl sm:text-3xl font-semibold text-[#5B162C]">
                  ქართული
                </div>
                <div className="text-xs text-[#6E6266] mt-0.5">საავტორო დიზაინი</div>
              </div>
              <div>
                <div className="font-display text-2xl sm:text-3xl font-semibold text-[#5B162C]">
                  24-48სთ
                </div>
                <div className="text-xs text-[#6E6266] mt-0.5">მიწოდება საქართველოში</div>
              </div>
            </motion.div>
          </div>

          {/* Right Dot-Free Interactive Editorial Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 relative"
          >
            <div className="relative mx-auto max-w-[510px]">
              {/* Main Editorial Image Card */}
              <motion.div
                onMouseEnter={() => setCardHovered(true)}
                onMouseLeave={() => {
                  setCardHovered(false);
                  setHoveredZoneId(null);
                }}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.45 }}
                className="relative aspect-[3/4] rounded-[2.4rem] overflow-hidden shadow-[0_32px_85px_rgba(91,22,44,0.18)] border-4 border-white bg-[#EDE4D7]"
              >
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentScene.id}
                    src={currentScene.image}
                    alt={currentScene.title}
                    initial={{ opacity: 0, scale: 1.08 }}
                    animate={{
                      opacity: 1,
                      scale: cardHovered ? 1.05 : 1,
                    }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full h-full object-cover"
                  />
                </AnimatePresence>

                {/* Silky Ambient Sheen on Hover */}
                <motion.div
                  animate={{ opacity: cardHovered ? 1 : 0 }}
                  transition={{ duration: 0.5 }}
                  className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#5B162C]/35 via-transparent to-white/15"
                />

                {/* Top Scene Switcher */}
                <div className="absolute top-4 inset-x-4 flex items-center justify-between z-20">
                  <div className="px-3.5 py-1.5 rounded-full bg-black/35 backdrop-blur-md text-white text-[11px] font-medium border border-white/20">
                    {currentScene.location} • {currentScene.title}
                  </div>
                  <div className="flex items-center gap-1 bg-black/35 backdrop-blur-md p-1 rounded-full border border-white/25">
                    {heroScenes.map((scene, idx) => (
                      <button
                        key={scene.id}
                        onClick={() => {
                          setActiveSlide(idx);
                          setHoveredZoneId(null);
                        }}
                        className={`px-3 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                          idx === activeSlide
                            ? 'bg-white text-[#5B162C] shadow-sm'
                            : 'text-white hover:bg-white/15'
                        }`}
                      >
                        0{idx + 1}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Invisible Luminous Hover Zones over Sweatshirt & Tote Bag (NO UGLY DOTS!) */}
                {currentScene.zones.map((zone) => {
                  const prod = products.find((p) => p.id === zone.productId);
                  if (!prod) return null;
                  const isFocused = hoveredZoneId === zone.id;

                  return (
                    <motion.button
                      key={zone.id}
                      type="button"
                      onMouseEnter={() => setHoveredZoneId(zone.id)}
                      onClick={() => setSelectedProduct(prod)}
                      style={{
                        left: `${zone.left}%`,
                        top: `${zone.top}%`,
                        width: `${zone.width}%`,
                        height: `${zone.height}%`,
                      }}
                      className="absolute z-10 rounded-[1.8rem] cursor-pointer focus:outline-none group"
                      aria-label={`${zone.tag} — ${prod.name}`}
                    >
                      {/* Soft Luminous Editorial Frame when mouse glides over shirt or bag */}
                      <motion.div
                        initial={false}
                        animate={{
                          opacity: isFocused ? 1 : 0,
                          scale: isFocused ? 1 : 0.94,
                        }}
                        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                        className="w-full h-full rounded-[1.8rem] border-2 border-white/85 bg-white/12 backdrop-blur-[1.5px] shadow-[0_0_40px_rgba(255,255,255,0.35),inset_0_0_24px_rgba(255,255,255,0.2)] flex items-center justify-center"
                      >
                        <motion.span
                          initial={false}
                          animate={{
                            y: isFocused ? 0 : 8,
                            opacity: isFocused ? 1 : 0,
                          }}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/95 text-[#5B162C] text-[11px] font-bold shadow-lg whitespace-nowrap"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>{zone.tag} • {prod.price}₾</span>
                        </motion.span>
                      </motion.div>
                    </motion.button>
                  );
                })}

                {/* Sleek Floating Bottom Glass Dock — Always 100% Readable! */}
                {activeProduct && (
                  <div className="absolute bottom-4 inset-x-4 z-20 space-y-2">
                    {/* Interactive Item Pills (Shirt / Bag) */}
                    {currentScene.zones.length > 1 && (
                      <div className="flex items-center gap-2">
                        {currentScene.zones.map((z) => {
                          const p = products.find((item) => item.id === z.productId);
                          if (!p) return null;
                          const isSelected = activeZone?.id === z.id;
                          return (
                            <button
                              key={z.id}
                              onMouseEnter={() => setHoveredZoneId(z.id)}
                              onClick={() => setSelectedProduct(p)}
                              className={`px-3.5 py-1.5 rounded-full text-xs font-bold backdrop-blur-md transition-all cursor-pointer ${
                                isSelected
                                  ? 'bg-[#5B162C] text-white shadow-lg scale-105'
                                  : 'bg-white/85 text-[#191416] hover:bg-white'
                              }`}
                            >
                              {z.tag} • {p.price}₾
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {/* Clean Glass Info Strip */}
                    <motion.div
                      key={activeProduct.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.28 }}
                      className="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-white/92 backdrop-blur-xl shadow-[0_18px_45px_rgba(25,20,22,0.22)] border border-white"
                    >
                      <div
                        onClick={() => setSelectedProduct(activeProduct)}
                        className="min-w-0 cursor-pointer flex-1"
                      >
                        <div className="text-xs font-bold text-[#191416] truncate">
                          {activeProduct.name}
                        </div>
                        <div className="text-[11px] text-[#6E6266] truncate mt-0.5">
                          {activeProduct.subtitle}
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          onClick={() => setSelectedProduct(activeProduct)}
                          className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-[#F3ECE4] hover:bg-[#E7DBD0] text-[#5B162C] text-xs font-bold transition-colors cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>ნახვა</span>
                        </button>
                        <button
                          onClick={() =>
                            addToCart(activeProduct.id, activeProduct.sizes[0], 1)
                          }
                          className="p-2 rounded-xl bg-[#5B162C] hover:bg-[#3D0D1D] text-white transition-colors cursor-pointer"
                          title="კალათაში დამატება"
                        >
                          <ShoppingBag className="w-4 h-4" />
                        </button>
                      </div>
                    </motion.div>
                  </div>
                )}
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Animated Editorial Marquee */}
      <div className="mt-10 border-y border-[#5B162C]/10 bg-white/55 backdrop-blur-sm py-3.5 overflow-hidden">
        <div className="animate-marquee flex items-center gap-10 text-sm font-medium text-[#5B162C]/85">
          {[...Array(2)].map((_, repeatIdx) => (
            <div key={repeatIdx} className="flex items-center gap-10 shrink-0">
              <span>♥ გულიდან შექმნილი</span>
              <span>•</span>
              <span>ქართული კალიგრაფიული მაისურები</span>
              <span>•</span>
              <span>მილიონ ვარსკვლავში მაინც შენ გიპოვიდი</span>
              <span>•</span>
              <span>ეკო ტილოს ჩანთები</span>
              <span>•</span>
              <span>თბილისი, საქართველო</span>
              <span>•</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
