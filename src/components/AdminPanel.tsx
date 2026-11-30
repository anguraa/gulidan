import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  LayoutDashboard,
  Package,
  ShoppingCart,
  Settings,
  Plus,
  Pencil,
  Trash2,
  TrendingUp,
  RotateCcw,
  Upload,
  Check,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { OrderStatus, Product, ProductCategory } from '../types/store';

type AdminTab = 'overview' | 'products' | 'orders' | 'settings';

const STATUS_META: Record<OrderStatus, { label: string; color: string }> = {
  new: { label: 'ახალი', color: 'bg-blue-100 text-blue-800' },
  processing: { label: 'მზადდება', color: 'bg-amber-100 text-amber-800' },
  shipped: { label: 'გზაშია', color: 'bg-purple-100 text-purple-800' },
  delivered: { label: 'მიწოდებულია', color: 'bg-emerald-100 text-emerald-800' },
  cancelled: { label: 'გაუქმებული', color: 'bg-red-100 text-red-800' },
};

const EMPTY_PRODUCT: Omit<Product, 'id'> = {
  name: '',
  subtitle: '',
  category: 'tshirts',
  price: 110,
  description: '',
  story: 'შექმნილია გულიდან, თბილისში.',
  image: './photos/930794177_1161953669631499_3864041369248223899_n.jpg',
  colorName: 'კრემისფერი',
  colorHex: '#EDE4D7',
  sizes: ['XS', 'S', 'M', 'L', 'XL'],
  stock: 20,
  featured: true,
  badge: 'ახალი',
  material: '100% ორგანული ბამბა',
};

