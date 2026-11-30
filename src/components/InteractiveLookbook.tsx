import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Eye, Sparkles, Tag } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { LookbookScene } from '../types/store';

const LookbookCard: React.FC<{
  scene: LookbookScene;
  index: number;
  showAllTags: boolean;
}> = ({ scene, index, showAllTags }) => {
  const { products, addToCart, setSelectedProduct } = useStore();
  const [activeHotspot, setActiveHotspot] = useState<string | null>(null);
  const [cardHovered, setCardHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay: (index % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setCardHovered(true)}
      onMouseLeave={() => {
        setCardHovered(false);
        setActiveHotspot(null);
      }}
      className="group relative rounded-[2rem] overflow-hidden bg-[#EFE6DC] shadow-[0_14px_45px_rgba(25,20,22,0.08)] hover:shadow-[0_28px_70px_rgba(91,22,44,0.18)] transition-shadow duration-500 border border-white/80"
    >
      <div className="relative aspect-[3/4] overflow-hidden">
        <motion.img
          src={scene.image}
          alt={scene.title}
          animate={{ scale: cardHovered ? 1.045 : 1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="w-full h-full object-cover"
        />

        {/* Elegant dark vignette on hover */}
        <motion.div
          animate={{ opacity: cardHovered || activeHotspot ? 0.45 : 0.2 }}
          transition={{ duration: 0.4 }}
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#191416] via-transparent to-black/20"
        />

        {/* Top badge showing item count */}
        <div className="absolute top-4 left-4 z-10 flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/85 backdrop-blur-md text-[11px] font-semibold text-[#5B162C] shadow-sm">
          <Tag className="w-3 h-3" />
          <span>
            {scene.hotspots.length > 1
              ? `${scene.hotspots.length} პროდუქტი ფოტოზე`
              : scene.hotspots[0]?.tag}
          </span>
        </div>

        {/* Interactive Hotspots on T-shirt & Bag */}
        {scene.hotspots.map((hs) => {
          const prod = products.find((p) => p.id === hs.productId);
          if (!prod) return null;

          const isTooltipOpen =
            activeHotspot === hs.id ||
            (showAllTags && activeHotspot === null) ||
            (cardHovered && scene.hotspots.length === 1 && activeHotspot === null);

          const openLeft = hs.x > 50;
          const openBelow = hs.y < 42;

          return (
            <div
              key={hs.id}
              style={{ left: `${hs.x}%`, top: `${hs.y}%` }}
              className="absolute -translate-x-1/2 -translate-y-1/2 z-20"
              onMouseEnter={() => setActiveHotspot(hs.id)}
              onMouseLeave={() => setActiveHotspot(null)}
            >
              {/* Beacon dot */}
              <motion.button
                whileHover={{ scale: 1.22 }}
                whileTap={{ scale: 0.92 }}
                onClick={() =>
                  setActiveHotspot(activeHotspot === hs.id ? null : hs.id)
                }
                className="relative w-9 h-9 rounded-full bg-white/95 border-2 border-[#5B162C] flex items-center justify-center shadow-[0_8px_24px_rgba(0,0,0,0.3)] cursor-pointer"
                aria-label={`${prod.name} - ${prod.price}₾`}
              >
                <span className="hotspot-ring absolute inset-0 rounded-full border-2 border-white" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#5B162C]" />
              </motion.button>

              {/* Compact Price Pill when closed */}
              {!isTooltipOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="pointer-events-none absolute top-10 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-full bg-[#191416]/78 backdrop-blur-md text-white text-[11px] font-semibold whitespace-nowrap shadow-md"
                >
                  {hs.tag} • {prod.price}₾
                </motion.div>
              )}

              {/* Rich Glassmorphic Hover Card */}
              <AnimatePresence>
                {isTooltipOpen && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.85, y: openBelow ? -10 : 12 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.88, y: openBelow ? -8 : 8 }}
                    transition={{ type: 'spring', stiffness: 430, damping: 28 }}
                    className={`absolute ${
                      openBelow ? 'top-12' : 'bottom-12'
                    } ${
                      openLeft ? '-right-6 sm:right-0' : '-left-6 sm:left-0'
                    } w-60 sm:w-68 rounded-2xl bg-white/94 backdrop-blur-xl p-3.5 shadow-[0_24px_55px_rgba(25,20,22,0.28)] border border-white text-left z-30`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="inline-block px-2 py-0.5 rounded-full bg-[#5B162C]/10 text-[#5B162C] text-[10px] font-bold">
                          {hs.tag}
                        </span>
                        <h4 className="font-semibold text-[13px] text-[#191416] mt-1 leading-snug">
                          {prod.name}
                        </h4>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="text-base font-extrabold text-[#5B162C]">
                          {prod.price}₾
                        </span>
                        {prod.oldPrice && (
                          <div className="text-[10px] text-[#8E8286] line-through">
                            {prod.oldPrice}₾
                          </div>
                        )}
                      </div>
                    </div>

                    <p className="text-[11.5px] text-[#5C5155] mt-1.5 leading-relaxed line-clamp-2">
                      {prod.description}
                    </p>

                    <div className="text-[10px] text-[#7A1E3B] font-medium mt-1.5">
                      B2B ({prod.b2bMinQty}+ ც.): {prod.b2bPrice}₾
                    </div>

                    <div className="flex items-center gap-1.5 mt-3">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          addToCart(prod.id, prod.sizes[0], 1);
                        }}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-xl bg-[#5B162C] hover:bg-[#3D0D1D] text-white text-[11.5px] font-semibold transition-colors cursor-pointer"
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
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}

        {/* Bottom Scene Caption */}
        <div className="absolute bottom-0 inset-x-0 p-5 text-white z-10 pointer-events-none">
          <div className="text-[11px] uppercase tracking-widest opacity-80">
            {scene.location}
          </div>
          <h3 className="font-serif-ka text-lg font-semibold mt-0.5">
            {scene.title}
          </h3>
        </div>
      </div>
    </motion.div>
  );
};

export const InteractiveLookbook: React.FC = () => {
  const { lookbook } = useStore();
  const [showAllTags, setShowAllTags] = useState(false);

  return (
    <section id="lookbook" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
            className="max-w-2xl"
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
              თითოეულ ფოტოზე მონიშნულია მაისური და ჩანთა. მიიტანე მაუსი ნებისმიერ
              წერტილზე ფასის, აღწერისა და მყისიერი შეკვეთისთვის.
            </p>
          </motion.div>

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => setShowAllTags((v) => !v)}
            className={`self-start md:self-auto px-5 py-2.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
              showAllTags
                ? 'bg-[#5B162C] text-white border-[#5B162C] shadow-md'
                : 'bg-white text-[#5B162C] border-[#5B162C]/25 hover:border-[#5B162C]'
            }`}
          >
            {showAllTags ? 'ფასების დამალვა' : 'ყველა ფასის ერთად ჩვენება'}
          </motion.button>
        </div>

        {/* 3-Column Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {lookbook.map((scene, idx) => (
            <LookbookCard
              key={scene.id}
              scene={scene}
              index={idx}
              showAllTags={showAllTags}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
