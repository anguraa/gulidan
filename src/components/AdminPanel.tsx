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
  AlertTriangle,
  Building2,
  RotateCcw,
  Upload,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { OrderStatus, Product, ProductCategory } from '../types/store';

type AdminTab = 'overview' | 'products' | 'orders' | 'settings';

const STATUS_META: Record<OrderStatus, { label: string; color: string }> = {
  new: { label: 'ახალი', color: 'bg-blue-100 text-blue-800' },
  processing: { label: 'დამუშავებაში', color: 'bg-amber-100 text-amber-800' },
  shipped: { label: 'გაგზავნილი', color: 'bg-purple-100 text-purple-800' },
  delivered: { label: 'დასრულებული', color: 'bg-emerald-100 text-emerald-800' },
  cancelled: { label: 'გაუქმებული', color: 'bg-red-100 text-red-800' },
};

const EMPTY_PRODUCT: Omit<Product, 'id'> = {
  name: '',
  subtitle: '',
  category: 'tshirts',
  price: 110,
  b2bPrice: 88,
  b2bMinQty: 10,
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
  const [orderFilter, setOrderFilter] = useState<'all' | OrderStatus>('all');
  const [settingsForm, setSettingsForm] = useState(settings);

  if (!isAdminOpen) return null;

  const totalRevenue = orders
    .filter((o) => o.status !== 'cancelled')
    .reduce((sum, o) => sum + o.total, 0);
  const b2bOrdersCount = orders.filter((o) => o.isB2B).length;
  const lowStockProducts = products.filter((p) => p.stock < 18);

  const tshirtsCount = products.filter((p) => p.category === 'tshirts').length;
  const bagsCount = products.filter((p) => p.category === 'bags').length;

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

  const filteredOrders =
    orderFilter === 'all'
      ? orders
      : orders.filter((o) => o.status === orderFilter);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-[#191416]/65 backdrop-blur-md flex items-center justify-center p-2 sm:p-5"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 16 }}
          transition={{ type: 'spring', stiffness: 360, damping: 30 }}
          className="w-full max-w-6xl h-[92vh] rounded-[2rem] bg-[#FAF7F4] shadow-[0_32px_90px_rgba(0,0,0,0.35)] border border-white/80 overflow-hidden flex flex-col md:flex-row"
        >
          {/* Sidebar */}
          <aside className="md:w-64 bg-[#5B162C] text-white p-5 flex flex-col justify-between shrink-0">
            <div>
              <div className="flex items-center justify-between md:justify-start gap-3 pb-5 border-b border-white/15">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center">
                    <img
                      src="./photos/logo.jpg"
                      alt="გულიდან"
                      className="w-8 h-8 object-contain logo-multiply"
                    />
                  </div>
                  <div>
                    <div className="font-serif-ka font-bold text-lg leading-none">
                      გულიდან
                    </div>
                    <div className="text-[11px] text-white/70 mt-1">
                      ადმინ პანელი
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setIsAdminOpen(false)}
                  className="md:hidden p-2 rounded-full bg-white/15 hover:bg-white/25"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="mt-5 flex md:flex-col gap-1.5 overflow-x-auto">
                {[
                  { id: 'overview', label: 'მიმოხილვა', icon: LayoutDashboard },
                  { id: 'products', label: 'პროდუქტები', icon: Package },
                  { id: 'orders', label: 'შეკვეთები', icon: ShoppingCart },
                  { id: 'settings', label: 'პარამეტრები', icon: Settings },
                ].map((tab) => {
                  const active = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => {
                        setActiveTab(tab.id as AdminTab);
                        setCreatingProduct(false);
                        setEditingProduct(null);
                      }}
                      className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
                        active
                          ? 'bg-white text-[#5B162C] shadow-md'
                          : 'text-white/80 hover:bg-white/12 hover:text-white'
                      }`}
                    >
                      <tab.icon className="w-4 h-4 shrink-0" />
                      <span>{tab.label}</span>
                      {tab.id === 'orders' && (
                        <span
                          className={`ml-auto px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            active
                              ? 'bg-[#5B162C]/15 text-[#5B162C]'
                              : 'bg-white/15 text-white'
                          }`}
                        >
                          {orders.length}
                        </span>
                      )}
                    </button>
                  );
                })}
              </nav>
            </div>

            <div className="hidden md:block pt-4 border-t border-white/15 space-y-2">
              <button
                onClick={resetDemoData}
                className="w-full flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-white/10 hover:bg-white/18 text-xs font-medium transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>საწყისი მონაცემები</span>
              </button>
              <button
                onClick={() => setIsAdminOpen(false)}
                className="w-full py-2.5 px-3 rounded-xl bg-white text-[#5B162C] text-xs font-bold hover:bg-[#FAF7F4] transition-colors cursor-pointer"
              >
                მაღაზიაში დაბრუნება
              </button>
            </div>
          </aside>

          {/* Main Workspace */}
          <main className="flex-1 flex flex-col overflow-hidden">
            {/* Top Bar */}
            <div className="flex items-center justify-between px-6 py-4 bg-white border-b border-[#5B162C]/10">
              <h2 className="font-serif-ka text-xl font-bold text-[#191416]">
                {activeTab === 'overview' && 'ბიზნესის მიმოხილვა'}
                {activeTab === 'products' && 'პროდუქტების მართვა'}
                {activeTab === 'orders' && 'შეკვეთების მართვა'}
                {activeTab === 'settings' && 'მაღაზიის პარამეტრები'}
              </h2>
              <button
                onClick={() => setIsAdminOpen(false)}
                className="hidden md:flex p-2 rounded-full hover:bg-[#5B162C]/10 text-[#5B162C] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content Area */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {/* OVERVIEW TAB */}
              {activeTab === 'overview' && (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {[
                      {
                        label: 'ჯამური შემოსავალი',
                        value: `${totalRevenue} ₾`,
                        icon: TrendingUp,
                        accent: 'bg-emerald-50 text-emerald-700',
                      },
                      {
                        label: 'სულ შეკვეთები',
                        value: orders.length,
                        icon: ShoppingCart,
                        accent: 'bg-[#5B162C]/10 text-[#5B162C]',
                      },
                      {
                        label: 'B2B შეკვეთები',
                        value: b2bOrdersCount,
                        icon: Building2,
                        accent: 'bg-purple-50 text-purple-700',
                      },
                      {
                        label: 'დაბალი მარაგი (<18)',
                        value: lowStockProducts.length,
                        icon: AlertTriangle,
                        accent: 'bg-amber-50 text-amber-700',
                      },
                    ].map((kpi) => (
                      <div
                        key={kpi.label}
                        className="p-5 rounded-2xl bg-white border border-[#5B162C]/8 shadow-sm"
                      >
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-xs text-[#6E6266] font-medium">
                            {kpi.label}
                          </span>
                          <div className={`p-2 rounded-xl ${kpi.accent}`}>
                            <kpi.icon className="w-4 h-4" />
                          </div>
                        </div>
                        <div className="text-2xl font-extrabold text-[#191416]">
                          {kpi.value}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Category Distribution */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                    <div className="p-5 rounded-2xl bg-white border border-[#5B162C]/8 shadow-sm space-y-4">
                      <h3 className="font-semibold text-sm text-[#191416]">
                        კატალოგის განაწილება
                      </h3>
                      <div className="space-y-3">
                        <div>
                          <div className="flex justify-between text-xs mb-1">
                            <span>მაისურები / სვითშერთები</span>
                            <span className="font-bold text-[#5B162C]">
                              {tshirtsCount} მოდელი
                            </span>
                          </div>
                          <div className="h-2.5 rounded-full bg-[#F3ECE4] overflow-hidden">
                            <div
                              style={{
                                width: `${
                                  products.length
                                    ? (tshirtsCount / products.length) * 100
                                    : 0
                                }%`,
                              }}
                              className="h-full bg-[#5B162C] rounded-full"
                            />
                          </div>
                        </div>

                        <div>
                          <div className="flex justify-between text-xs mb-1">
                            <span>ეკო ჩანთები</span>
                            <span className="font-bold text-[#5B162C]">
                              {bagsCount} მოდელი
                            </span>
                          </div>
                          <div className="h-2.5 rounded-full bg-[#F3ECE4] overflow-hidden">
                            <div
                              style={{
                                width: `${
                                  products.length
                                    ? (bagsCount / products.length) * 100
                                    : 0
                                }%`,
                              }}
                              className="h-full bg-[#A2405D] rounded-full"
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="p-5 rounded-2xl bg-white border border-[#5B162C]/8 shadow-sm space-y-3">
                      <h3 className="font-semibold text-sm text-[#191416]">
                        ბოლო შეკვეთები
                      </h3>
                      <div className="space-y-2.5">
                        {orders.slice(0, 3).map((ord) => (
                          <div
                            key={ord.id}
                            className="flex items-center justify-between p-3 rounded-xl bg-[#FAF7F4]"
                          >
                            <div>
                              <div className="text-xs font-bold text-[#191416]">
                                {ord.customerName}
                              </div>
                              <div className="text-[11px] text-[#6E6266]">
                                #{ord.id} • {ord.city}
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="text-xs font-extrabold text-[#5B162C]">
                                {ord.total} ₾
                              </div>
                              <span
                                className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold mt-0.5 ${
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
                </>
              )}

              {/* PRODUCTS TAB */}
              {activeTab === 'products' && (
                <>
                  {creatingProduct || editingProduct ? (
                    <form
                      onSubmit={handleSaveProduct}
                      className="p-6 rounded-2xl bg-white border border-[#5B162C]/12 shadow-sm space-y-4"
                    >
                      <div className="flex items-center justify-between">
                        <h3 className="font-serif-ka text-lg font-bold text-[#191416]">
                          {editingProduct
                            ? 'პროდუქტის რედაქტირება'
                            : 'ახალი პროდუქტის დამატება'}
                        </h3>
                        <button
                          type="button"
                          onClick={() => {
                            setCreatingProduct(false);
                            setEditingProduct(null);
                          }}
                          className="text-xs text-[#6E6266] hover:text-[#5B162C] cursor-pointer"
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
                            placeholder="მაგ: მიყვარხარ — ახალი მაისური"
                            className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F4] border border-[#5B162C]/15 text-sm"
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
                            className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F4] border border-[#5B162C]/15 text-sm"
                          >
                            <option value="tshirts">მაისურები</option>
                            <option value="bags">ჩანთები</option>
                            <option value="accessories">აქსესუარები</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-xs font-semibold mb-1">
                            ქვესათაური
                          </label>
                          <input
                            type="text"
                            value={formState.subtitle}
                            onChange={(e) =>
                              setFormState({
                                ...formState,
                                subtitle: e.target.value,
                              })
                            }
                            placeholder="ქართული კალიგრაფია"
                            className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F4] border border-[#5B162C]/15 text-sm"
                          />
                        </div>

                        <div className="grid grid-cols-3 gap-2">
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
                              className="w-full px-3 py-2.5 rounded-xl bg-[#FAF7F4] border border-[#5B162C]/15 text-sm"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-semibold mb-1">
                              B2B (₾)
                            </label>
                            <input
                              type="number"
                              value={formState.b2bPrice}
                              onChange={(e) =>
                                setFormState({
                                  ...formState,
                                  b2bPrice: Number(e.target.value),
                                })
                              }
                              className="w-full px-3 py-2.5 rounded-xl bg-[#FAF7F4] border border-[#5B162C]/15 text-sm"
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
                              className="w-full px-3 py-2.5 rounded-xl bg-[#FAF7F4] border border-[#5B162C]/15 text-sm"
                            />
                          </div>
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
                            className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F4] border border-[#5B162C]/15 text-sm"
                          />
                        </div>

                        <div className="sm:col-span-2 flex flex-col sm:flex-row items-start sm:items-center gap-4">
                          <img
                            src={formState.image}
                            alt="Preview"
                            className="w-16 h-20 rounded-xl object-cover border border-[#5B162C]/15 bg-[#F3ECE4]"
                          />
                          <div className="flex-1 w-full space-y-2">
                            <input
                              type="text"
                              value={formState.image}
                              onChange={(e) =>
                                setFormState({
                                  ...formState,
                                  image: e.target.value,
                                })
                              }
                              placeholder="ფოტოს ბმული (URL)"
                              className="w-full px-3.5 py-2 rounded-xl bg-[#FAF7F4] border border-[#5B162C]/15 text-xs"
                            />
                            <label className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-[#F3ECE4] hover:bg-[#E7DBD0] text-[#5B162C] text-xs font-semibold cursor-pointer">
                              <Upload className="w-3.5 h-3.5" />
                              <span>ან ატვირთე ფოტო კომპიუტერიდან</span>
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

                      <div className="flex justify-end gap-2 pt-2">
                        <button
                          type="submit"
                          className="px-6 py-2.5 rounded-full bg-[#5B162C] hover:bg-[#3D0D1D] text-white text-sm font-bold cursor-pointer"
                        >
                          შენახვა
                        </button>
                      </div>
                    </form>
                  ) : (
                    <>
                      <div className="flex items-center justify-between">
                        <p className="text-xs text-[#6E6266]">
                          სულ {products.length} პროდუქტი კატალოგში
                        </p>
                        <button
                          onClick={openCreateForm}
                          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#5B162C] hover:bg-[#3D0D1D] text-white text-xs font-bold shadow-sm cursor-pointer"
                        >
                          <Plus className="w-4 h-4" />
                          <span>ახალი პროდუქტი</span>
                        </button>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {products.map((prod) => (
                          <div
                            key={prod.id}
                            className="flex gap-3.5 p-3.5 rounded-2xl bg-white border border-[#5B162C]/8 shadow-sm"
                          >
                            <img
                              src={prod.image}
                              alt={prod.name}
                              className="w-18 h-24 rounded-xl object-cover shrink-0 bg-[#F3ECE4]"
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
                                  • B2B: {prod.b2bPrice}₾ • მარაგი: {prod.stock}
                                </div>
                              </div>

                              <div className="flex items-center gap-2 mt-3">
                                <button
                                  onClick={() => openEditForm(prod)}
                                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#F3ECE4] hover:bg-[#E7DBD0] text-[#5B162C] text-xs font-semibold cursor-pointer"
                                >
                                  <Pencil className="w-3.5 h-3.5" />
                                  <span>რედაქტირება</span>
                                </button>
                                <button
                                  onClick={() => deleteProduct(prod.id)}
                                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-700 text-xs font-semibold cursor-pointer"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                  <span>წაშლა</span>
                                </button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </>
                  )}
                </>
              )}

              {/* ORDERS TAB */}
              {activeTab === 'orders' && (
                <div className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {(['all', 'new', 'processing', 'shipped', 'delivered', 'cancelled'] as const).map(
                      (st) => (
                        <button
                          key={st}
                          onClick={() => setOrderFilter(st)}
                          className={`px-3.5 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-colors ${
                            orderFilter === st
                              ? 'bg-[#5B162C] text-white'
                              : 'bg-white text-[#5C5155] border border-[#5B162C]/12'
                          }`}
                        >
                          {st === 'all' ? 'ყველა' : STATUS_META[st].label}
                        </button>
                      )
                    )}
                  </div>

                  <div className="space-y-3.5">
                    {filteredOrders.map((ord) => (
                      <div
                        key={ord.id}
                        className="p-5 rounded-2xl bg-white border border-[#5B162C]/8 shadow-sm space-y-3"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#5B162C]/8">
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-sm text-[#5B162C]">
                                #{ord.id}
                              </span>
                              {ord.isB2B && (
                                <span className="px-2 py-0.5 rounded-full bg-purple-100 text-purple-800 text-[10px] font-bold">
                                  B2B • {ord.companyName} (ს/კ {ord.taxId})
                                </span>
                              )}
                            </div>
                            <div className="text-xs text-[#6E6266] mt-0.5">
                              {ord.customerName} • {ord.phone} • {ord.city},{' '}
                              {ord.address}
                            </div>
                          </div>

                          <div className="flex items-center gap-3">
                            <span className="text-base font-extrabold text-[#191416]">
                              {ord.total} ₾
                            </span>
                            <select
                              value={ord.status}
                              onChange={(e) =>
                                updateOrderStatus(
                                  ord.id,
                                  e.target.value as OrderStatus
                                )
                              }
                              className={`px-3 py-1.5 rounded-full text-xs font-bold border-0 cursor-pointer ${
                                STATUS_META[ord.status].color
                              }`}
                            >
                              <option value="new">ახალი</option>
                              <option value="processing">დამუშავებაში</option>
                              <option value="shipped">გაგზავნილი</option>
                              <option value="delivered">დასრულებული</option>
                              <option value="cancelled">გაუქმებული</option>
                            </select>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-2">
                          {ord.items.map((item, idx) => (
                            <div
                              key={`${ord.id}-${idx}`}
                              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#FAF7F4] text-xs"
                            >
                              <img
                                src={item.image}
                                alt={item.name}
                                className="w-6 h-6 rounded object-cover"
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
                </div>
              )}

              {/* SETTINGS TAB */}
              {activeTab === 'settings' && (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    updateSettings(settingsForm);
                  }}
                  className="p-6 rounded-2xl bg-white border border-[#5B162C]/8 shadow-sm space-y-4 max-w-2xl"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        ბრენდის სახელი
                      </label>
                      <input
                        type="text"
                        value={settingsForm.brandName}
                        onChange={(e) =>
                          setSettingsForm({
                            ...settingsForm,
                            brandName: e.target.value,
                          })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F4] border border-[#5B162C]/15 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        ტელეფონი
                      </label>
                      <input
                        type="text"
                        value={settingsForm.phone}
                        onChange={(e) =>
                          setSettingsForm({
                            ...settingsForm,
                            phone: e.target.value,
                          })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F4] border border-[#5B162C]/15 text-sm"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold mb-1">
                        TikTok ლინკი
                      </label>
                      <input
                        type="url"
                        value={settingsForm.tiktokUrl}
                        onChange={(e) =>
                          setSettingsForm({
                            ...settingsForm,
                            tiktokUrl: e.target.value,
                          })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F4] border border-[#5B162C]/15 text-xs"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold mb-1">
                        Instagram ლინკი
                      </label>
                      <input
                        type="url"
                        value={settingsForm.instagramUrl}
                        onChange={(e) =>
                          setSettingsForm({
                            ...settingsForm,
                            instagramUrl: e.target.value,
                          })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F4] border border-[#5B162C]/15 text-xs"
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
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F4] border border-[#5B162C]/15 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        უფასო მიწოდების ზღვარი (₾)
                      </label>
                      <input
                        type="number"
                        value={settingsForm.freeShippingThreshold}
                        onChange={(e) =>
                          setSettingsForm({
                            ...settingsForm,
                            freeShippingThreshold: Number(e.target.value),
                          })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F4] border border-[#5B162C]/15 text-sm"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-full bg-[#5B162C] hover:bg-[#3D0D1D] text-white text-sm font-bold cursor-pointer"
                  >
                    პარამეტრების შენახვა
                  </button>
                </form>
              )}
            </div>
          </main>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
