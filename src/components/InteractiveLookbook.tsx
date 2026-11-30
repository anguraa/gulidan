import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, Sparkles, ShoppingBag } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { LookbookScene } from '../types/store';

const LookbookCard: React.FC<{ scene: LookbookScene; index: number }> = ({
  scene,
  index,
}) => {
  const { products, setSelectedProduct, addToCart } = useStore();
  const [hoveredZoneId, setHoveredZoneId] = useState<string | null>(null);
  const [cardHovered, setCardHovered] = useState(false);

  const activeZone =
    scene.zones.find((z) => z.id === hoveredZoneId) || scene.zones[0];
  const activeProduct = products.find((p) => p.id === activeZone?.productId);

  return (
    <motion.div
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{
        duration: 0.65,
        delay: (index % 3) * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -8 }}
      onMouseEnter={() => setCardHovered(true)}
      onMouseLeave={() => {
        setCardHovered(false);
        setHoveredZoneId(null);
      }}
      className="group relative rounded-[2.2rem] overflow-hidden bg-[#EFE6DC] shadow-[0_14px_45px_rgba(25,20,22,0.08)] hover:shadow-[0_30px_75px_rgba(91,22,44,0.2)] transition-shadow duration-500 border-2 border-white"
    >
      <div className="relative aspect-[3/4] overflow-hidden">
        {/* Cinematic Smooth Zoom Image */}
        <motion.img
          src={scene.image}
          alt={scene.title}
          animate={{ scale: cardHovered ? 1.07 : 1 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="w-full h-full object-cover"
        />

        {/* Romantic Shimmer Sweep on Hover */}
        <span className="shimmer-line pointer-events-none absolute inset-y-0 w-24 bg-white/22 blur-md z-10" />

        {/* Soft bottom vignette so text is ALWAYS crystal-clear */}
        <motion.div
          animate={{ opacity: cardHovered ? 0.72 : 0.45 }}
          transition={{ duration: 0.4 }}
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#191416]/90 via-[#191416]/15 to-transparent"
        />

        {/* Top Location Pill */}
        <div className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full bg-white/88 backdrop-blur-md text-[11px] font-semibold text-[#5B162C] shadow-sm">
          {scene.location}
        </div>

        {/* Dot-Free Smart Hover Zones over Sweatshirt & Bag */}
        {scene.zones.map((zone) => {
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
              className="absolute z-10 rounded-[1.5rem] cursor-pointer focus:outline-none"
              aria-label={`${zone.tag} — ${prod.name}`}
            >
              <motion.div
                initial={false}
                animate={{
                  opacity: isFocused ? 1 : 0,
                  scale: isFocused ? 1 : 0.93,
                }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="w-full h-full rounded-[1.5rem] border-2 border-white/85 bg-white/12 backdrop-blur-[1px] shadow-[0_0_32px_rgba(255,255,255,0.38)] flex items-center justify-center"
              >
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/95 text-[#5B162C] text-xs font-bold shadow-lg">
                  <Eye className="w-3.5 h-3.5" />
                  <span>{zone.tag}</span>
                </span>
              </motion.div>
            </motion.button>
          );
        })}

        {/* Bottom Clean Glass Dock — 100% Readable on Every Photo */}
        <div className="absolute bottom-3.5 inset-x-3.5 z-20 space-y-2">
          {/* If dual-item photo (shirt + bag), clean pill tabs */}
          {scene.zones.length > 1 && (
            <div className="flex items-center gap-1.5">
              {scene.zones.map((z) => {
                const p = products.find((item) => item.id === z.productId);
                if (!p) return null;
                const active = activeZone?.id === z.id;
                return (
                  <button
                    key={z.id}
                    onMouseEnter={() => setHoveredZoneId(z.id)}
                    onClick={() => setSelectedProduct(p)}
                    className={`px-3 py-1 rounded-full text-[11px] font-bold backdrop-blur-md transition-all cursor-pointer ${
                      active
                        ? 'bg-[#5B162C] text-white shadow-md'
                        : 'bg-white/88 text-[#191416] hover:bg-white'
                    }`}
                  >
                    {z.tag} • {p.price}₾
                  </button>
                );
              })}
            </div>
          )}

          {/* Smooth Reveal Info Bar */}
          {activeProduct && (
            <motion.div
              animate={{
                y: cardHovered ? 0 : 4,
              }}
              transition={{ duration: 0.3 }}
              className="flex items-center justify-between gap-2.5 p-3.5 rounded-2xl bg-white/94 backdrop-blur-xl shadow-[0_14px_35px_rgba(0,0,0,0.22)] border border-white"
            >
              <div
                onClick={() => setSelectedProduct(activeProduct)}
                className="min-w-0 flex-1 cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <span className="font-bold text-xs sm:text-[13px] text-[#191416] truncate">
                    {activeProduct.name}
                  </span>
                </div>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-sm font-extrabold text-[#5B162C]">
                    {activeProduct.price} ₾
                  </span>
                  {activeProduct.oldPrice && (
                    <span className="text-[11px] text-[#9C9094] line-through">
                      {activeProduct.oldPrice} ₾
                    </span>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <motion.button
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.94 }}
                  onClick={() => setSelectedProduct(activeProduct)}
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-[#F3ECE4] hover:bg-[#E7DBD0] text-[#5B162C] text-xs font-bold transition-colors cursor-pointer"
                  title="დეტალურად"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>ნახვა</span>
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.94 }}
                  onClick={() =>
                    addToCart(activeProduct.id, activeProduct.sizes[0], 1)
                  }
                  className="p-2 rounded-xl bg-[#5B162C] hover:bg-[#3D0D1D] text-white transition-colors cursor-pointer"
                  title="კალათაში დამატება"
                >
                  <ShoppingBag className="w-4 h-4" />
                </motion.button>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export const InteractiveLookbook: React.FC = () => {
  const { lookbook } = useStore();

  return (
    <section id="lookbook" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="max-w-2xl mb-12"
        >
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#5B162C] mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>ინტერაქტიული ლუქბუქი</span>
          </div>
          <h2 className="font-serif-ka text-3xl sm:text-4xl lg:text-5xl font-bold text-[#191416] leading-tight">
            მიიტანე მაუსი სამოსზე და{' '}
            <span className="text-[#5B162C]">იგრძენი დეტალები</span>
          </h2>
          <p className="text-[#5C5155] mt-3 text-sm sm:text-base">
            ფოტოზე მაუსის მიტანისას ნაზად ინიშნება მაისური და ჩანთა — დააკლიკე
            სასურველს სრული აღწერის პანელის გასახსნელად.
          </p>
        </motion.div>

        {/* 3-Column Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {lookbook.map((scene, idx) => (
            <LookbookCard key={scene.id} scene={scene} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};
