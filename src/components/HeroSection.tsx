import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDownRight, Sparkles, ShoppingBag, Eye, MousePointerClick } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const HeroSection: React.FC = () => {
  const { lookbook, products, addToCart, setSelectedProduct } = useStore();
  const [activeSlide, setActiveSlide] = useState(0);
  const [hoveredHotspotId, setHoveredHotspotId] = useState<string | null>(null);

  // Use the two dual-item photos in Hero so users immediately experience hovering BOTH shirt & bag
  const heroScenes = lookbook.slice(0, 2);
  const currentScene = heroScenes[activeSlide] || lookbook[0];

  return (
    <section
      id="top"
      className="relative min-h-screen pt-28 pb-12 overflow-hidden flex flex-col justify-between"
    >
      {/* Ambient Animated Background Blobs */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="animate-float-slow absolute -top-24 -right-24 w-[520px] h-[520px] rounded-full bg-[#5B162C]/[0.07] blur-3xl" />
        <div
          className="animate-float-slow absolute top-1/2 -left-32 w-[440px] h-[440px] rounded-full bg-[#E9B8C6]/25 blur-3xl"
          style={{ animationDelay: '-3.5s' }}
        />
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              'radial-gradient(#5B162C 1px, transparent 1px)',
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
                    className="absolute -bottom-1.5 left-0 w-full h-3 text-[#5B162C]/40"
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
                მაისურები და ეკო ჩანთები. მიიტანე მაუსი ფოტოზე გამოსახულ ტანსაცმელთან
                ან ჩანთასთან და აღმოაჩინე დეტალები.
              </motion.p>
            </div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.34 }}
              className="flex flex-wrap items-center gap-3.5"
            >
              <motion.a
                href="#catalog"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="group relative overflow-hidden inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-[#5B162C] text-white font-semibold text-sm shadow-[0_14px_34px_rgba(91,22,44,0.3)] hover:bg-[#3D0D1D] transition-colors"
              >
                <span className="shimmer-line pointer-events-none absolute inset-y-0 w-16 bg-white/25 blur-sm" />
                <span>კოლექციის ნახვა</span>
                <ArrowDownRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </motion.a>

              <motion.a
                href="#lookbook"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 px-6 py-4 rounded-full bg-white/80 backdrop-blur-md border border-[#5B162C]/20 text-[#5B162C] font-semibold text-sm hover:bg-white transition-colors shadow-sm"
              >
                <Sparkles className="w-4 h-4" />
                <span>ინტერაქტიული ლუქბუქი</span>
              </motion.a>
            </motion.div>

            {/* Brand Stats / Trust Badges */}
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
                  B2C & B2B
                </div>
                <div className="text-xs text-[#6E6266] mt-0.5">საცალო და საბითუმო</div>
              </div>
              <div>
                <div className="font-display text-2xl sm:text-3xl font-semibold text-[#5B162C]">
                  24-48სთ
                </div>
                <div className="text-xs text-[#6E6266] mt-0.5">მიწოდება საქართველოში</div>
              </div>
            </motion.div>
          </div>

          {/* Right Interactive Lookbook Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 relative"
          >
            <div className="relative mx-auto max-w-[520px]">
              {/* Floating Interactive Hint Pill */}
              <motion.div
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="absolute -top-4 left-1/2 -translate-x-1/2 z-30 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#191416]/88 backdrop-blur-md text-white text-xs font-medium shadow-lg whitespace-nowrap"
              >
                <MousePointerClick className="w-3.5 h-3.5 text-[#F4B6C2]" />
                <span>მიიტანე მაუსი წერტილებზე — მაისური & ჩანთა</span>
              </motion.div>

              {/* Main Editorial Image Card */}
              <div className="relative aspect-[3/4] rounded-[2.2rem] overflow-hidden shadow-[0_30px_80px_rgba(91,22,44,0.18)] border-4 border-white bg-[#EDE4D7]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentScene.id}
                    src={currentScene.image}
                    alt={currentScene.title}
                    initial={{ opacity: 0, scale: 1.06 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full h-full object-cover"
                  />
                </AnimatePresence>

                {/* Subtle bottom gradient for legibility */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/45 via-black/15 to-transparent" />

                {/* Interactive Hotspots right on the clothing & bag */}
                {currentScene.hotspots.map((hs) => {
                  const prod = products.find((p) => p.id === hs.productId);
                  if (!prod) return null;
                  const isOpen = hoveredHotspotId === hs.id;
                  const openLeft = hs.x > 48;

                  return (
                    <div
                      key={hs.id}
                      style={{ left: `${hs.x}%`, top: `${hs.y}%` }}
                      className="absolute -translate-x-1/2 -translate-y-1/2 z-20"
                      onMouseEnter={() => setHoveredHotspotId(hs.id)}
                      onMouseLeave={() => setHoveredHotspotId(null)}
                    >
                      {/* Pulsing Beacon */}
                      <motion.button
                        whileHover={{ scale: 1.18 }}
                        whileTap={{ scale: 0.92 }}
                        onClick={() =>
                          setHoveredHotspotId(isOpen ? null : hs.id)
                        }
                        className="relative flex items-center justify-center w-9 h-9 rounded-full bg-white/95 text-[#5B162C] shadow-[0_6px_24px_rgba(0,0,0,0.28)] cursor-pointer border-2 border-[#5B162C]"
                        aria-label={prod.name}
                      >
                        <span className="hotspot-ring absolute inset-0 rounded-full border-2 border-white" />
                        <span className="w-2.5 h-2.5 rounded-full bg-[#5B162C]" />
                      </motion.button>

                      {/* Floating Mini Label when not hovered */}
                      {!isOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="pointer-events-none absolute top-10 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full bg-black/65 backdrop-blur-md text-white text-[11px] font-medium whitespace-nowrap"
                        >
                          {hs.tag} • {prod.price}₾
                        </motion.div>
                      )}

                      {/* Ultra-Modern Frosted Glass Tooltip Card */}
                      <AnimatePresence>
                        {isOpen && (
                          <motion.div
                            initial={{ opacity: 0, scale: 0.86, y: 12 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.88, y: 8 }}
                            transition={{
                              type: 'spring',
                              stiffness: 420,
                              damping: 26,
                            }}
                            className={`absolute bottom-12 ${
                              openLeft ? 'right-0' : 'left-0'
                            } w-64 sm:w-72 rounded-2xl bg-white/92 backdrop-blur-xl p-4 shadow-[0_24px_60px_rgba(25,20,22,0.26)] border border-white/80 text-left z-30`}
                          >
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <span className="inline-block px-2 py-0.5 rounded-full bg-[#5B162C]/10 text-[#5B162C] text-[10px] font-bold uppercase tracking-wider">
                                  {hs.tag}
                                </span>
                                <h4 className="font-semibold text-sm text-[#191416] mt-1 leading-snug">
                                  {prod.name}
                                </h4>
                              </div>
                              <div className="text-right shrink-0">
                                <div className="text-base font-extrabold text-[#5B162C]">
                                  {prod.price} ₾
                                </div>
                                {prod.oldPrice && (
                                  <div className="text-[11px] text-[#8E8286] line-through">
                                    {prod.oldPrice} ₾
                                  </div>
                                )}
                              </div>
                            </div>

                            <p className="text-xs text-[#5C5155] mt-2 leading-relaxed line-clamp-2">
                              {prod.description}
                            </p>

                            <div className="flex items-center gap-2 mt-3.5">
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  addToCart(prod.id, prod.sizes[0], 1);
                                }}
                                className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-[#5B162C] hover:bg-[#3D0D1D] text-white text-xs font-semibold transition-colors cursor-pointer"
                              >
                                <ShoppingBag className="w-3.5 h-3.5" />
                                <span>კალათაში</span>
                              </button>
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setSelectedProduct(prod);
                                }}
                                className="p-2 rounded-xl bg-[#F3ECE4] hover:bg-[#E7DBD0] text-[#5B162C] transition-colors cursor-pointer"
                                title="დეტალურად"
                              >
                                <Eye className="w-4 h-4" />
                              </button>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}

                {/* Scene Switcher Overlay */}
                <div className="absolute bottom-4 inset-x-4 flex items-center justify-end gap-2 z-10">
                  <div className="text-white text-right mr-2">
                    <div className="text-xs opacity-85">{currentScene.location}</div>
                    <div className="font-serif-ka font-semibold text-base">
                      {currentScene.title}
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 bg-white/20 backdrop-blur-md p-1 rounded-full border border-white/30">
                    {heroScenes.map((scene, idx) => (
                      <button
                        key={scene.id}
                        onClick={() => {
                          setActiveSlide(idx);
                          setHoveredHotspotId(null);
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
              </div>

              {/* Floating Brand Logo Medallion */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="hidden sm:flex absolute -bottom-5 -left-6 z-20 items-center gap-3 px-4 py-3 rounded-2xl bg-white/95 backdrop-blur-xl shadow-[0_18px_45px_rgba(91,22,44,0.16)] border border-[#5B162C]/10"
              >
                <img
                  src="./photos/logo.jpg"
                  alt="გულიდან"
                  className="w-10 h-10 object-contain logo-multiply"
                />
                <div>
                  <div className="text-xs font-bold text-[#5B162C]">გულიდან</div>
                  <div className="text-[11px] text-[#6E6266]">
                    ქართული ხელწერა
                  </div>
                </div>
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
              <span>საცალო და B2B შეკვეთები</span>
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
