import { create } from "zustand";
import { Product } from "@/data/products";

interface CartItem {
  product: Product;
  quantity: number;
  size: string;
  color?: string;
}

interface StoreState {
  cart: CartItem[];
  wishlist: string[];
  recentlyViewed: string[];
  addToCart: (product: Product, size: string, color?: string) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  addToRecentlyViewed: (productId: string) => void;
  cartTotal: () => number;
  cartCount: () => number;
  coupon: string | null;
  applyCoupon: (code: string) => boolean;
  removeCoupon: () => void;
  discount: () => number;
}

export const useStore = create<StoreState>((set, get) => ({
  cart: [],
  wishlist: [],
  recentlyViewed: [],
  coupon: null,

  addToCart: (product, size, color) => {
    set((state) => {
      const existing = state.cart.find(
        (item) => item.product.id === product.id && item.size === size
      );
      if (existing) {
        return {
          cart: state.cart.map((item) =>
            item.product.id === product.id && item.size === size
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ),
        };
      }
      return { cart: [...state.cart, { product, quantity: 1, size, color }] };
    });
  },

  removeFromCart: (productId) => {
    set((state) => ({
      cart: state.cart.filter((item) => item.product.id !== productId),
    }));
  },

  updateQuantity: (productId, quantity) => {
    if (quantity <= 0) {
      get().removeFromCart(productId);
      return;
    }
    set((state) => ({
      cart: state.cart.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      ),
    }));
  },

  clearCart: () => set({ cart: [], coupon: null }),

  toggleWishlist: (productId) => {
    set((state) => ({
      wishlist: state.wishlist.includes(productId)
        ? state.wishlist.filter((id) => id !== productId)
        : [...state.wishlist, productId],
    }));
  },

  isInWishlist: (productId) => get().wishlist.includes(productId),

  addToRecentlyViewed: (productId) => {
    set((state) => {
      const filtered = state.recentlyViewed.filter((id) => id !== productId);
      return { recentlyViewed: [productId, ...filtered].slice(0, 20) };
    });
  },

  cartTotal: () =>
    get().cart.reduce(
      (total, item) => total + item.product.price * item.quantity,
      0
    ),

  cartCount: () =>
    get().cart.reduce((count, item) => count + item.quantity, 0),

  applyCoupon: (code) => {
    if (code.toUpperCase() === "SHIVAM10") {
      set({ coupon: "SHIVAM10" });
      return true;
    }
    return false;
  },

  removeCoupon: () => set({ coupon: null }),

  discount: () => {
    const state = get();
    if (state.coupon === "SHIVAM10") {
      return Math.round(state.cartTotal() * 0.1);
    }
    return 0;
  },
}));
