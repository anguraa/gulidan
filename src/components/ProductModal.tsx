import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ShoppingBag,
  Heart,
  Check,
  Minus,
  Plus,
  ShieldCheck,
  Truck,
  ArrowLeftRight,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const ProductModal: React.FC = () => {
  const {
    products,
    selectedProduct,
    setSelectedProduct,
    addToCart,
    wishlist,
    toggleWishlist,
  } = useStore();

  const [size, setSize] = useState('M');
  const [qty, setQty] = useState(1);
  const [activePhoto, setActivePhoto] = useState(0);

  useEffect(() => {
    if (selectedProduct) {
      setSize(selectedProduct.sizes[0] || 'M');
      setQty(1);
      setActivePhoto(0);
    }
  }, [selectedProduct]);

  if (!selectedProduct) return null;

  const photos = selectedProduct.hoverImage
    ? [selectedProduct.image, selectedProduct.hoverImage]
    : [selectedProduct.image];
  const isLiked = wishlist.includes(selectedProduct.id);

  // Matching paired product (e.g., T-Shirt <-> Tote Bag from the same photo!)
  const pairedProduct = selectedProduct.pairedProductId
    ? products.find((p) => p.id === selectedProduct.pairedProductId)
    : undefined;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={() => setSelectedProduct(null)}
        className="fixed inset-0 z-50 bg-[#191416]/55 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
      >
        <motion.div
          key={selectedProduct.id}
          initial={{ opacity: 0, scale: 0.93, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 16 }}
          transition={{ type: 'spring', stiffness: 380, damping: 28 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-4xl rounded-[2.2rem] bg-[#FAF7F4] overflow-hidden shadow-[0_32px_90px_rgba(0,0,0,0.3)] border border-white/80 my-auto"
        >
          <button
            onClick={() => setSelectedProduct(null)}
            className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-white/90 hover:bg-white text-[#191416] shadow-md transition-transform hover:rotate-90 cursor-pointer"
            aria-label="დახურვა"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-12">
            {/* Image Column */}
            <div className="md:col-span-6 relative bg-[#EFE6DC] aspect-[4/5] md:aspect-auto">
              <motion.img
                key={photos[activePhoto]}
                initial={{ opacity: 0.6, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.45 }}
                src={photos[activePhoto]}
                alt={selectedProduct.name}
                className="w-full h-full object-cover"
              />

              {photos.length > 1 && (
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 bg-white/88 backdrop-blur-md p-1.5 rounded-full shadow-md">
                  {photos.map((src, i) => (
                    <button
                      key={src}
                      onClick={() => setActivePhoto(i)}
                      className={`px-3.5 py-1 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                        i === activePhoto
                          ? 'bg-[#5B162C] text-white'
                          : 'text-[#5B162C] hover:bg-[#5B162C]/10'
                      }`}
                    >
                      {i === 0 ? 'ზურგი' : 'წინა ხედი'}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Info Column */}
            <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between max-h-[85vh] overflow-y-auto">
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-[#5B162C]/10 text-[#5B162C] text-xs font-bold">
                    {selectedProduct.category === 'tshirts' ? 'მაისური' : 'ჩანთა'}
                  </span>
                  {selectedProduct.badge && (
                    <span className="px-3 py-1 rounded-full bg-[#5B162C] text-white text-xs font-semibold">
                      {selectedProduct.badge}
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="font-serif-ka text-2xl sm:text-3xl font-bold text-[#191416]">
                    {selectedProduct.name}
                  </h3>
                  <p className="text-sm text-[#6E6266] mt-1">
                    {selectedProduct.subtitle}
                  </p>
                </div>

                {/* Pricing */}
                <div className="flex items-baseline gap-3">
                  <span className="text-3xl font-extrabold text-[#5B162C]">
                    {selectedProduct.price} ₾
                  </span>
                  {selectedProduct.oldPrice && (
                    <span className="text-base text-[#9C9094] line-through">
                      {selectedProduct.oldPrice} ₾
                    </span>
                  )}
                </div>

                <p className="text-sm text-[#4C4145] leading-relaxed">
                  {selectedProduct.description}
                </p>

                <div className="text-xs text-[#6E6266] italic border-l-2 border-[#5B162C]/40 pl-3">
                  {selectedProduct.story}
                </div>

                <div className="text-xs text-[#4C4145]">
                  <strong>მასალა:</strong> {selectedProduct.material}
                </div>

                {/* Seamless Switch to Paired T-Shirt / Bag right inside the panel! */}
                {pairedProduct && (
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setSelectedProduct(pairedProduct)}
                    className="w-full flex items-center justify-between gap-3 p-3 rounded-2xl bg-white border border-[#5B162C]/18 hover:border-[#5B162C] shadow-sm transition-all cursor-pointer text-left group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={pairedProduct.image}
                        alt={pairedProduct.name}
                        className="w-11 h-12 rounded-xl object-cover shrink-0 bg-[#F3ECE4]"
                      />
                      <div className="min-w-0">
                        <div className="text-[10.5px] font-bold uppercase tracking-wider text-[#5B162C]">
                          ამავე ფოტოზე • გადასვლა{' '}
                          {pairedProduct.category === 'bags'
                            ? 'ჩანთაზე'
                            : 'მაისურზე'}
                        </div>
                        <div className="text-xs font-semibold text-[#191416] truncate">
                          {pairedProduct.name} — {pairedProduct.price} ₾
                        </div>
                      </div>
                    </div>
                    <span className="p-2 rounded-full bg-[#5B162C]/10 text-[#5B162C] group-hover:bg-[#5B162C] group-hover:text-white transition-colors shrink-0">
                      <ArrowLeftRight className="w-4 h-4" />
                    </span>
                  </motion.button>
                )}

                {/* Size Picker */}
                <div>
                  <div className="text-xs font-semibold text-[#191416] mb-2">
                    აირჩიე ზომა
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {selectedProduct.sizes.map((s) => (
                      <button
                        key={s}
                        onClick={() => setSize(s)}
                        className={`min-w-11 px-3.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                          size === s
                            ? 'bg-[#5B162C] text-white border-[#5B162C] shadow-md'
                            : 'bg-white text-[#191416] border-[#5B162C]/15 hover:border-[#5B162C]'
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Quantity */}
                <div className="flex items-center justify-between pt-1">
                  <span className="text-xs font-semibold text-[#191416]">
                    რაოდენობა
                  </span>
                  <div className="inline-flex items-center gap-3 bg-white rounded-full border border-[#5B162C]/15 px-2 py-1">
                    <button
                      onClick={() => setQty((q) => Math.max(1, q - 1))}
                      className="p-1.5 rounded-full hover:bg-[#F3ECE4] text-[#5B162C] cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-8 text-center text-sm font-bold">{qty}</span>
                    <button
                      onClick={() => setQty((q) => q + 1)}
                      className="p-1.5 rounded-full hover:bg-[#F3ECE4] text-[#5B162C] cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-6 pt-4 border-t border-[#5B162C]/10 space-y-3">
                <div className="flex items-center gap-3">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => {
                      addToCart(selectedProduct.id, size, qty);
                      setSelectedProduct(null);
                    }}
                    className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-[#5B162C] hover:bg-[#3D0D1D] text-white text-sm font-semibold shadow-lg transition-colors cursor-pointer"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>
                      კალათაში დამატება • {selectedProduct.price * qty} ₾
                    </span>
                  </motion.button>

                  <button
                    onClick={() => toggleWishlist(selectedProduct.id)}
                    className={`p-3.5 rounded-full border transition-colors cursor-pointer ${
                      isLiked
                        ? 'bg-[#5B162C] text-white border-[#5B162C]'
                        : 'bg-white text-[#5B162C] border-[#5B162C]/20 hover:border-[#5B162C]'
                    }`}
                  >
                    <Heart className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} />
                  </button>
                </div>

                <div className="flex items-center justify-between text-[11px] text-[#6E6266] px-1">
                  <span className="inline-flex items-center gap-1">
                    <Truck className="w-3.5 h-3.5 text-[#5B162C]" />
                    უფასო მიწოდება 150₾+
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Check className="w-3.5 h-3.5 text-[#5B162C]" />
                    მარაგშია ({selectedProduct.stock})
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#5B162C]" />
                    ქართული ხარისხი
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
