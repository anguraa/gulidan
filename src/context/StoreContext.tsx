import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  CartItem,
  CustomerUser,
  LookbookScene,
  Order,
  OrderStatus,
  Product,
  StoreSettings,
} from '../types/store';
import {
  INITIAL_LOOKBOOK,
  INITIAL_ORDERS,
  INITIAL_PRODUCTS,
  INITIAL_SETTINGS,
} from '../data/initialData';

interface ToastMessage {
  id: string;
  text: string;
  type?: 'success' | 'info';
}

interface StoreContextValue {
  products: Product[];
  lookbook: LookbookScene[];
  cart: CartItem[];
  wishlist: string[];
  orders: Order[];
  settings: StoreSettings;
  currentUser: CustomerUser | null;
  isCartOpen: boolean;
  isCheckoutOpen: boolean;
  isAdminOpen: boolean;
  isAuthOpen: boolean;
  selectedProduct: Product | null;
  toasts: ToastMessage[];
  setIsCartOpen: (open: boolean) => void;
  setIsCheckoutOpen: (open: boolean) => void;
  setIsAdminOpen: (open: boolean) => void;
  setIsAuthOpen: (open: boolean) => void;
  setSelectedProduct: (product: Product | null) => void;
  addToCart: (productId: string, size: string, quantity?: number) => void;
  updateCartQty: (productId: string, size: string, delta: number) => void;
  removeFromCart: (productId: string, size: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  addProduct: (product: Omit<Product, 'id'>) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (id: string) => void;
  placeOrder: (orderData: Omit<Order, 'id' | 'createdAt' | 'status'>) => Order;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  updateSettings: (next: StoreSettings) => void;
  resetDemoData: () => void;
  showToast: (text: string, type?: 'success' | 'info') => void;
  registerUser: (data: {
    name: string;
    email: string;
    phone: string;
    password: string;
  }) => { ok: boolean; error?: string };
  loginUser: (email: string, password: string) => { ok: boolean; error?: string };
  logoutUser: () => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const STORAGE_KEYS = {
  products: 'gulidan_products_v2',
  cart: 'gulidan_cart_v2',
  wishlist: 'gulidan_wishlist_v2',
  orders: 'gulidan_orders_v2',
  settings: 'gulidan_settings_v2',
  users: 'gulidan_users_v2',
  currentUser: 'gulidan_current_user_v2',
};

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>(() =>
    loadFromStorage(STORAGE_KEYS.products, INITIAL_PRODUCTS)
  );
  const [lookbook] = useState<LookbookScene[]>(INITIAL_LOOKBOOK);
  const [cart, setCart] = useState<CartItem[]>(() =>
    loadFromStorage(STORAGE_KEYS.cart, [])
  );
  const [wishlist, setWishlist] = useState<string[]>(() =>
    loadFromStorage(STORAGE_KEYS.wishlist, [])
  );
  const [orders, setOrders] = useState<Order[]>(() =>
    loadFromStorage(STORAGE_KEYS.orders, INITIAL_ORDERS)
  );
  const [settings, setSettings] = useState<StoreSettings>(() =>
    loadFromStorage(STORAGE_KEYS.settings, INITIAL_SETTINGS)
  );
  const [users, setUsers] = useState<CustomerUser[]>(() =>
    loadFromStorage(STORAGE_KEYS.users, [])
  );
  const [currentUser, setCurrentUser] = useState<CustomerUser | null>(() =>
    loadFromStorage(STORAGE_KEYS.currentUser, null)
  );

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.products, JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.users, JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.currentUser, JSON.stringify(currentUser));
  }, [currentUser]);

  const showToast = (text: string, type: 'success' | 'info' = 'success') => {
    const id = `${Date.now()}-${Math.random()}`;
    setToasts((prev) => [...prev, { id, text, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  };

  const addToCart = (productId: string, size: string, quantity = 1) => {
    const product = products.find((p) => p.id === productId);
    if (!product) return;

    setCart((prev) => {
      const existing = prev.find((i) => i.productId === productId && i.size === size);
      if (existing) {
        return prev.map((i) =>
          i.productId === productId && i.size === size
            ? { ...i, quantity: i.quantity + quantity }
            : i
        );
      }
      return [...prev, { productId, size, quantity }];
    });
    showToast(`„${product.name}“ დაემატა კალათაში`);
  };

  const updateCartQty = (productId: string, size: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.productId === productId && item.size === size
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (productId: string, size: string) => {
    setCart((prev) => prev.filter((i) => !(i.productId === productId && i.size === size)));
  };

  const clearCart = () => setCart([]);

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        showToast('ამოიშალა რჩეულებიდან', 'info');
        return prev.filter((id) => id !== productId);
      }
      showToast('დაემატა რჩეულებში ♥');
      return [...prev, productId];
    });
  };

  const registerUser = (data: {
    name: string;
    email: string;
    phone: string;
    password: string;
  }) => {
    const emailNorm = data.email.trim().toLowerCase();
    if (users.some((u) => u.email.toLowerCase() === emailNorm)) {
      return { ok: false, error: 'ეს ელ. ფოსტა უკვე დარეგისტრირებულია.' };
    }
    const newUser: CustomerUser = {
      id: `usr-${Date.now()}`,
      name: data.name.trim(),
      email: emailNorm,
      phone: data.phone.trim(),
      password: data.password,
      createdAt: new Date().toISOString(),
    };
    setUsers((prev) => [...prev, newUser]);
    setCurrentUser(newUser);
    showToast(`კეთილი იყოს შენი მობრძანება, ${newUser.name} ♥`);
    return { ok: true };
  };

  const loginUser = (email: string, password: string) => {
    const emailNorm = email.trim().toLowerCase();
    const found = users.find(
      (u) => u.email.toLowerCase() === emailNorm && u.password === password
    );
    if (!found) {
      return { ok: false, error: 'ელ. ფოსტა ან პაროლი არასწორია.' };
    }
    setCurrentUser(found);
    showToast(`გამარჯობა, ${found.name} ♥`);
    return { ok: true };
  };

  const logoutUser = () => {
    setCurrentUser(null);
    showToast('გახვედი ანგარიშიდან', 'info');
  };

  const addProduct = (productData: Omit<Product, 'id'>) => {
    const newProduct: Product = {
      ...productData,
      id: `prod-${Date.now()}`,
    };
    setProducts((prev) => [newProduct, ...prev]);
    showToast(`ახალი პროდუქტი „${newProduct.name}“ დაემატა`);
  };

  const updateProduct = (updated: Product) => {
    setProducts((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
    showToast(`„${updated.name}“ განახლდა`);
  };

  const deleteProduct = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    setCart((prev) => prev.filter((c) => c.productId !== id));
    showToast('პროდუქტი წაიშალა', 'info');
  };

  const placeOrder = (orderData: Omit<Order, 'id' | 'createdAt' | 'status'>): Order => {
    const orderNumber = Math.floor(1050 + Math.random() * 8900);
    const newOrder: Order = {
      ...orderData,
      id: `GLD-2026-${orderNumber}`,
      userId: currentUser?.id,
      createdAt: new Date().toISOString(),
      status: 'new',
    };
    setOrders((prev) => [newOrder, ...prev]);

    setProducts((prev) =>
      prev.map((prod) => {
        const orderedQty = orderData.items
          .filter((i) => i.productId === prod.id)
          .reduce((sum, i) => sum + i.quantity, 0);
        if (orderedQty > 0) {
          return { ...prod, stock: Math.max(0, prod.stock - orderedQty) };
        }
        return prod;
      })
    );

    clearCart();
    return newOrder;
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status } : o))
    );
    showToast(`შეკვეთა #${orderId} განახლდა`);
  };

  const updateSettings = (next: StoreSettings) => {
    setSettings(next);
    showToast('მაღაზიის პარამეტრები შენახულია');
  };

  const resetDemoData = () => {
    setProducts(INITIAL_PRODUCTS);
    setOrders(INITIAL_ORDERS);
    setSettings(INITIAL_SETTINGS);
    setCart([]);
    setWishlist([]);
    showToast('საწყისი მონაცემები აღდგა', 'info');
  };

  return (
    <StoreContext.Provider
      value={{
        products,
        lookbook,
        cart,
        wishlist,
        orders,
        settings,
        currentUser,
        isCartOpen,
        isCheckoutOpen,
        isAdminOpen,
        isAuthOpen,
        selectedProduct,
        toasts,
        setIsCartOpen,
        setIsCheckoutOpen,
        setIsAdminOpen,
        setIsAuthOpen,
        setSelectedProduct,
        addToCart,
        updateCartQty,
        removeFromCart,
        clearCart,
        toggleWishlist,
        addProduct,
        updateProduct,
        deleteProduct,
        placeOrder,
        updateOrderStatus,
        updateSettings,
        resetDemoData,
        showToast,
        registerUser,
        loginUser,
        logoutUser,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
