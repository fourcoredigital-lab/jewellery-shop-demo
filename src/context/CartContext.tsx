import React, { createContext, useContext, useState, useEffect } from 'react';
import { CartItem, Product, GoldPurity, MetalColor } from '../types';

interface CartContextType {
  items: CartItem[];
  addToCart: (
    product: Product,
    options?: {
      purity?: GoldPurity;
      metalColor?: MetalColor;
      ringSize?: string;
      quantity?: number;
      engravedText?: string;
    }
  ) => void;
  removeFromCart: (index: number) => void;
  updateQuantity: (index: number, quantity: number) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  subtotal: number;
  discount: number;
  gst: number; // 3%
  shipping: number;
  total: number;
  appliedCoupon: string | null;
  couponDiscountPercent: number;
  applyCoupon: (code: string) => { success: boolean; message: string };
  removeCoupon: () => void;
  giftPackaging: boolean;
  setGiftPackaging: (val: boolean) => void;
  totalItemCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('svarna_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [couponDiscountPercent, setCouponDiscountPercent] = useState<number>(0);
  const [giftPackaging, setGiftPackaging] = useState<boolean>(true);

  useEffect(() => {
    try {
      localStorage.setItem('svarna_cart', JSON.stringify(items));
    } catch (e) {
      console.error('Failed to save cart to localStorage', e);
    }
  }, [items]);

  const addToCart = (
    product: Product,
    options?: {
      purity?: GoldPurity;
      metalColor?: MetalColor;
      ringSize?: string;
      quantity?: number;
      engravedText?: string;
    }
  ) => {
    const purity = options?.purity || product.purity;
    const metalColor = options?.metalColor || product.metalColor;
    const ringSize = options?.ringSize;
    const quantity = options?.quantity || 1;
    const engravedText = options?.engravedText;

    setItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) =>
          item.product.id === product.id &&
          item.selectedPurity === purity &&
          item.selectedMetalColor === metalColor &&
          item.selectedRingSize === ringSize &&
          item.engravedText === engravedText
      );

      if (existingIndex > -1) {
        const copy = [...prev];
        copy[existingIndex].quantity += quantity;
        return copy;
      }

      return [
        ...prev,
        {
          product,
          quantity,
          selectedPurity: purity,
          selectedMetalColor: metalColor,
          selectedRingSize: ringSize,
          engravedText,
        },
      ];
    });

    setIsCartOpen(true);
  };

  const removeFromCart = (index: number) => {
    setItems((prev) => prev.filter((_, i) => i !== index));
  };

  const updateQuantity = (index: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(index);
      return;
    }
    setItems((prev) => {
      const copy = [...prev];
      copy[index].quantity = quantity;
      return copy;
    });
  };

  const clearCart = () => {
    setItems([]);
    setAppliedCoupon(null);
    setCouponDiscountPercent(0);
  };

  const applyCoupon = (code: string) => {
    const upper = code.trim().toUpperCase();
    if (upper === 'ROYAL10') {
      setAppliedCoupon('ROYAL10');
      setCouponDiscountPercent(10);
      return { success: true, message: 'ROYAL10 applied! 10% Royal Heritage privilege applied.' };
    } else if (upper === 'BRIDAL5') {
      setAppliedCoupon('BRIDAL5');
      setCouponDiscountPercent(5);
      return { success: true, message: 'BRIDAL5 applied! 5% Bridal Suite discount applied.' };
    } else {
      return { success: false, message: 'Invalid or expired concierge coupon code.' };
    }
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    setCouponDiscountPercent(0);
  };

  const subtotal = items.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const discount = Math.round(subtotal * (couponDiscountPercent / 100));
  const discountedSubtotal = subtotal - discount;
  const gst = Math.round(discountedSubtotal * 0.03); // 3% Indian GST on Gold & Precious Jewellery
  const shipping = 0; // Complimentary Insured Armored Courier
  const total = discountedSubtotal + gst + shipping;
  const totalItemCount = items.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        isCartOpen,
        setIsCartOpen,
        subtotal,
        discount,
        gst,
        shipping,
        total,
        appliedCoupon,
        couponDiscountPercent,
        applyCoupon,
        removeCoupon,
        giftPackaging,
        setGiftPackaging,
        totalItemCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
