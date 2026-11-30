import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, Sparkles } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { InteractiveGarmentPhoto } from './InteractiveGarmentPhoto';

export const HeroSection: React.FC = () => {
  const { lookbook, products, setSelectedProduct } = useStore();
  const [activeSlide, setActiveSlide] = useState(0);

  const heroScenes = lookbook.slice(0, 2);
  const currentScene = heroScenes[activeSlide] || lookbook[0];

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="top"
      className="relative min-h-[100dvh] pt-24 sm:pt-28 pb-10 sm:pb-12 overflow-hidden flex flex-col justify-between"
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
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-center w-full py-3 sm:py-6">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6 space-y-5 sm:space-y-7 order-2 lg:order-1">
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
              className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3"
            >
              <motion.button
                onClick={() => scrollTo('catalog')}
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.96 }}
                className="group relative overflow-hidden inline-flex items-center justify-center gap-2.5 px-7 py-3.5 sm:py-4 rounded-full bg-[#5B162C] text-white font-semibold text-sm shadow-[0_14px_34px_rgba(91,22,44,0.3)] hover:bg-[#3D0D1D] transition-colors cursor-pointer"
              >
                <span className="shimmer-line pointer-events-none absolute inset-y-0 w-16 bg-white/25 blur-sm" />
                <span>კოლექციის ნახვა</span>
                <ArrowDownRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </motion.button>

              <motion.button
                onClick={() => scrollTo('lookbook')}
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.96 }}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:py-4 rounded-full bg-white/85 backdrop-blur-md border border-[#5B162C]/20 text-[#5B162C] font-semibold text-sm hover:bg-white transition-colors shadow-sm cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span>ინტერაქტიული ლუქბუქი</span>
              </motion.button>
            </motion.div>

            {/* Brand Highlights */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.48 }}
              className="grid grid-cols-3 gap-2.5 sm:gap-4 pt-4 border-t border-[#5B162C]/10 max-w-lg"
            >
              <div>
                <div className="font-display text-lg sm:text-3xl font-semibold text-[#5B162C] leading-tight">
                  100%
                </div>
                <div className="text-[11px] sm:text-xs text-[#6E6266] mt-0.5">ორგანული ბამბა</div>
              </div>
              <div>
                <div className="font-display text-lg sm:text-3xl font-semibold text-[#5B162C] leading-tight">
                  ქართული
                </div>
                <div className="text-[11px] sm:text-xs text-[#6E6266] mt-0.5">საავტორო დიზაინი</div>
              </div>
              <div>
                <div className="font-display text-lg sm:text-3xl font-semibold text-[#5B162C] leading-tight">
                  24-48სთ
                </div>
                <div className="text-[11px] sm:text-xs text-[#6E6266] mt-0.5">მიწოდება</div>
              </div>
            </motion.div>
          </div>

          {/* Right Organic Box-Free Interactive Editorial Showcase (shown FIRST on mobile for instant visual impact!) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 relative order-1 lg:order-2"
          >
            <div className="relative mx-auto max-w-[360px] sm:max-w-[500px]">
              <div className="relative aspect-[4/4.6] sm:aspect-[3/4] rounded-[2rem] sm:rounded-[2.4rem] overflow-hidden shadow-[0_24px_65px_rgba(91,22,44,0.18)] border-[3px] sm:border-4 border-white bg-[#EDE4D7]">
                <InteractiveGarmentPhoto
                  image={currentScene.image}
                  alt={currentScene.title}
                  zones={currentScene.zones}
                  products={products}
                  onSelectProduct={(p) => setSelectedProduct(p)}
                  className="w-full h-full"
                />

                {/* Top Scene Switcher */}
                <div className="absolute top-4 inset-x-4 flex items-center justify-between z-30 pointer-events-none">
                  <div className="px-3.5 py-1.5 rounded-full bg-black/32 backdrop-blur-md text-white text-[11px] font-medium border border-white/20">
                    {currentScene.location} • {currentScene.title}
                  </div>
                  <div className="pointer-events-auto flex items-center gap-1 bg-black/32 backdrop-blur-md p-1 rounded-full border border-white/25">
                    {heroScenes.map((scene, idx) => (
                      <button
                        key={scene.id}
                        onClick={() => setActiveSlide(idx)}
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

                {/* Minimal Whisper Hint at Bottom */}
                <div className="pointer-events-none absolute bottom-3.5 left-1/2 -translate-x-1/2 z-20 px-3.5 py-1.5 rounded-full bg-black/45 backdrop-blur-md text-white/95 text-[10.5px] sm:text-[11px] font-medium border border-white/15 whitespace-nowrap max-w-[92%] truncate">
                  <span className="hidden md:inline">✨ მიიტანე მაუსი მაისურზე ან ჩანთაზე</span>
                  <span className="md:hidden">✨ შეეხე მაისურს ან ჩანთას ფოტოზე</span>
                </div>
              </div>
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
