import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  Truck,
  Tag,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    products,
    settings,
    isCartOpen,
    setIsCartOpen,
    setIsCheckoutOpen,
    updateCartQty,
    removeFromCart,
    getEffectivePrice,
  } = useStore();

  const [promoInput, setPromoInput] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);

  const detailedItems = cart
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      if (!product) return null;
      const unitPrice = getEffectivePrice(product, item.quantity);
      return { ...item, product, unitPrice, lineTotal: unitPrice * item.quantity };
    })
    .filter(Boolean) as Array<{
    productId: string;
    size: string;
    quantity: number;
    product: (typeof products)[number];
    unitPrice: number;
    lineTotal: number;
  }>;

  const subtotal = detailedItems.reduce((sum, i) => sum + i.lineTotal, 0);
  const discount = promoApplied
    ? Math.round((subtotal * settings.promoDiscountPercent) / 100)
    : 0;
  const remainingForFreeShipping = Math.max(
    0,
    settings.freeShippingThreshold - (subtotal - discount)
  );
  const shipping =
    detailedItems.length === 0 || remainingForFreeShipping === 0
      ? 0
      : settings.shippingFee;
  const total = subtotal - discount + shipping;
  const shippingProgress = Math.min(
    100,
    ((subtotal - discount) / settings.freeShippingThreshold) * 100
  );

  const applyPromo = () => {
    if (promoInput.trim().toUpperCase() === settings.promoCode.toUpperCase()) {
      setPromoApplied(true);
    }
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 z-50 bg-[#191416]/45 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 34 }}
            className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-md bg-[#FAF7F4] shadow-[-20px_0_60px_rgba(25,20,22,0.2)] flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-[#5B162C]/10 bg-white/80 backdrop-blur-md">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-[#5B162C]" />
                <h3 className="font-serif-ka text-xl font-bold text-[#191416]">
                  შენი კალათა
                </h3>
                <span className="px-2 py-0.5 rounded-full bg-[#5B162C]/10 text-[#5B162C] text-xs font-bold">
                  {cart.reduce((s, i) => s + i.quantity, 0)}
                </span>
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                className="p-2 rounded-full hover:bg-[#5B162C]/10 text-[#5B162C] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Free Shipping Progress */}
            {detailedItems.length > 0 && (
              <div className="px-6 py-3 bg-[#5B162C]/5 border-b border-[#5B162C]/10">
                <div className="flex items-center justify-between text-xs text-[#4C2431] mb-1.5">
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    <Truck className="w-3.5 h-3.5 text-[#5B162C]" />
                    {remainingForFreeShipping === 0
                      ? 'უფასო მიწოდება გააქტიურდა! 🎉'
                      : `უფასო მიწოდებამდე დარჩა ${remainingForFreeShipping} ₾`}
                  </span>
                  <span className="font-bold text-[#5B162C]">
                    {Math.round(shippingProgress)}%
                  </span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-[#5B162C]/15 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${shippingProgress}%` }}
                    transition={{ duration: 0.5 }}
                    className="h-full rounded-full bg-[#5B162C]"
                  />
                </div>
              </div>
            )}

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
              {detailedItems.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-[#5B162C]/10 flex items-center justify-center text-[#5B162C] mb-4">
                    <ShoppingBag className="w-7 h-7" />
                  </div>
                  <div className="font-serif-ka text-lg font-bold text-[#191416]">
                    კალათა ცარიელია
                  </div>
                  <p className="text-xs text-[#6E6266] mt-1 max-w-xs">
                    აღმოაჩინე „გულიდან“-ის მაისურები და ჩანთები და დაამატე
                    სასურველი მოდელები.
                  </p>
                  <button
                    onClick={() => setIsCartOpen(false)}
                    className="mt-5 px-6 py-2.5 rounded-full bg-[#5B162C] text-white text-xs font-semibold cursor-pointer"
                  >
                    კოლექციის ნახვა
                  </button>
                </div>
              ) : (
                <AnimatePresence>
                  {detailedItems.map((item) => (
                    <motion.div
                      key={`${item.productId}-${item.size}`}
                      layout
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: 40 }}
                      className="flex gap-3.5 p-3 rounded-2xl bg-white border border-[#5B162C]/8 shadow-sm"
                    >
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-20 h-24 rounded-xl object-cover shrink-0 bg-[#F3ECE4]"
                      />
                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <h4 className="font-semibold text-sm text-[#191416] leading-snug line-clamp-1">
                              {item.product.name}
                            </h4>
                            <button
                              onClick={() =>
                                removeFromCart(item.productId, item.size)
                              }
                              className="text-[#9C9094] hover:text-red-600 transition-colors cursor-pointer"
                              title="წაშლა"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                          <div className="flex items-center gap-2 mt-1 text-xs text-[#6E6266]">
                            <span>ზომა: {item.size}</span>
                            {item.quantity >= item.product.b2bMinQty && (
                              <span className="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-700 text-[10px] font-bold">
                                B2B ფასი
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center justify-between mt-3">
                          <div className="inline-flex items-center gap-2 bg-[#FAF7F4] rounded-full border border-[#5B162C]/12 px-1.5 py-0.5">
                            <button
                              onClick={() =>
                                updateCartQty(item.productId, item.size, -1)
                              }
                              className="p-1 text-[#5B162C] hover:bg-white rounded-full cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="text-xs font-bold min-w-5 text-center">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() =>
                                updateCartQty(item.productId, item.size, 1)
                              }
                              className="p-1 text-[#5B162C] hover:bg-white rounded-full cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <div className="text-sm font-extrabold text-[#5B162C]">
                            {item.lineTotal} ₾
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
            </div>

            {/* Footer Totals & Checkout */}
            {detailedItems.length > 0 && (
              <div className="p-6 bg-white border-t border-[#5B162C]/10 space-y-4">
                {/* Promo Code */}
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="w-3.5 h-3.5 text-[#8E8286] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      placeholder={`პრომო კოდი (მაგ: ${settings.promoCode})`}
                      className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#FAF7F4] border border-[#5B162C]/12 text-xs focus:outline-none focus:border-[#5B162C]"
                    />
                  </div>
                  <button
                    onClick={applyPromo}
                    className="px-4 py-2 rounded-xl bg-[#F3ECE4] hover:bg-[#E7DBD0] text-[#5B162C] text-xs font-bold transition-colors cursor-pointer"
                  >
                    {promoApplied ? 'გააქტიურდა' : 'გამოყენება'}
                  </button>
                </div>

                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-[#5C5155]">
                    <span>ჯამი</span>
                    <span>{subtotal} ₾</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-emerald-700 font-medium">
                      <span>პრომო ფასდაკლება (-{settings.promoDiscountPercent}%)</span>
                      <span>-{discount} ₾</span>
                    </div>
                  )}
                  <div className="flex justify-between text-[#5C5155]">
                    <span>მიწოდება</span>
                    <span>{shipping === 0 ? 'უფასო' : `${shipping} ₾`}</span>
                  </div>
                  <div className="flex justify-between text-base font-extrabold text-[#191416] pt-2 border-t border-[#5B162C]/10">
                    <span>სულ გადასახდელი</span>
                    <span className="text-[#5B162C]">{total} ₾</span>
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => {
                    setIsCartOpen(false);
                    setIsCheckoutOpen(true);
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-[#5B162C] hover:bg-[#3D0D1D] text-white text-sm font-bold shadow-[0_12px_30px_rgba(91,22,44,0.28)] transition-colors cursor-pointer"
                >
                  <span>შეკვეთის გაფორმება</span>
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};
