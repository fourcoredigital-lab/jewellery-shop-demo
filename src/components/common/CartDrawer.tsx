import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, Plus, Minus, ShieldCheck, Gift, ArrowRight, Sparkles } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useCurrency } from '../../context/CurrencyContext';
import { Link } from 'react-router-dom';

export const CartDrawer: React.FC = () => {
  const {
    items,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    updateQuantity,
    subtotal,
    discount,
    gst,
    total,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
    giftPackaging,
    setGiftPackaging,
    totalItemCount,
  } = useCart();

  const { formatPrice } = useCurrency();
  const [couponInput, setCouponInput] = useState('');
  const [couponMsg, setCouponMsg] = useState<{ text: string; error?: boolean } | null>(null);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    const result = applyCoupon(couponInput);
    setCouponMsg({ text: result.message, error: !result.success });
    if (result.success) {
      setCouponInput('');
    }
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
          />

          {/* Drawer Container */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed inset-y-0 right-0 flex max-w-full pl-10"
          >
            <div className="w-screen max-w-md bg-obsidian-900 border-l border-gold-500/20 text-pearl-100 flex flex-col shadow-2xl">
              {/* Header */}
              <div className="px-6 py-5 border-b border-gold-500/15 flex items-center justify-between bg-obsidian-950/80">
                <div>
                  <h2 className="font-cinzel text-lg tracking-widest text-gold-300">
                    SHOPPING BAG
                  </h2>
                  <p className="text-xs text-stone-400 font-sans">
                    {totalItemCount} {totalItemCount === 1 ? 'Heirloom Piece' : 'Heirloom Pieces'}
                  </p>
                </div>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="p-2 text-stone-400 hover:text-gold-300 transition-colors rounded-full hover:bg-gold-500/10"
                  aria-label="Close cart"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Items List */}
              <div className="flex-1 overflow-y-auto px-6 py-4 space-y-5">
                {items.length === 0 ? (
                  <div className="py-16 text-center space-y-4">
                    <div className="w-16 h-16 mx-auto rounded-full bg-gold-500/10 border border-gold-500/20 flex items-center justify-center text-gold-400">
                      <Sparkles className="w-7 h-7" />
                    </div>
                    <p className="font-editorial text-2xl text-pearl-200 italic">
                      Your jewellery chest is empty
                    </p>
                    <p className="text-xs text-stone-400 max-w-xs mx-auto">
                      Explore our royal collections of handcrafted 22K gold, polki, and solitaire diamonds.
                    </p>
                    <button
                      onClick={() => setIsCartOpen(false)}
                      className="mt-4 px-6 py-2.5 border border-gold-400 text-gold-300 text-xs font-cinzel tracking-widest hover:bg-gold-400 hover:text-obsidian-950 transition-all uppercase"
                    >
                      <Link to="/catalog">Discover Jewels</Link>
                    </button>
                  </div>
                ) : (
                  items.map((item, idx) => (
                    <div
                      key={`${item.product.id}-${item.selectedPurity}-${item.selectedMetalColor}-${idx}`}
                      className="flex gap-4 pb-4 border-b border-gold-500/10 group"
                    >
                      {/* Product Thumbnail */}
                      <Link
                        to={`/product/${item.product.slug}`}
                        onClick={() => setIsCartOpen(false)}
                        className="relative w-20 h-24 overflow-hidden rounded bg-obsidian-950 border border-gold-500/20 flex-shrink-0"
                      >
                        <img
                          src={item.product.images[0]}
                          alt={item.product.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </Link>

                      {/* Product Info */}
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-start gap-2">
                            <Link
                              to={`/product/${item.product.slug}`}
                              onClick={() => setIsCartOpen(false)}
                              className="font-editorial text-base text-pearl-100 hover:text-gold-300 transition-colors line-clamp-1 leading-snug"
                            >
                              {item.product.title}
                            </Link>
                            <button
                              onClick={() => removeFromCart(idx)}
                              className="text-stone-500 hover:text-red-400 transition-colors p-1"
                              title="Remove item"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                          <div className="flex items-center gap-2 text-[11px] text-stone-400 mt-1">
                            <span className="text-gold-400 font-semibold">{item.selectedPurity}</span>
                            <span>•</span>
                            <span>{item.selectedMetalColor}</span>
                            {item.selectedRingSize && (
                              <>
                                <span>•</span>
                                <span>Size: {item.selectedRingSize}</span>
                              </>
                            )}
                          </div>
                          {item.engravedText && (
                            <p className="text-[10px] text-amber-300/80 italic mt-0.5">
                              Engraving: "{item.engravedText}"
                            </p>
                          )}
                        </div>

                        {/* Quantity and Price */}
                        <div className="flex items-center justify-between mt-3">
                          <div className="flex items-center border border-gold-500/20 rounded bg-obsidian-950">
                            <button
                              onClick={() => updateQuantity(idx, item.quantity - 1)}
                              className="p-1 hover:text-gold-300 text-stone-400 transition-colors"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="px-2 text-xs font-semibold text-pearl-100">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(idx, item.quantity + 1)}
                              className="p-1 hover:text-gold-300 text-stone-400 transition-colors"
                              aria-label="Increase quantity"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-cinzel text-gold-300 font-semibold">
                              {formatPrice(item.product.price * item.quantity)}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Drawer Footer if items exist */}
              {items.length > 0 && (
                <div className="p-6 bg-obsidian-950/95 border-t border-gold-500/15 space-y-4">
                  {/* Complimentary Velvet Box Toggle */}
                  <div
                    onClick={() => setGiftPackaging(!giftPackaging)}
                    className="flex items-center justify-between p-2.5 rounded bg-gold-500/5 border border-gold-500/15 cursor-pointer hover:bg-gold-500/10 transition-colors"
                  >
                    <div className="flex items-center gap-2.5">
                      <Gift className="w-4 h-4 text-gold-400" />
                      <div className="text-xs">
                        <span className="text-pearl-200 font-medium">Bespoke Velvet Gift Packaging</span>
                        <p className="text-[10px] text-stone-400">Royal suede case, wax seal & ribbon</p>
                      </div>
                    </div>
                    <span className="text-[11px] font-cinzel text-gold-300 font-semibold">
                      COMPLIMENTARY
                    </span>
                  </div>

                  {/* Coupon Input */}
                  <form onSubmit={handleApplyCoupon} className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Concierge Code (e.g. ROYAL10)"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      className="flex-1 bg-obsidian-900 border border-gold-500/20 px-3 py-2 text-xs rounded text-pearl-100 placeholder-stone-500 focus:outline-none focus:border-gold-400"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 border border-gold-400 text-gold-300 text-xs font-cinzel tracking-wider hover:bg-gold-400 hover:text-obsidian-950 transition-colors"
                    >
                      APPLY
                    </button>
                  </form>
                  {appliedCoupon && (
                    <div className="flex items-center justify-between text-xs text-gold-400 bg-gold-500/10 px-3 py-1.5 rounded border border-gold-500/20">
                      <span>Applied: <strong>{appliedCoupon}</strong></span>
                      <button
                        onClick={removeCoupon}
                        className="text-stone-400 hover:text-red-400 text-[11px] underline ml-2"
                      >
                        Remove
                      </button>
                    </div>
                  )}
                  {couponMsg && !appliedCoupon && (
                    <p className={`text-xs ${couponMsg.error ? 'text-red-400' : 'text-emerald-400'}`}>
                      {couponMsg.text}
                    </p>
                  )}

                  {/* Pricing Breakdown */}
                  <div className="space-y-1.5 text-xs text-stone-300 border-t border-gold-500/10 pt-3">
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span>{formatPrice(subtotal)}</span>
                    </div>
                    {discount > 0 && (
                      <div className="flex justify-between text-gold-400">
                        <span>Heritage Privilege Discount</span>
                        <span>-{formatPrice(discount)}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span className="flex items-center gap-1">
                        GST (Precious Jewellery 3%)
                      </span>
                      <span>{formatPrice(gst)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="flex items-center gap-1">
                        <ShieldCheck className="w-3.5 h-3.5 text-gold-400" />
                        Insured Armored Courier
                      </span>
                      <span className="text-gold-300 font-cinzel">FREE</span>
                    </div>
                    <div className="flex justify-between text-base font-cinzel font-bold text-pearl-100 pt-2 border-t border-gold-500/20">
                      <span>Total Heirloom Value</span>
                      <span className="text-gold-300">{formatPrice(total)}</span>
                    </div>
                  </div>

                  {/* CTA Buttons */}
                  <div className="grid grid-cols-2 gap-3 pt-2">
                    <Link
                      to="/cart"
                      onClick={() => setIsCartOpen(false)}
                      className="w-full py-3 text-center border border-gold-500/40 text-pearl-200 text-xs font-cinzel tracking-widest hover:border-gold-400 transition-colors uppercase"
                    >
                      View Bag
                    </Link>
                    <Link
                      to="/checkout"
                      onClick={() => setIsCartOpen(false)}
                      className="w-full py-3 text-center bg-gold-metallic text-obsidian-950 font-cinzel font-bold text-xs tracking-widest hover:brightness-110 transition-all uppercase flex items-center justify-center gap-1 shadow-[0_0_20px_rgba(212,175,55,0.25)]"
                    >
                      Checkout <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
