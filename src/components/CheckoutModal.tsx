import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  CreditCard,
  Truck,
  FileText,
  Building2,
  User,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { Order } from '../types/store';

export const CheckoutModal: React.FC = () => {
  const {
    isCheckoutOpen,
    setIsCheckoutOpen,
    cart,
    products,
    settings,
    placeOrder,
    getEffectivePrice,
  } = useStore();

  const [isB2B, setIsB2B] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('თბილისი');
  const [address, setAddress] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [taxId, setTaxId] = useState('');
  const [notes, setNotes] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'cod' | 'invoice'>(
    'card'
  );
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvc, setCardCvc] = useState('');
  const [completedOrder, setCompletedOrder] = useState<Order | null>(null);
  const [error, setError] = useState('');

  if (!isCheckoutOpen) return null;

  const detailedItems = cart
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      if (!product) return null;
      const unitPrice = getEffectivePrice(product, item.quantity, isB2B);
      return {
        productId: product.id,
        name: product.name,
        size: item.size,
        quantity: item.quantity,
        unitPrice,
        image: product.image,
      };
    })
    .filter(Boolean) as Order['items'];

  const subtotal = detailedItems.reduce(
    (sum, i) => sum + i.unitPrice * i.quantity,
    0
  );
  const shipping =
    subtotal >= settings.freeShippingThreshold || subtotal === 0
      ? 0
      : settings.shippingFee;
  const total = subtotal + shipping;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim() || !address.trim()) {
      setError('გთხოვთ შეავსოთ სახელი, ტელეფონი და მისამართი.');
      return;
    }
    if (isB2B && (!companyName.trim() || !taxId.trim())) {
      setError('B2B შეკვეთისთვის მიუთითეთ კომპანიის სახელი და ს/კ.');
      return;
    }
    if (detailedItems.length === 0) {
      setError('კალათა ცარიელია.');
      return;
    }

    setError('');
    const created = placeOrder({
      customerName: customerName.trim(),
      phone: phone.trim(),
      email: email.trim() || 'client@gulidan.ge',
      city,
      address: address.trim(),
      isB2B,
      companyName: isB2B ? companyName.trim() : undefined,
      taxId: isB2B ? taxId.trim() : undefined,
      paymentMethod,
      items: detailedItems,
      subtotal,
      discount: 0,
      shipping,
      total,
      notes: notes.trim() || undefined,
    });
    setCompletedOrder(created);
  };

  const handleClose = () => {
    setCompletedOrder(null);
    setError('');
    setIsCheckoutOpen(false);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={handleClose}
        className="fixed inset-0 z-50 bg-[#191416]/55 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.93, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 16 }}
          transition={{ type: 'spring', stiffness: 360, damping: 28 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-4xl rounded-[2rem] bg-[#FAF7F4] shadow-[0_32px_90px_rgba(0,0,0,0.3)] border border-white/80 overflow-hidden my-auto max-h-[92vh] flex flex-col"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 sm:px-8 py-5 bg-white border-b border-[#5B162C]/10">
            <div className="flex items-center gap-3">
              <img
                src="./photos/logo.jpg"
                alt="გულიდან"
                className="w-8 h-8 object-contain logo-multiply"
              />
              <div>
                <h3 className="font-serif-ka text-xl font-bold text-[#191416]">
                  შეკვეთის გაფორმება
                </h3>
                <p className="text-xs text-[#6E6266]">
                  უსაფრთხო გადახდა • სწრაფი მიწოდება
                </p>
              </div>
            </div>
            <button
              onClick={handleClose}
              className="p-2 rounded-full hover:bg-[#5B162C]/10 text-[#5B162C] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body */}
          <div className="overflow-y-auto p-6 sm:p-8">
            {completedOrder ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-8 max-w-md mx-auto space-y-4"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 18 }}
                  className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto"
                >
                  <CheckCircle2 className="w-11 h-11" />
                </motion.div>

                <h4 className="font-serif-ka text-2xl sm:text-3xl font-bold text-[#191416]">
                  მადლობა, გულიდან! ♥
                </h4>
                <p className="text-sm text-[#5C5155]">
                  შენი შეკვეთა წარმატებით მიღებულია და უკვე ასახულია ადმინ
                  პანელში.
                </p>

                <div className="p-4 rounded-2xl bg-white border border-[#5B162C]/12 text-left space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-[#6E6266]">შეკვეთის ნომერი:</span>
                    <span className="font-bold text-[#5B162C]">
                      #{completedOrder.id}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#6E6266]">მიმღები:</span>
                    <span className="font-semibold">
                      {completedOrder.customerName}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#6E6266]">ჯამური თანხა:</span>
                    <span className="font-extrabold text-[#5B162C]">
                      {completedOrder.total} ₾
                    </span>
                  </div>
                </div>

                <button
                  onClick={handleClose}
                  className="mt-4 px-8 py-3.5 rounded-full bg-[#5B162C] hover:bg-[#3D0D1D] text-white text-sm font-semibold cursor-pointer"
                >
                  მაღაზიაში დაბრუნება
                </button>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8"
              >
                {/* Left Form */}
                <div className="lg:col-span-7 space-y-6">
                  {/* B2C / B2B Mode Switch */}
                  <div className="grid grid-cols-2 gap-2.5 p-1.5 rounded-2xl bg-white border border-[#5B162C]/12">
                    <button
                      type="button"
                      onClick={() => {
                        setIsB2B(false);
                        if (paymentMethod === 'invoice') setPaymentMethod('card');
                      }}
                      className={`flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        !isB2B
                          ? 'bg-[#5B162C] text-white shadow-sm'
                          : 'text-[#5C5155] hover:text-[#5B162C]'
                      }`}
                    >
                      <User className="w-4 h-4" />
                      <span>ფიზიკური პირი</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setIsB2B(true);
                        setPaymentMethod('invoice');
                      }}
                      className={`flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        isB2B
                          ? 'bg-[#5B162C] text-white shadow-sm'
                          : 'text-[#5C5155] hover:text-[#5B162C]'
                      }`}
                    >
                      <Building2 className="w-4 h-4" />
                      <span>კომპანია (B2B)</span>
                    </button>
                  </div>

                  {isB2B && (
                    <motion.div
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 p-4 rounded-2xl bg-[#5B162C]/6 border border-[#5B162C]/15"
                    >
                      <div>
                        <label className="block text-xs font-semibold text-[#5B162C] mb-1">
                          კომპანიის დასახელება *
                        </label>
                        <input
                          type="text"
                          value={companyName}
                          onChange={(e) => setCompanyName(e.target.value)}
                          placeholder="შპს ..."
                          className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#5B162C]/15 text-sm focus:outline-none focus:border-[#5B162C]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#5B162C] mb-1">
                          საიდენტიფიკაციო კოდი *
                        </label>
                        <input
                          type="text"
                          value={taxId}
                          onChange={(e) => setTaxId(e.target.value)}
                          placeholder="405XXXXXX"
                          className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#5B162C]/15 text-sm focus:outline-none focus:border-[#5B162C]"
                        />
                      </div>
                    </motion.div>
                  )}

                  {/* Contact & Delivery */}
                  <div className="space-y-3.5">
                    <h4 className="font-semibold text-sm text-[#191416]">
                      1. საკონტაქტო და მიწოდების მონაცემები
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <input
                        type="text"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="სახელი და გვარი *"
                        className="w-full px-4 py-3 rounded-xl bg-white border border-[#5B162C]/12 text-sm focus:outline-none focus:border-[#5B162C]"
                      />
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="ტელეფონი (+995 5XX...) *"
                        className="w-full px-4 py-3 rounded-xl bg-white border border-[#5B162C]/12 text-sm focus:outline-none focus:border-[#5B162C]"
                      />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="ელ. ფოსტა"
                        className="w-full px-4 py-3 rounded-xl bg-white border border-[#5B162C]/12 text-sm focus:outline-none focus:border-[#5B162C]"
                      />
                      <select
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-white border border-[#5B162C]/12 text-sm focus:outline-none focus:border-[#5B162C]"
                      >
                        <option value="თბილისი">თბილისი</option>
                        <option value="ბათუმი">ბათუმი</option>
                        <option value="ქუთაისი">ქუთაისი</option>
                        <option value="რუსთავი">რუსთავი</option>
                        <option value="სხვა რეგიონი">სხვა რეგიონი</option>
                      </select>
                    </div>
                    <input
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="ზუსტი მისამართი (ქუჩა, კორპუსი, ბინა) *"
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#5B162C]/12 text-sm focus:outline-none focus:border-[#5B162C]"
                    />
                    <input
                      type="text"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="კომენტარი კურიერისთვის (არასავალდებულო)"
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#5B162C]/12 text-sm focus:outline-none focus:border-[#5B162C]"
                    />
                  </div>

                  {/* Payment Method */}
                  <div className="space-y-3">
                    <h4 className="font-semibold text-sm text-[#191416]">
                      2. გადახდის მეთოდი
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      {[
                        { id: 'card', label: 'ბარათით გადახდა', icon: CreditCard },
                        { id: 'cod', label: 'კურიერთან', icon: Truck },
                        { id: 'invoice', label: 'B2B ინვოისი', icon: FileText },
                      ].map((m) => (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() =>
                            setPaymentMethod(m.id as 'card' | 'cod' | 'invoice')
                          }
                          className={`flex items-center gap-2 p-3 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                            paymentMethod === m.id
                              ? 'bg-[#5B162C] text-white border-[#5B162C] shadow-sm'
                              : 'bg-white text-[#4C4145] border-[#5B162C]/15 hover:border-[#5B162C]'
                          }`}
                        >
                          <m.icon className="w-4 h-4 shrink-0" />
                          <span>{m.label}</span>
                        </button>
                      ))}
                    </div>

                    {paymentMethod === 'card' && (
                      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 p-4 rounded-2xl bg-white border border-[#5B162C]/12">
                        <input
                          type="text"
                          value={cardNumber}
                          onChange={(e) => setCardNumber(e.target.value)}
                          placeholder="ბარათის ნომერი (4XXX XXXX XXXX XXXX)"
                          className="sm:col-span-12 px-3.5 py-2.5 rounded-xl bg-[#FAF7F4] border border-[#5B162C]/12 text-sm focus:outline-none focus:border-[#5B162C]"
                        />
                        <input
                          type="text"
                          value={cardExpiry}
                          onChange={(e) => setCardExpiry(e.target.value)}
                          placeholder="MM/YY"
                          className="sm:col-span-6 px-3.5 py-2.5 rounded-xl bg-[#FAF7F4] border border-[#5B162C]/12 text-sm focus:outline-none focus:border-[#5B162C]"
                        />
                        <input
                          type="text"
                          value={cardCvc}
                          onChange={(e) => setCardCvc(e.target.value)}
                          placeholder="CVC"
                          className="sm:col-span-6 px-3.5 py-2.5 rounded-xl bg-[#FAF7F4] border border-[#5B162C]/12 text-sm focus:outline-none focus:border-[#5B162C]"
                        />
                      </div>
                    )}
                  </div>

                  {error && (
                    <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-medium">
                      {error}
                    </div>
                  )}
                </div>

                {/* Right Order Summary */}
                <div className="lg:col-span-5">
                  <div className="p-5 rounded-3xl bg-white border border-[#5B162C]/10 shadow-sm space-y-4 sticky top-4">
                    <div className="flex items-center justify-between">
                      <h4 className="font-serif-ka text-lg font-bold text-[#191416]">
                        შეკვეთის შეჯამება
                      </h4>
                      {isB2B && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                          <Sparkles className="w-3 h-3" />
                          B2B ფასები
                        </span>
                      )}
                    </div>

                    <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
                      {detailedItems.map((item) => (
                        <div
                          key={`${item.productId}-${item.size}`}
                          className="flex items-center gap-3"
                        >
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-12 h-14 rounded-lg object-cover bg-[#F3ECE4]"
                          />
                          <div className="flex-1 min-w-0">
                            <div className="text-xs font-semibold text-[#191416] truncate">
                              {item.name}
                            </div>
                            <div className="text-[11px] text-[#6E6266]">
                              {item.size} × {item.quantity} ც.
                            </div>
                          </div>
                          <div className="text-xs font-bold text-[#5B162C]">
                            {item.unitPrice * item.quantity} ₾
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="border-t border-[#5B162C]/10 pt-3 space-y-1.5 text-sm">
                      <div className="flex justify-between text-[#5C5155]">
                        <span>პროდუქტები</span>
                        <span>{subtotal} ₾</span>
                      </div>
                      <div className="flex justify-between text-[#5C5155]">
                        <span>მიწოდება</span>
                        <span>{shipping === 0 ? 'უფასო' : `${shipping} ₾`}</span>
                      </div>
                      <div className="flex justify-between text-base font-extrabold text-[#191416] pt-2 border-t border-[#5B162C]/10">
                        <span>სულ</span>
                        <span className="text-[#5B162C]">{total} ₾</span>
                      </div>
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.97 }}
                      type="submit"
                      className="w-full py-3.5 px-6 rounded-full bg-[#5B162C] hover:bg-[#3D0D1D] text-white text-sm font-bold shadow-[0_12px_30px_rgba(91,22,44,0.28)] transition-colors cursor-pointer"
                    >
                      შეკვეთის დადასტურება • {total} ₾
                    </motion.button>

                    <div className="flex items-center justify-center gap-1.5 text-[11px] text-[#8E8286]">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#5B162C]" />
                      <span>მონაცემები დაცულია</span>
                    </div>
                  </div>
                </div>
              </form>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
