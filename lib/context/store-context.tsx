'use client';

import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import { toast } from 'sonner';
import type { CartItem, CurrencyConfig, Product } from '@/lib/types';
import { CURRENCIES } from '@/lib/data/navigation';

interface AddToCartOptions {
  openDrawer?: boolean;
}

interface StoreContextValue {
  cart: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addToCart: (product: Product, size?: string, quantity?: number, options?: AddToCartOptions) => void;
  updateQuantity: (key: string, quantity: number) => void;
  removeItem: (key: string) => void;
  clearCart: () => void;
  currency: CurrencyConfig;
  setCurrency: (currency: CurrencyConfig) => void;
  formatPrice: (eurAmount: number) => string;
  isSearchOpen: boolean;
  openSearch: () => void;
  closeSearch: () => void;
  isNewsletterOpen: boolean;
  openNewsletter: () => void;
  closeNewsletter: () => void;
  showNewsletterPill: boolean;
  dismissNewsletterPill: () => void;
  recentlyViewed: string[];
  trackRecentlyViewed: (handle: string) => void;
  allProducts: Product[];
}

const StoreContext = createContext<StoreContextValue | null>(null);

const CART_STORAGE_KEY = 'argstyle_cart_v1';
const RECENT_STORAGE_KEY = 'argstyle_recent_v1';
const CURRENCY_STORAGE_KEY = 'argstyle_currency_v1';

export function StoreProvider({
  children,
  initialProducts,
}: {
  children: React.ReactNode;
  initialProducts: Product[];
}) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isNewsletterOpen, setIsNewsletterOpen] = useState(false);
  const [showNewsletterPill, setShowNewsletterPill] = useState(true);
  const [currency, setCurrencyState] = useState<CurrencyConfig>(CURRENCIES[0]);
  const [recentlyViewed, setRecentlyViewed] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const savedCart = localStorage.getItem(CART_STORAGE_KEY);
      if (savedCart) {
        const parsed = JSON.parse(savedCart);
        if (Array.isArray(parsed)) setCart(parsed);
      }
      const savedRecent = localStorage.getItem(RECENT_STORAGE_KEY);
      if (savedRecent) {
        const parsedRecent = JSON.parse(savedRecent);
        if (Array.isArray(parsedRecent)) setRecentlyViewed(parsedRecent);
      }
      const savedCurrency = localStorage.getItem(CURRENCY_STORAGE_KEY);
      if (savedCurrency) {
        const found = CURRENCIES.find((c) => c.country === savedCurrency);
        if (found) setCurrencyState(found);
      }
    } catch {
      // Ignore storage read errors in restricted browsers
    }
    setHydrated(true);
  }, []);

  // Global Cmd+K / Ctrl+K shortcut for instant product search
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage write errors
    }
  }, [cart, hydrated]);

  const setCurrency = useCallback((next: CurrencyConfig) => {
    setCurrencyState(next);
    toast.success(`Currency updated to ${next.country} (${next.code})`);
    try {
      localStorage.setItem(CURRENCY_STORAGE_KEY, next.country);
    } catch {
      // Ignore
    }
  }, []);

  const formatPrice = useCallback(
    (eurAmount: number) => {
      const converted = eurAmount * currency.rate;
      if (currency.format === 'eu') {
        return `${currency.symbol}${converted.toFixed(2).replace('.', ',')}`;
      }
      if (currency.code === 'PKR') {
        return `${currency.symbol}${Math.round(converted).toLocaleString('en-US')}`;
      }
      return `${currency.symbol}${converted.toFixed(2)}`;
    },
    [currency]
  );

  const addToCart = useCallback(
    (product: Product, size?: string, quantity = 1, options?: AddToCartOptions) => {
      const chosenSize = size || product.sizes[0] || 'One Size';
      const matchedVariant =
        product.variants.find((v) => v.size === chosenSize) || product.variants[0];
      const variantId = matchedVariant?.id || product.id;
      const key = `${product.handle}__${chosenSize}`;

      setCart((prev) => {
        const existing = prev.find((item) => item.key === key);
        if (existing) {
          return prev.map((item) =>
            item.key === key ? { ...item, quantity: item.quantity + quantity } : item
          );
        }
        return [
          ...prev,
          {
            key,
            productId: product.id,
            variantId,
            handle: product.handle,
            title: product.title,
            size: chosenSize,
            color: product.colorName,
            price: matchedVariant?.price ?? product.price,
            image: product.images[0] || '/catalog/hero-1.jpg',
            quantity,
            isShopifyLive: product.isShopifyLive,
          },
        ];
      });

      const shouldOpenDrawer = options?.openDrawer ?? true;
      if (shouldOpenDrawer) {
        setIsCartOpen(true);
      } else {
        toast.success(`Added ${product.title}`, {
          description: `Size ${chosenSize} · Qty ${quantity}`,
          action: {
            label: 'View Bag',
            onClick: () => setIsCartOpen(true),
          },
        });
      }
    },
    []
  );

  const updateQuantity = useCallback((key: string, quantity: number) => {
    if (quantity <= 0) {
      setCart((prev) => prev.filter((item) => item.key !== key));
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.key === key ? { ...item, quantity } : item))
    );
  }, []);

  const removeItem = useCallback((key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
    toast('Item removed from bag');
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const trackRecentlyViewed = useCallback((handle: string) => {
    setRecentlyViewed((prev) => {
      const next = [handle, ...prev.filter((h) => h !== handle)].slice(0, 8);
      try {
        localStorage.setItem(RECENT_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore
      }
      return next;
    });
  }, []);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const cartSubtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart]
  );

  const value = useMemo<StoreContextValue>(
    () => ({
      cart,
      cartCount,
      cartSubtotal,
      isCartOpen,
      openCart: () => setIsCartOpen(true),
      closeCart: () => setIsCartOpen(false),
      addToCart,
      updateQuantity,
      removeItem,
      clearCart,
      currency,
      setCurrency,
      formatPrice,
      isSearchOpen,
      openSearch: () => setIsSearchOpen(true),
      closeSearch: () => setIsSearchOpen(false),
      isNewsletterOpen,
      openNewsletter: () => setIsNewsletterOpen(true),
      closeNewsletter: () => setIsNewsletterOpen(false),
      showNewsletterPill,
      dismissNewsletterPill: () => setShowNewsletterPill(false),
      recentlyViewed,
      trackRecentlyViewed,
      allProducts: initialProducts,
    }),
    [
      cart,
      cartCount,
      cartSubtotal,
      isCartOpen,
      addToCart,
      updateQuantity,
      removeItem,
      clearCart,
      currency,
      setCurrency,
      formatPrice,
      isSearchOpen,
      isNewsletterOpen,
      showNewsletterPill,
      recentlyViewed,
      trackRecentlyViewed,
      initialProducts,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside StoreProvider');
  }
  return ctx;
}
