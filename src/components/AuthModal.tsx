import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  User,
  Mail,
  Phone,
  Lock,
  LogOut,
  ShoppingBag,
  Heart,
  Sparkles,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const AuthModal: React.FC = () => {
  const {
    isAuthOpen,
    setIsAuthOpen,
    currentUser,
    orders,
    wishlist,
    products,
    loginUser,
    registerUser,
    logoutUser,
    setSelectedProduct,
  } = useStore();

  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  if (!isAuthOpen) return null;

  const userOrders = currentUser
    ? orders.filter(
        (o) =>
          o.userId === currentUser.id ||
          o.email.toLowerCase() === currentUser.email.toLowerCase()
      )
    : [];

  const likedProducts = products.filter((p) => wishlist.includes(p.id));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (mode === 'login') {
      const res = loginUser(email, password);
      if (!res.ok) setError(res.error || 'შეცდომა');
    } else {
      if (!name.trim() || !email.trim() || password.length < 4) {
        setError('გთხოვთ შეავსოთ ყველა ველი (პაროლი მინ. 4 სიმბოლო).');
        return;
      }
      const res = registerUser({ name, email, phone, password });
      if (!res.ok) setError(res.error || 'შეცდომა');
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={() => setIsAuthOpen(false)}
        className="fixed inset-0 z-50 bg-[#191416]/55 backdrop-blur-md flex items-center justify-center p-4"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 16 }}
          transition={{ type: 'spring', stiffness: 380, damping: 28 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-md rounded-[2.2rem] bg-[#FAF7F4] p-7 sm:p-8 shadow-[0_32px_90px_rgba(0,0,0,0.28)] border border-white/80 max-h-[90vh] overflow-y-auto"
        >
          <button
            onClick={() => setIsAuthOpen(false)}
            className="absolute top-5 right-5 p-2 rounded-full bg-white hover:bg-[#5B162C]/10 text-[#5B162C] transition-transform hover:rotate-90 cursor-pointer"
          >
            <X className="w-4.5 h-4.5" />
          </button>

          {currentUser ? (
            <div className="space-y-6">
              <div className="flex items-center gap-3.5">
                <div className="w-14 h-14 rounded-full bg-[#5B162C] text-white flex items-center justify-center text-xl font-bold font-serif-ka shadow-md">
                  {currentUser.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h3 className="font-serif-ka text-xl font-bold text-[#191416]">
                    {currentUser.name}
                  </h3>
                  <p className="text-xs text-[#6E6266]">{currentUser.email}</p>
                </div>
              </div>

              {/* My Orders */}
              <div className="space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#5B162C]">
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>ჩემი შეკვეთები ({userOrders.length})</span>
                </div>
                {userOrders.length === 0 ? (
                  <div className="p-4 rounded-2xl bg-white border border-[#5B162C]/8 text-xs text-[#6E6266]">
                    ჯერ შეკვეთა არ გაქვს გაფორმებული.
                  </div>
                ) : (
                  <div className="space-y-2 max-h-40 overflow-y-auto">
                    {userOrders.map((o) => (
                      <div
                        key={o.id}
                        className="flex items-center justify-between p-3 rounded-2xl bg-white border border-[#5B162C]/8 text-xs"
                      >
                        <div>
                          <div className="font-bold text-[#5B162C]">#{o.id}</div>
                          <div className="text-[#6E6266]">{o.city}</div>
                        </div>
                        <div className="font-extrabold text-[#191416]">
                          {o.total} ₾
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* My Wishlist */}
              <div className="space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#5B162C]">
                  <Heart className="w-3.5 h-3.5" />
                  <span>რჩეულები ({likedProducts.length})</span>
                </div>
                {likedProducts.length === 0 ? (
                  <div className="p-4 rounded-2xl bg-white border border-[#5B162C]/8 text-xs text-[#6E6266]">
                    რჩეულების სია ცარიელია.
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-2.5">
                    {likedProducts.map((p) => (
                      <button
                        key={p.id}
                        onClick={() => {
                          setIsAuthOpen(false);
                          setSelectedProduct(p);
                        }}
                        className="flex items-center gap-2 p-2 rounded-2xl bg-white border border-[#5B162C]/8 hover:border-[#5B162C] text-left transition-colors cursor-pointer"
                      >
                        <img
                          src={p.image}
                          alt={p.name}
                          className="w-10 h-12 rounded-xl object-cover shrink-0"
                        />
                        <div className="min-w-0">
                          <div className="text-[11px] font-semibold truncate">
                            {p.name}
                          </div>
                          <div className="text-[11px] font-bold text-[#5B162C]">
                            {p.price} ₾
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <button
                onClick={logoutUser}
                className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-full bg-white border border-[#5B162C]/20 text-[#5B162C] hover:bg-[#5B162C] hover:text-white text-xs font-bold transition-colors cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>გასვლა</span>
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              <div className="text-center space-y-2">
                <img
                  src="./photos/logo.jpg"
                  alt="გულიდან"
                  className="w-14 h-14 object-contain mx-auto logo-multiply"
                />
                <h3 className="font-serif-ka text-2xl font-bold text-[#191416]">
                  {mode === 'login' ? 'ავტორიზაცია' : 'რეგისტრაცია'}
                </h3>
                <p className="text-xs text-[#6E6266]">
                  შედი „გულიდან“-ის პირად სივრცეში შეკვეთებისა და რჩეულების
                  სანახავად
                </p>
              </div>

              {/* Mode Switcher */}
              <div className="grid grid-cols-2 p-1 rounded-full bg-white border border-[#5B162C]/12">
                {(['login', 'register'] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => {
                      setMode(m);
                      setError('');
                    }}
                    className={`relative py-2 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                      mode === m ? 'text-white' : 'text-[#5C5155]'
                    }`}
                  >
                    {mode === m && (
                      <motion.span
                        layoutId="authModePill"
                        transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-[#5B162C] z-0 shadow-sm"
                      />
                    )}
                    <span className="relative z-10">
                      {m === 'login' ? 'შესვლა' : 'რეგისტრაცია'}
                    </span>
                  </button>
                ))}
              </div>

              <form onSubmit={handleSubmit} className="space-y-3">
                {mode === 'register' && (
                  <>
                    <div className="relative">
                      <User className="w-4 h-4 text-[#8E8286] absolute left-4 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="სახელი და გვარი"
                        className="w-full pl-11 pr-4 py-3 rounded-2xl bg-white border border-[#5B162C]/12 text-sm focus:outline-none focus:border-[#5B162C]"
                      />
                    </div>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-[#8E8286] absolute left-4 top-1/2 -translate-y-1/2" />
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="ტელეფონი (+995 5XX...)"
                        className="w-full pl-11 pr-4 py-3 rounded-2xl bg-white border border-[#5B162C]/12 text-sm focus:outline-none focus:border-[#5B162C]"
                      />
                    </div>
                  </>
                )}

                <div className="relative">
                  <Mail className="w-4 h-4 text-[#8E8286] absolute left-4 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="ელ. ფოსტა"
                    className="w-full pl-11 pr-4 py-3 rounded-2xl bg-white border border-[#5B162C]/12 text-sm focus:outline-none focus:border-[#5B162C]"
                  />
                </div>

                <div className="relative">
                  <Lock className="w-4 h-4 text-[#8E8286] absolute left-4 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="პაროლი"
                    className="w-full pl-11 pr-4 py-3 rounded-2xl bg-white border border-[#5B162C]/12 text-sm focus:outline-none focus:border-[#5B162C]"
                  />
                </div>

                {error && (
                  <div className="p-3 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs font-medium">
                    {error}
                  </div>
                )}

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full bg-[#5B162C] hover:bg-[#3D0D1D] text-white text-sm font-bold shadow-[0_12px_30px_rgba(91,22,44,0.28)] transition-colors cursor-pointer mt-2"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>{mode === 'login' ? 'შესვლა' : 'ანგარიშის შექმნა'}</span>
                </motion.button>
              </form>
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
