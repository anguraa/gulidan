export type ProductCategory = 'tshirts' | 'bags' | 'accessories';

export interface Product {
  id: string;
  name: string;
  subtitle: string;
  category: ProductCategory;
  price: number;
  oldPrice?: number;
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
  material: string;
  pairedProductId?: string; // Matching shirt <-> bag in the same photo/set
}

export interface LookbookZone {
  id: string;
  productId: string;
  tag: string;
  // Percentage bounding box over the exact garment or bag (no ugly dots!)
  left: number;
  top: number;
  width: number;
  height: number;
}

export interface LookbookScene {
  id: string;
  title: string;
  location: string;
  caption: string;
  image: string;
  zones: LookbookZone[];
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
  userId?: string;
  customerName: string;
  phone: string;
  email: string;
  city: string;
  address: string;
  paymentMethod: 'card' | 'cod';
  status: OrderStatus;
  items: OrderItemSnapshot[];
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  notes?: string;
}

export interface CustomerUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  password: string;
  createdAt: string;
}

export interface StoreSettings {
  brandName: string;
  tagline: string;
  tiktokUrl: string;
  instagramUrl: string;
  tiktokVideoUrls: string[];
  phone: string;
  email: string;
  city: string;
  shippingFee: number;
  freeShippingThreshold: number;
  promoCode: string;
  promoDiscountPercent: number;
}