export const AdminPanel: React.FC = () => {
  const {
    isAdminOpen,
    setIsAdminOpen,
    products,
    orders,
    settings,
    addProduct,
    updateProduct,
    deleteProduct,
    updateOrderStatus,
    updateSettings,
    resetDemoData,
  } = useStore();

  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [creatingProduct, setCreatingProduct] = useState(false);
  const [formState, setFormState] = useState<Omit<Product, 'id'>>(EMPTY_PRODUCT);
  const [settingsForm, setSettingsForm] = useState(settings);
  const [tiktokUrlsText, setTiktokUrlsText] = useState(
    (settings.tiktokVideoUrls || []).join('\n')
  );

  if (!isAdminOpen) return null;

  const totalRevenue = orders
    .filter((o) => o.status !== 'cancelled')
    .reduce((sum, o) => sum + o.total, 0);

  const openCreateForm = () => {
    setEditingProduct(null);
    setFormState(EMPTY_PRODUCT);
    setCreatingProduct(true);
  };

  const openEditForm = (prod: Product) => {
    setCreatingProduct(false);
    setEditingProduct(prod);
    const { id: _id, ...rest } = prod;
    setFormState(rest);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setFormState((prev) => ({ ...prev, image: reader.result as string }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name.trim()) return;
    if (editingProduct) {
      updateProduct({ ...formState, id: editingProduct.id });
      setEditingProduct(null);
    } else {
      addProduct(formState);
      setCreatingProduct(false);
    }
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedVideos = tiktokUrlsText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);
    updateSettings({
      ...settingsForm,
      tiktokVideoUrls: parsedVideos,
    });
  };

  const tabs: { id: AdminTab; label: string; icon: React.ElementType }[] = [
    { id: 'overview', label: 'მიმოხილვა', icon: LayoutDashboard },
    { id: 'products', label: 'პროდუქტები', icon: Package },
    { id: 'orders', label: 'შეკვეთები', icon: ShoppingCart },
    { id: 'settings', label: 'პარამეტრები', icon: Settings },
  ];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={() => setIsAdminOpen(false)}
        className="fixed inset-0 z-50 bg-[#191416]/60 backdrop-blur-md flex items-center justify-center p-2 sm:p-6"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 16 }}
          transition={{ type: 'spring', stiffness: 360, damping: 30 }}
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-5xl h-[88vh] rounded-[2.4rem] bg-[#FAF7F4] shadow-[0_32px_90px_rgba(0,0,0,0.32)] border border-white/80 overflow-hidden flex flex-col"
        >
          {/* Sleek Top Header & Pill Navigation */}
          <div className="bg-white/90 backdrop-blur-md border-b border-[#5B162C]/10 px-6 py-4 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#FAF7F4] border border-[#5B162C]/15 flex items-center justify-center">
                <img
                  src="./photos/logo.jpg"
                  alt="გულიდან"
                  className="w-7 h-7 object-contain logo-multiply"
                />
              </div>
              <div>
                <div className="font-serif-ka font-bold text-lg text-[#5B162C] leading-none">
                  გულიდან • მართვა
                </div>
                <div className="text-[11px] text-[#6E6266] mt-0.5">
                  მარტივი ადმინ პანელი
                </div>
              </div>
            </div>

            {/* Clean Pill Tabs */}
            <div className="flex items-center gap-1 bg-[#FAF7F4] p-1 rounded-full border border-[#5B162C]/10 overflow-x-auto">
              {tabs.map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => {
                      setActiveTab(tab.id);
                      setCreatingProduct(false);
                      setEditingProduct(null);
                    }}
                    className={`relative inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                      active ? 'text-white' : 'text-[#5C5155] hover:text-[#5B162C]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="adminActiveTab"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-[#5B162C] shadow-sm z-0"
                      />
                    )}
                    <tab.icon className="w-3.5 h-3.5 relative z-10" />
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            <button
              onClick={() => setIsAdminOpen(false)}
              className="p-2 rounded-full hover:bg-[#5B162C]/10 text-[#5B162C] transition-transform hover:rotate-90 cursor-pointer"
              aria-label="დახურვა"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Content Body */}
          <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-6">
            {/* OVERVIEW */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {[
                    {
                      label: 'ჯამური გაყიდვები',
                      value: `${totalRevenue} ₾`,
                      icon: TrendingUp,
                    },
                    {
                      label: 'შეკვეთები',
                      value: `${orders.length}`,
                      icon: ShoppingCart,
                    },
                    {
                      label: 'პროდუქტები',
                      value: `${products.length}`,
                      icon: Package,
                    },
                  ].map((kpi) => (
                    <div
                      key={kpi.label}
                      className="p-6 rounded-3xl bg-white border border-[#5B162C]/8 shadow-sm flex items-center justify-between"
                    >
                      <div>
                        <div className="text-xs text-[#6E6266] font-medium">
                          {kpi.label}
                        </div>
                        <div className="text-3xl font-extrabold text-[#5B162C] mt-1">
                          {kpi.value}
                        </div>
                      </div>
                      <div className="w-12 h-12 rounded-2xl bg-[#5B162C]/8 text-[#5B162C] flex items-center justify-center">
                        <kpi.icon className="w-5 h-5" />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="p-6 rounded-3xl bg-white border border-[#5B162C]/8 shadow-sm space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-serif-ka text-lg font-bold text-[#191416]">
                      ბოლო შეკვეთები
                    </h3>
                    <button
                      onClick={() => setActiveTab('orders')}
                      className="text-xs font-bold text-[#5B162C] hover:underline cursor-pointer"
                    >
                      ყველას ნახვა →
                    </button>
                  </div>
                  <div className="space-y-2.5">
                    {orders.slice(0, 4).map((ord) => (
                      <div
                        key={ord.id}
                        className="flex items-center justify-between p-3.5 rounded-2xl bg-[#FAF7F4]"
                      >
                        <div>
                          <div className="text-sm font-bold text-[#191416]">
                            {ord.customerName}
                          </div>
                          <div className="text-xs text-[#6E6266]">
                            #{ord.id} • {ord.city}
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-sm font-extrabold text-[#5B162C]">
                            {ord.total} ₾
                          </span>
                          <span
                            className={`px-3 py-1 rounded-full text-[11px] font-bold ${
                              STATUS_META[ord.status].color
                            }`}
                          >
                            {STATUS_META[ord.status].label}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* PRODUCTS */}
            {activeTab === 'products' && (
              <>
                {creatingProduct || editingProduct ? (
                  <form
                    onSubmit={handleSaveProduct}
                    className="p-6 rounded-3xl bg-white border border-[#5B162C]/10 shadow-sm space-y-4 max-w-2xl mx-auto"
                  >
                    <div className="flex items-center justify-between">
                      <h3 className="font-serif-ka text-xl font-bold text-[#191416]">
                        {editingProduct
                          ? 'პროდუქტის რედაქტირება'
                          : 'ახალი პროდუქტი'}
                      </h3>
                      <button
                        type="button"
                        onClick={() => {
                          setCreatingProduct(false);
                          setEditingProduct(null);
                        }}
                        className="text-xs font-semibold text-[#6E6266] hover:text-[#5B162C] cursor-pointer"
                      >
                        გაუქმება
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold mb-1">
                          დასახელება *
                        </label>
                        <input
                          type="text"
                          required
                          value={formState.name}
                          onChange={(e) =>
                            setFormState({ ...formState, name: e.target.value })
                          }
                          placeholder="მაგ: მიყვარხარ — მაისური"
                          className="w-full px-4 py-2.5 rounded-2xl bg-[#FAF7F4] border border-[#5B162C]/12 text-sm"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold mb-1">
                          კატეგორია
                        </label>
                        <select
                          value={formState.category}
                          onChange={(e) =>
                            setFormState({
                              ...formState,
                              category: e.target.value as ProductCategory,
                            })
                          }
                          className="w-full px-4 py-2.5 rounded-2xl bg-[#FAF7F4] border border-[#5B162C]/12 text-sm"
                        >
                          <option value="tshirts">მაისურები</option>
                          <option value="bags">ჩანთები</option>
                          <option value="accessories">აქსესუარები</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold mb-1">
                          ფასი (₾)
                        </label>
                        <input
                          type="number"
                          value={formState.price}
                          onChange={(e) =>
                            setFormState({
                              ...formState,
                              price: Number(e.target.value),
                            })
                          }
                          className="w-full px-4 py-2.5 rounded-2xl bg-[#FAF7F4] border border-[#5B162C]/12 text-sm"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold mb-1">
                          მარაგი
                        </label>
                        <input
                          type="number"
                          value={formState.stock}
                          onChange={(e) =>
                            setFormState({
                              ...formState,
                              stock: Number(e.target.value),
                            })
                          }
                          className="w-full px-4 py-2.5 rounded-2xl bg-[#FAF7F4] border border-[#5B162C]/12 text-sm"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label className="block text-xs font-semibold mb-1">
                          აღწერილობა
                        </label>
                        <textarea
                          rows={3}
                          value={formState.description}
                          onChange={(e) =>
                            setFormState({
                              ...formState,
                              description: e.target.value,
                            })
                          }
                          className="w-full px-4 py-2.5 rounded-2xl bg-[#FAF7F4] border border-[#5B162C]/12 text-sm"
                        />
                      </div>

                      <div className="sm:col-span-2 flex items-center gap-4">
                        <img
                          src={formState.image}
                          alt="Preview"
                          className="w-16 h-20 rounded-2xl object-cover border border-[#5B162C]/15"
                        />
                        <div className="flex-1 space-y-2">
                          <input
                            type="text"
                            value={formState.image}
                            onChange={(e) =>
                              setFormState({ ...formState, image: e.target.value })
                            }
                            placeholder="ფოტოს ბმული"
                            className="w-full px-4 py-2 rounded-2xl bg-[#FAF7F4] border border-[#5B162C]/12 text-xs"
                          />
                          <label className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F3ECE4] hover:bg-[#E7DBD0] text-[#5B162C] text-xs font-bold cursor-pointer">
                            <Upload className="w-3.5 h-3.5" />
                            <span>ფოტოს ატვირთვა</span>
                            <input
                              type="file"
                              accept="image/*"
                              onChange={handleImageUpload}
                              className="hidden"
                            />
                          </label>
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-end pt-2">
                      <button
                        type="submit"
                        className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#5B162C] hover:bg-[#3D0D1D] text-white text-sm font-bold cursor-pointer"
                      >
                        <Check className="w-4 h-4" />
                        <span>შენახვა</span>
                      </button>
                    </div>
                  </form>
                ) : (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-[#6E6266]">
                        სულ {products.length} მოდელი
                      </span>
                      <button
                        onClick={openCreateForm}
                        className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#5B162C] hover:bg-[#3D0D1D] text-white text-xs font-bold shadow-sm cursor-pointer"
                      >
                        <Plus className="w-4 h-4" />
                        <span>დამატება</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {products.map((prod) => (
                        <div
                          key={prod.id}
                          className="flex gap-4 p-4 rounded-3xl bg-white border border-[#5B162C]/8 shadow-sm"
                        >
                          <img
                            src={prod.image}
                            alt={prod.name}
                            className="w-18 h-24 rounded-2xl object-cover shrink-0 bg-[#F3ECE4]"
                          />
                          <div className="flex-1 min-w-0 flex flex-col justify-between">
                            <div>
                              <div className="flex items-start justify-between gap-2">
                                <h4 className="font-semibold text-sm text-[#191416] truncate">
                                  {prod.name}
                                </h4>
                                <span className="text-sm font-extrabold text-[#5B162C] shrink-0">
                                  {prod.price} ₾
                                </span>
                              </div>
                              <div className="text-xs text-[#6E6266] mt-0.5">
                                {prod.category === 'tshirts'
                                  ? 'მაისური'
                                  : prod.category === 'bags'
                                  ? 'ჩანთა'
                                  : 'აქსესუარი'}{' '}
                                • მარაგი: {prod.stock}
                              </div>
                            </div>

                            <div className="flex items-center gap-2 mt-3">
                              <button
                                onClick={() => openEditForm(prod)}
                                className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-[#FAF7F4] hover:bg-[#F3ECE4] text-[#5B162C] text-xs font-semibold cursor-pointer"
                              >
                                <Pencil className="w-3 h-3" />
                                <span>შეცვლა</span>
                              </button>
                              <button
                                onClick={() => deleteProduct(prod.id)}
                                className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-red-50 hover:bg-red-100 text-red-700 text-xs font-semibold cursor-pointer"
                              >
                                <Trash2 className="w-3 h-3" />
                                <span>წაშლა</span>
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}

            {/* ORDERS */}
            {activeTab === 'orders' && (
              <div className="space-y-3.5">
                {orders.map((ord) => (
                  <div
                    key={ord.id}
                    className="p-5 rounded-3xl bg-white border border-[#5B162C]/8 shadow-sm space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#5B162C]/8">
                      <div>
                        <div className="font-bold text-sm text-[#5B162C]">
                          #{ord.id} • {ord.customerName}
                        </div>
                        <div className="text-xs text-[#6E6266] mt-0.5">
                          {ord.phone} • {ord.city}, {ord.address}
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="text-base font-extrabold text-[#191416]">
                          {ord.total} ₾
                        </span>
                        <select
                          value={ord.status}
                          onChange={(e) =>
                            updateOrderStatus(ord.id, e.target.value as OrderStatus)
                          }
                          className={`px-3.5 py-1.5 rounded-full text-xs font-bold border-0 cursor-pointer ${
                            STATUS_META[ord.status].color
                          }`}
                        >
                          <option value="new">ახალი</option>
                          <option value="processing">მზადდება</option>
                          <option value="shipped">გზაშია</option>
                          <option value="delivered">მიწოდებულია</option>
                          <option value="cancelled">გაუქმებული</option>
                        </select>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {ord.items.map((item, idx) => (
                        <div
                          key={`${ord.id}-${idx}`}
                          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#FAF7F4] text-xs"
                        >
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-5 h-5 rounded-full object-cover"
                          />
                          <span className="font-medium">{item.name}</span>
                          <span className="text-[#6E6266]">
                            ({item.size}) × {item.quantity}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* SETTINGS */}
            {activeTab === 'settings' && (
              <form
                onSubmit={handleSaveSettings}
                className="p-6 rounded-3xl bg-white border border-[#5B162C]/8 shadow-sm space-y-5 max-w-2xl mx-auto"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold mb-1">
                      ტელეფონი
                    </label>
                    <input
                      type="text"
                      value={settingsForm.phone}
                      onChange={(e) =>
                        setSettingsForm({ ...settingsForm, phone: e.target.value })
                      }
                      className="w-full px-4 py-2.5 rounded-2xl bg-[#FAF7F4] border border-[#5B162C]/12 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">
                      მიწოდების ფასი (₾)
                    </label>
                    <input
                      type="number"
                      value={settingsForm.shippingFee}
                      onChange={(e) =>
                        setSettingsForm({
                          ...settingsForm,
                          shippingFee: Number(e.target.value),
                        })
                      }
                      className="w-full px-4 py-2.5 rounded-2xl bg-[#FAF7F4] border border-[#5B162C]/12 text-sm"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold mb-1">
                      TikTok ვიდეოების ლინკები (თითო ხაზზე თითო — საიტზე
                      ავტომატურად ჩაისმება)
                    </label>
                    <textarea
                      rows={3}
                      value={tiktokUrlsText}
                      onChange={(e) => setTiktokUrlsText(e.target.value)}
                      placeholder="https://www.tiktok.com/@.gulidan/video/..."
                      className="w-full px-4 py-2.5 rounded-2xl bg-[#FAF7F4] border border-[#5B162C]/12 text-xs"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <button
                    type="button"
                    onClick={resetDemoData}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FAF7F4] hover:bg-[#F3ECE4] text-xs font-semibold text-[#5C5155] cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>საწყისი მონაცემები</span>
                  </button>

                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-full bg-[#5B162C] hover:bg-[#3D0D1D] text-white text-sm font-bold cursor-pointer"
                  >
                    შენახვა
                  </button>
                </div>
              </form>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
