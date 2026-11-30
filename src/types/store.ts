export type ProductCategory = 'tshirts' | 'bags' | 'accessories';

export interface ProductHotspot {
  x: number; // percentage 0-100
  y: number; // percentage 0-100
  label: string;
}

export interface Product {
  id: string;
  name: string;
  subtitle: string;
  category: ProductCategory;
  price: number;
  oldPrice?: number;
  b2bPrice: number;
  b2bMinQty: number;
  description: string;
  story: string;
  image: string;
  hoverImage?: string;
  colorName: string;
  colorHex: string;
  sizes: string[];
  stock: number;
  featured: boolean;
  badge?: string;
  hotspot?: ProductHotspot;
  material: string;
}

export interface LookbookHotspot {
  id: string;
  productId: string;
  x: number; // % from left
  y: number; // % from top
  tag: string;
}

export interface LookbookScene {
  id: string;
  title: string;
  location: string;
  caption: string;
  image: string;
  hotspots: LookbookHotspot[];
}

export interface CartItem {
  productId: string;
  size: string;
  quantity: number;
}

export type OrderStatus = 'new' | 'processing' | 'shipped' | 'delivered' | 'cancelled';

export interface OrderItemSnapshot {
  productId: string;
  name: string;
  size: string;
  quantity: number;
  unitPrice: number;
  image: string;
}

export interface Order {
  id: string;
  createdAt: string;
  customerName: string;
  phone: string;
  email: string;
  city: string;
  address: string;
  isB2B: boolean;
  companyName?: string;
  taxId?: string;
  paymentMethod: 'card' | 'cod' | 'invoice';
  status: OrderStatus;
  items: OrderItemSnapshot[];
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  notes?: string;
}

export interface StoreSettings {
  brandName: string;
  tagline: string;
  tiktokUrl: string;
  instagramUrl: string;
  phone: string;
  email: string;
  city: string;
  shippingFee: number;
  freeShippingThreshold: number;
  b2bDiscountPercent: number;
  promoCode: string;
  promoDiscountPercent: number;
}
