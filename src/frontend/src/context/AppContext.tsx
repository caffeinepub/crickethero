import type React from "react";
import { createContext, useContext, useEffect, useState } from "react";
import type { Product } from "../data/products";

// Cart
export interface CartItem {
  product: Product;
  quantity: number;
}

interface CartContextType {
  cartItems: CartItem[];
  addToCart: (product: Product, qty?: number) => void;
  removeFromCart: (productId: number) => void;
  updateQuantity: (productId: number, qty: number) => void;
  clearCart: () => void;
  cartCount: number;
  cartTotal: number;
}

// Wishlist
interface WishlistContextType {
  wishlistIds: number[];
  toggleWishlist: (productId: number) => void;
  isWishlisted: (productId: number) => boolean;
}

// Auth
export interface AuthUser {
  name: string;
  email: string;
  password: string;
}

interface AuthContextType {
  user: AuthUser | null;
  login: (email: string, password: string) => boolean;
  signup: (name: string, email: string, password: string) => boolean;
  logout: () => void;
  isAdmin: boolean;
}

// Create Contexts
const CartContext = createContext<CartContextType | null>(null);
const WishlistContext = createContext<WishlistContextType | null>(null);
const AuthContext = createContext<AuthContextType | null>(null);

// Provider
export function AppProvider({ children }: { children: React.ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const stored = localStorage.getItem("cricketHeroCart");
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const [wishlistIds, setWishlistIds] = useState<number[]>(() => {
    try {
      const stored = localStorage.getItem("cricketHeroWishlist");
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const [user, setUser] = useState<AuthUser | null>(() => {
    try {
      const stored = localStorage.getItem("cricketHeroUser");
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    localStorage.setItem("cricketHeroCart", JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem("cricketHeroWishlist", JSON.stringify(wishlistIds));
  }, [wishlistIds]);

  useEffect(() => {
    if (user) {
      localStorage.setItem("cricketHeroUser", JSON.stringify(user));
    } else {
      localStorage.removeItem("cricketHeroUser");
    }
  }, [user]);

  // Cart functions
  const addToCart = (product: Product, qty = 1) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + qty }
            : item,
        );
      }
      return [...prev, { product, quantity: qty }];
    });
  };

  const removeFromCart = (productId: number) => {
    setCartItems((prev) =>
      prev.filter((item) => item.product.id !== productId),
    );
  };

  const updateQuantity = (productId: number, qty: number) => {
    if (qty <= 0) {
      removeFromCart(productId);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity: qty } : item,
      ),
    );
  };

  const clearCart = () => setCartItems([]);

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cartItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );

  // Wishlist functions
  const toggleWishlist = (productId: number) => {
    setWishlistIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId],
    );
  };

  const isWishlisted = (productId: number) => wishlistIds.includes(productId);

  // Auth functions
  const login = (email: string, password: string): boolean => {
    const stored = localStorage.getItem(`cricketHeroUserData_${email}`);
    if (stored) {
      const userData: AuthUser = JSON.parse(stored);
      if (userData.password === password) {
        setUser(userData);
        return true;
      }
    }
    // Admin shortcut
    if (email.includes("admin") && password === "admin123") {
      const adminUser: AuthUser = { name: "Admin", email, password };
      setUser(adminUser);
      return true;
    }
    return false;
  };

  const signup = (name: string, email: string, password: string): boolean => {
    const newUser: AuthUser = { name, email, password };
    localStorage.setItem(
      `cricketHeroUserData_${email}`,
      JSON.stringify(newUser),
    );
    setUser(newUser);
    return true;
  };

  const logout = () => setUser(null);

  const isAdmin = !!user?.email.includes("admin");

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, isAdmin }}>
      <CartContext.Provider
        value={{
          cartItems,
          addToCart,
          removeFromCart,
          updateQuantity,
          clearCart,
          cartCount,
          cartTotal,
        }}
      >
        <WishlistContext.Provider
          value={{ wishlistIds, toggleWishlist, isWishlisted }}
        >
          {children}
        </WishlistContext.Provider>
      </CartContext.Provider>
    </AuthContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within AppProvider");
  return ctx;
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error("useWishlist must be used within AppProvider");
  return ctx;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AppProvider");
  return ctx;
}
