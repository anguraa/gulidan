import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Heart,
  ShoppingBag,
  Eye,
  Search,
  Sparkles,
  ChevronDown,
  Check,
  SlidersHorizontal,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { Product, ProductCategory } from '../types/store';

type FilterTab = 'all' | ProductCategory;
type SortOption = 'featured' | 'price-asc' | 'price-desc';

const SORT_OPTIONS: { id: SortOption; label: string }[] = [
  { id: 'featured', label: 'რჩეული' },
  { id: 'price-asc', label: 'ფასი: დაბლიდან მაღლა' },
  { id: 'price-desc', label: 'ფასი: მაღლიდან დაბლა' },
];

const ProductCard: React.FC<{ product: Product; index: number }> = ({
  product,
  index,
}) => {
  const { wishlist, toggleWishlist, addToCart, setSelectedProduct } = useStore();
  const [hovered, setHovered] = useState(false);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || 'M');

  const isLiked = wishlist.includes(product.id);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.92 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.06 }}
      whileHover={{ y: -6 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative flex flex-col rounded-[1.4rem] sm:rounded-[2rem] bg-white border border-[#5B162C]/8 shadow-[0_8px_30px_rgba(25,20,22,0.04)] hover:shadow-[0_26px_65px_rgba(91,22,44,0.16)] transition-shadow duration-500 overflow-hidden"
    >
      {/* Image Frame */}
      <div
        onClick={() => setSelectedProduct(product)}
        className="relative aspect-[3/4] overflow-hidden bg-[#F3ECE4] cursor-pointer"
      >
        <motion.img
          src={product.image}
          alt={product.name}
          animate={{ scale: hovered ? 1.08 : 1 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="w-full h-full object-cover"
        />

        {/* Optional Front/Back Hover Swap */}
        {product.hoverImage && (
          <motion.img
            src={product.hoverImage}
            alt={`${product.name} წინა ხედი`}
            initial={false}
            animate={{ opacity: hovered ? 1 : 0, scale: hovered ? 1.04 : 1 }}
            transition={{ duration: 0.55 }}
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}

        {/* Silky Shimmer Line on Hover */}
        <span className="shimmer-line pointer-events-none absolute inset-y-0 w-20 bg-white/25 blur-md z-10" />

        {/* Top Badges */}
        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-start justify-between z-10">
          <div className="flex flex-col gap-1.5">
            {product.badge && (
              <span className="px-3 py-1 rounded-full bg-[#5B162C] text-white text-[10.5px] font-semibold tracking-wide shadow-md">
                {product.badge}
              </span>
            )}
            <span className="px-2.5 py-0.5 rounded-full bg-white/90 backdrop-blur-md text-[#191416] text-[10px] font-semibold self-start">
              {product.category === 'tshirts' ? 'მაისური' : 'ჩანთა'}
            </span>
          </div>

          <motion.button
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.85 }}
            onClick={(e) => {
              e.stopPropagation();
              toggleWishlist(product.id);
            }}
            className={`p-2.5 rounded-full backdrop-blur-md shadow-sm transition-colors cursor-pointer ${
              isLiked
                ? 'bg-[#5B162C] text-white'
                : 'bg-white/88 text-[#5B162C] hover:bg-white'
            }`}
            aria-label="რჩეულებში დამატება"
          >
            <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
          </motion.button>
        </div>

        {/* Animated Hover Overlay with Quick Size & Add to Cart (desktop only so mobile taps open detail cleanly) */}
        <AnimatePresence>
          {hovered && (
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="hidden md:block absolute inset-x-3 bottom-3 rounded-2xl bg-white/95 backdrop-blur-xl p-3.5 shadow-[0_18px_40px_rgba(25,20,22,0.22)] border border-white z-20"
            >
              <p className="text-[11.5px] text-[#4C4145] leading-relaxed line-clamp-2 mb-2.5">
                {product.description}
              </p>

              {/* Quick Size Selector */}
              <div className="flex flex-wrap items-center gap-1 mb-2.5">
                {product.sizes.map((sz) => (
                  <button
                    key={sz}
                    onClick={() => setSelectedSize(sz)}
                    className={`px-2 py-0.5 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer ${
                      selectedSize === sz
                        ? 'bg-[#5B162C] text-white'
                        : 'bg-[#F3ECE4] text-[#4C4145] hover:bg-[#E7DBD0]'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => addToCart(product.id, selectedSize, 1)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-[#5B162C] hover:bg-[#3D0D1D] text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>კალათაში • {product.price}₾</span>
                </button>
                <button
                  onClick={() => setSelectedProduct(product)}
                  className="p-2 rounded-xl bg-[#F3ECE4] hover:bg-[#E7DBD0] text-[#5B162C] transition-colors cursor-pointer"
                  title="დეტალები"
                >
                  <Eye className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Card Body */}
      <div className="p-3 sm:p-4.5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-1.5 mb-1">
            <span
              className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full border border-black/15 shrink-0"
              style={{ backgroundColor: product.colorHex }}
            />
            <span className="text-[10px] sm:text-[11px] text-[#6E6266] truncate">
              {product.colorName}
            </span>
          </div>

          <h3
            onClick={() => setSelectedProduct(product)}
            className="font-semibold text-[12.5px] sm:text-[15px] text-[#191416] group-hover:text-[#5B162C] transition-colors cursor-pointer leading-snug line-clamp-2"
          >
            {product.name}
          </h3>
          <p className="hidden sm:block text-xs text-[#6E6266] mt-0.5 line-clamp-1">
            {product.subtitle}
          </p>
        </div>

        <div className="flex items-center justify-between gap-1 mt-3 sm:mt-4 pt-2.5 sm:pt-3 border-t border-[#5B162C]/8">
          <div className="flex items-baseline gap-1.5">
            <span className="text-sm sm:text-lg font-extrabold text-[#5B162C]">
              {product.price} ₾
            </span>
            {product.oldPrice && (
              <span className="text-[10px] sm:text-xs text-[#9C9094] line-through">
                {product.oldPrice} ₾
              </span>
            )}
          </div>

          <button
            onClick={() => setSelectedProduct(product)}
            className="hidden sm:inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#FAF7F4] hover:bg-[#5B162C] text-[#5B162C] hover:text-white text-[11px] font-semibold transition-colors cursor-pointer"
          >
            <Eye className="w-3 h-3" />
            <span>დეტალურად</span>
          </button>

          <button
            onClick={() => addToCart(product.id, selectedSize, 1)}
            className="sm:hidden p-2 rounded-full bg-[#5B162C] text-white shadow-sm active:scale-90 transition-transform"
            aria-label="კალათაში დამატება"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </motion.article>
  );
};

export const ProductCatalog: React.FC = () => {
  const { products } = useStore();
  const [activeTab, setActiveTab] = useState<FilterTab>('all');
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [sortMenuOpen, setSortMenuOpen] = useState(false);
  const sortRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (sortRef.current && !sortRef.current.contains(e.target as Node)) {
        setSortMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const tabs: { id: FilterTab; label: string; count: number }[] = [
    { id: 'all', label: 'ყველა', count: products.length },
    {
      id: 'tshirts',
      label: 'მაისურები',
      count: products.filter((p) => p.category === 'tshirts').length,
    },
    {
      id: 'bags',
      label: 'ჩანთები',
      count: products.filter((p) => p.category === 'bags').length,
    },
  ];

  const filteredProducts = useMemo(() => {
    let list = products.filter((p) => {
      const matchTab = activeTab === 'all' || p.category === activeTab;
      const q = search.trim().toLowerCase();
      const matchSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q);
      return matchTab && matchSearch;
    });

    if (sortBy === 'price-asc') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list = [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [products, activeTab, search, sortBy]);

  const currentSortLabel =
    SORT_OPTIONS.find((o) => o.id === sortBy)?.label || 'რჩეული';

  return (
    <section
      id="catalog"
      className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-transparent via-[#F5EFE8]/60 to-transparent"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#5B162C] mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>ონლაინ მაღაზია</span>
          </div>
          <h2 className="font-serif-ka text-3xl sm:text-4xl lg:text-5xl font-bold text-[#191416]">
            გულიდან — <span className="text-[#5B162C]">კოლექცია</span>
          </h2>
          <p className="text-[#5C5155] mt-3 text-sm sm:text-base">
            აირჩიე სასურველი მაისური ან ეკო ჩანთა — ყველა მოდელი შექმნილია
            ქართული ხელწერითა და სიყვარულით.
          </p>
        </motion.div>

        {/* Filter Bar */}
        <div className="relative z-20 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3 sm:gap-4 mb-7 sm:mb-10 bg-white/85 backdrop-blur-md p-2.5 sm:p-3 rounded-[1.6rem] sm:rounded-[2rem] border border-[#5B162C]/10 shadow-sm">
          {/* Animated Category Tabs */}
          <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
            {tabs.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active ? 'text-white' : 'text-[#4C4145] hover:text-[#5B162C]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="catalogActiveTab"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#5B162C] shadow-md z-0"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                  <span
                    className={`relative z-10 ml-1.5 sm:ml-2 text-[11px] sm:text-xs ${
                      active ? 'text-white/80' : 'text-[#8E8286]'
                    }`}
                  >
                    ({tab.count})
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search & Custom Styled Rounded Sort Dropdown */}
          <div className="grid grid-cols-2 sm:flex items-center gap-2 sm:gap-2.5">
            <div className="relative sm:w-56">
              <Search className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#8E8286] absolute left-3.5 sm:left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="ძებნა..."
                className="w-full pl-9 sm:pl-10 pr-3 sm:pr-4 py-2 sm:py-2.5 rounded-full bg-[#FAF7F4] border border-[#5B162C]/12 text-xs sm:text-sm text-[#191416] placeholder:text-[#8E8286] focus:outline-none focus:border-[#5B162C] transition-colors"
              />
            </div>

            {/* Custom Brand-Matched Rounded Glassmorphic Dropdown */}
            <div ref={sortRef} className="relative">
              <motion.button
                whileTap={{ scale: 0.97 }}
                type="button"
                onClick={() => setSortMenuOpen((o) => !o)}
                className="w-full sm:w-56 flex items-center justify-between gap-1.5 px-3 sm:px-4 py-2 sm:py-2.5 rounded-full bg-[#FAF7F4] hover:bg-[#F3ECE4] border border-[#5B162C]/15 text-xs sm:text-sm font-medium text-[#191416] transition-colors cursor-pointer"
              >
                <span className="inline-flex items-center gap-2 truncate">
                  <SlidersHorizontal className="w-3.5 h-3.5 text-[#5B162C] shrink-0" />
                  <span className="truncate">{currentSortLabel}</span>
                </span>
                <motion.span
                  animate={{ rotate: sortMenuOpen ? 180 : 0 }}
                  transition={{ duration: 0.25 }}
                >
                  <ChevronDown className="w-4 h-4 text-[#5B162C]" />
                </motion.span>
              </motion.button>

              <AnimatePresence>
                {sortMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.96 }}
                    transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                    className="absolute right-0 mt-2 w-full sm:w-60 rounded-3xl bg-white/95 backdrop-blur-xl p-2 shadow-[0_20px_50px_rgba(91,22,44,0.16)] border border-[#5B162C]/12 z-40"
                  >
                    {SORT_OPTIONS.map((opt) => {
                      const selected = sortBy === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => {
                            setSortBy(opt.id);
                            setSortMenuOpen(false);
                          }}
                          className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                            selected
                              ? 'bg-[#5B162C] text-white shadow-sm'
                              : 'text-[#2E2528] hover:bg-[#FAF7F4] hover:text-[#5B162C]'
                          }`}
                        >
                          <span>{opt.label}</span>
                          {selected && <Check className="w-4 h-4 shrink-0" />}
                        </button>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Product Grid — Sleek 2-column fashion app layout on phones! */}
        <motion.div
          layout
          className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product, idx) => (
              <ProductCard key={product.id} product={product} index={idx} />
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-16 text-[#6E6266]">
            პროდუქტი ვერ მოიძებნა — სცადე სხვა საძიებო სიტყვა.
          </div>
        )}
      </div>
    </section>
  );
};
