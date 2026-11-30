import React, { useRef, useState } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion';
import { Sparkles, ArrowUpRight } from 'lucide-react';
import { LookbookZone, Product } from '../types/store';

interface InteractiveGarmentPhotoProps {
  image: string;
  alt: string;
  zones: LookbookZone[];
  products: Product[];
  onSelectProduct: (product: Product) => void;
  activeProductId?: string; // Used inside ProductModal to gently hint at the OTHER item
  className?: string;
  showBreathingHintForOther?: boolean;
}

export const InteractiveGarmentPhoto: React.FC<InteractiveGarmentPhotoProps> = ({
  image,
  alt,
  zones,
  products,
  onSelectProduct,
  activeProductId,
  className = '',
  showBreathingHintForOther = false,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hoveredZone, setHoveredZone] = useState<LookbookZone | null>(null);
  const [isHoveringPhoto, setIsHoveringPhoto] = useState(false);
  const [cursorPercent, setCursorPercent] = useState({ x: 50, y: 50 });

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 320, damping: 28, mass: 0.4 });
  const smoothY = useSpring(mouseY, { stiffness: 320, damping: 28, mass: 0.4 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (typeof window !== 'undefined' && !window.matchMedia('(hover: hover)').matches) {
      return;
    }
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Mathematically clamp tooltip inside the card so it NEVER clips on any edge
    const tooltipW = 224;
    const tooltipH = 132;
    const pad = 12;

    let tx = x + 16;
    if (tx + tooltipW > rect.width - pad) {
      tx = x - tooltipW - 16;
    }
    tx = Math.max(pad, Math.min(rect.width - tooltipW - pad, tx));

    let ty = y + 16;
    if (ty + tooltipH > rect.height - pad) {
      ty = y - tooltipH - 16;
    }
    ty = Math.max(pad, Math.min(rect.height - tooltipH - pad, ty));

    mouseX.set(tx);
    mouseY.set(ty);
    setCursorPercent({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
    });
  };

  const hoveredProduct = hoveredZone
    ? products.find((p) => p.id === hoveredZone.productId)
    : null;

  // Inside modal: determine if hovering the OTHER item so we show a tailored action hint
  const isHoveringOtherItem =
    Boolean(activeProductId) &&
    Boolean(hoveredProduct) &&
    hoveredProduct?.id !== activeProductId;

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHoveringPhoto(true)}
      onMouseLeave={() => {
        setIsHoveringPhoto(false);
        setHoveredZone(null);
      }}
      className={`relative overflow-hidden select-none ${className}`}
    >
      {/* Smooth Cinematic Photo */}
      <motion.img
        key={image}
        src={image}
        alt={alt}
        initial={{ opacity: 0.7, scale: 1.04 }}
        animate={{
          opacity: 1,
          scale: isHoveringPhoto ? 1.045 : 1,
        }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="w-full h-full object-cover"
      />

      {/* Organic Radial Spotlight following the cursor — ZERO boxes, ZERO borders! */}
      <motion.div
        animate={{ opacity: hoveredZone ? 1 : 0 }}
        transition={{ duration: 0.35 }}
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          background: `radial-gradient(230px circle at ${cursorPercent.x}% ${cursorPercent.y}%, rgba(255, 250, 245, 0.28), rgba(91, 22, 44, 0.08) 48%, rgba(25, 20, 22, 0.24) 100%)`,
        }}
      />

      {/* Completely Invisible ("წარმოსახვითი") Interactive Zones over T-Shirt & Bag */}
      {zones.map((zone) => {
        const prod = products.find((p) => p.id === zone.productId);
        if (!prod) return null;
        const isOtherUnselected =
          showBreathingHintForOther &&
          activeProductId &&
          prod.id !== activeProductId;

        return (
          <button
            key={zone.id}
            type="button"
            onMouseEnter={() => setHoveredZone(zone)}
            onMouseLeave={() =>
              setHoveredZone((curr) => (curr?.id === zone.id ? null : curr))
            }
            onClick={(e) => {
              e.stopPropagation();
              onSelectProduct(prod);
            }}
            style={{
              left: `${zone.left}%`,
              top: `${zone.top}%`,
              width: `${zone.width}%`,
              height: `${zone.height}%`,
            }}
            className="absolute z-20 cursor-pointer bg-transparent border-0 focus:outline-none"
            aria-label={`${zone.tag} — ${prod.name}`}
          >
            {/* Inside Modal: Soft, organic breathing light aura over the OTHER item (no box, no ugly dot!) */}
            {isOtherUnselected && hoveredZone?.id !== zone.id && (
              <motion.span
                animate={{
                  opacity: [0.22, 0.62, 0.22],
                  scale: [0.92, 1.06, 0.92],
                }}
                transition={{
                  duration: 2.8,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="pointer-events-none absolute inset-0 rounded-full"
                style={{
                  background:
                    'radial-gradient(circle, rgba(255,255,255,0.52) 0%, rgba(248,200,212,0.22) 45%, transparent 72%)',
                }}
              />
            )}
          </button>
        );
      })}

      {/* Original Cursor-Following Silk Floating Info Pill (desktop hover only so mobile taps open modal cleanly!) */}
      <AnimatePresence>
        {hoveredZone && hoveredProduct && (
          <motion.div
            key={hoveredZone.id}
            style={{ x: smoothX, y: smoothY }}
            initial={{ opacity: 0, scale: 0.82 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.84 }}
            transition={{ type: 'spring', stiffness: 420, damping: 28 }}
            className="hidden md:block pointer-events-none absolute top-0 left-0 z-30"
          >
            <div className="w-56 rounded-2xl bg-white/95 backdrop-blur-xl px-4 py-3 shadow-[0_20px_50px_rgba(25,20,22,0.28)] border border-white/90">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#5B162C]">
                  <Sparkles className="w-3 h-3" />
                  {hoveredZone.tag}
                </span>
                <span className="text-sm font-extrabold text-[#5B162C]">
                  {hoveredProduct.price} ₾
                </span>
              </div>

              <div className="text-xs font-bold text-[#191416] mt-1 leading-snug line-clamp-1">
                {hoveredProduct.name}
              </div>

              <p className="text-[11px] text-[#5C5155] mt-1 leading-snug line-clamp-2">
                {hoveredProduct.subtitle}
              </p>

              <div className="mt-2 pt-1.5 border-t border-[#5B162C]/10 flex items-center justify-between text-[10.5px] font-semibold text-[#5B162C]">
                <span>
                  {isHoveringOtherItem
                    ? `დააკლიკე ${
                        hoveredProduct.category === 'bags'
                          ? 'ჩანთაზე გადასასვლელად'
                          : 'მაისურზე გადასასვლელად'
                      }`
                    : 'დააკლიკე დეტალებისთვის'}
                </span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
