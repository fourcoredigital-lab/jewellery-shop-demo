import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, ShieldCheck, Gift, ArrowRight, Sparkles, Heart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useCurrency } from '../context/CurrencyContext';

export const CartPage: React.FC = () => {
  const {
    items,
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

  const { addToWishlist } = useWishlist();
  const { formatPrice } = useCurrency();
  const [couponCode, setCouponCode] = useState('');
  const [couponMsg, setCouponMsg] = useState<{ text: string; error?: boolean } | null>(null);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponCode.trim()) return;
    const res = applyCoupon(couponCode);
    setCouponMsg({ text: res.message, error: !res.success });
    if (res.success) setCouponCode('');
  };

  const handleMoveToWishlist = (idx: number) => {
    const item = items[idx];
    addToWishlist(item.product);
    removeFromCart(idx);
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-obsidian-950 text-pearl-100 pt-32 pb-24 flex items-center justify-center">
        <div className="max-w-md mx-auto px-6 text-center space-y-6">
          <div className="w-20 h-20 mx-auto rounded-full bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-400">
            <Sparkles className="w-8 h-8" />
          </div>
          <h1 className="font-editorial text-4xl text-pearl-100">
            Your Shopping Bag is Empty
          </h1>
          <p className="text-xs text-stone-400 font-light leading-relaxed">
            Your private jewellery chest awaits royal heirlooms. Discover our 22K temple gold necklaces, GIA-certified solitaire diamonds, and handcrafted polki sets.
          </p>
          <Link
            to="/catalog"
            className="inline-block px-8 py-3.5 bg-gold-metallic text-obsidian-950 font-cinzel font-bold text-xs tracking-widest uppercase rounded-sm hover:brightness-110 transition-all shadow-[0_0_20px_rgba(212,175,55,0.25)]"
          >
            Explore Royal Vault
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-obsidian-950 text-pearl-100 pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Page Title */}
        <div className="border-b border-gold-500/20 pb-6 mb-10">
          <span className="text-xs font-cinzel tracking-[0.3em] text-gold-400 uppercase">
            YOUR PERSONAL SELECTION
          </span>
          <h1 className="font-editorial text-4xl sm:text-5xl text-pearl-100 font-light mt-1">
            Shopping Bag ({totalItemCount} {totalItemCount === 1 ? 'Heirloom' : 'Heirlooms'})
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column: Items List (8 cols) */}
          <div className="lg:col-span-8 space-y-6">
            {items.map((item, idx) => (
              <div
                key={`${item.product.id}-${item.selectedPurity}-${item.selectedMetalColor}-${idx}`}
                className="p-6 rounded-sm bg-obsidian-900/40 border border-gold-500/15 flex flex-col sm:flex-row gap-6 items-start justify-between"
              >
                {/* Thumbnail */}
                <Link
                  to={`/product/${item.product.slug}`}
                  className="w-28 h-32 rounded-sm overflow-hidden bg-obsidian-950 border border-gold-500/20 flex-shrink-0"
                >
                  <img
                    src={item.product.images[0]}
                    alt={item.product.title}
                    className="w-full h-full object-cover"
                  />
                </Link>

                {/* Info */}
                <div className="flex-1 space-y-2">
                  <div className="flex justify-between">
                    <div>
                      <span className="text-[10px] font-cinzel text-gold-400 uppercase">
                        {item.product.collection}
                      </span>
                      <Link
                        to={`/product/${item.product.slug}`}
                        className="font-editorial text-2xl text-pearl-100 hover:text-gold-200 transition-colors block leading-snug"
                      >
                        {item.product.title}
                      </Link>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-xs text-stone-400 pt-1">
                    <span className="text-gold-300 font-semibold font-cinzel">
                      {item.selectedPurity} Gold
                    </span>
                    <span>•</span>
                    <span>{item.selectedMetalColor}</span>
                    {item.selectedRingSize && (
                      <>
                        <span>•</span>
                        <span>Size: {item.selectedRingSize}</span>
                      </>
                    )}
                    <span>•</span>
                    <span>Weight: {item.product.grossWeight}</span>
                  </div>

                  {item.engravedText && (
                    <p className="text-xs text-amber-300/80 italic">
                      Laser Inscription: "{item.engravedText}"
                    </p>
                  )}

                  {/* Quantity & Actions */}
                  <div className="flex items-center gap-6 pt-4">
                    <div className="flex items-center border border-gold-500/20 rounded bg-obsidian-950">
                      <button
                        onClick={() => updateQuantity(idx, item.quantity - 1)}
                        className="p-1.5 hover:text-gold-300 text-stone-400 transition-colors"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="px-3 text-xs font-semibold text-pearl-100">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(idx, item.quantity + 1)}
                        className="p-1.5 hover:text-gold-300 text-stone-400 transition-colors"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>

                    <button
                      onClick={() => handleMoveToWishlist(idx)}
                      className="text-xs text-stone-400 hover:text-gold-300 flex items-center gap-1 transition-colors"
                    >
                      <Heart className="w-3.5 h-3.5" /> Move to Wishlist
                    </button>

                    <button
                      onClick={() => removeFromCart(idx)}
                      className="text-xs text-stone-500 hover:text-red-400 flex items-center gap-1 transition-colors ml-auto"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Remove
                    </button>
                  </div>
                </div>

                {/* Price */}
                <div className="text-right sm:self-center">
                  <span className="font-cinzel text-xl font-bold text-gold-300">
                    {formatPrice(item.product.price * item.quantity)}
                  </span>
                  <span className="text-[10px] text-stone-500 block font-cinzel">
                    {formatPrice(item.product.price)} each
                  </span>
                </div>
              </div>
            ))}

            {/* Packaging Assurance Card */}
            <div
              onClick={() => setGiftPackaging(!giftPackaging)}
              className="p-4 rounded-sm bg-obsidian-900/30 border border-gold-500/20 cursor-pointer flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <Gift className="w-5 h-5 text-gold-400" />
                <div>
                  <h4 className="font-cinzel text-xs text-pearl-100 font-semibold">
                    Signature SVARNA Velvet Gift Packaging
                  </h4>
                  <p className="text-[11px] text-stone-400">
                    Burgundy suede jewelry case, wax-sealed authenticity certificate, and gift ribbon.
                  </p>
                </div>
              </div>
              <span className="text-xs font-cinzel text-gold-300 font-bold">
                COMPLIMENTARY
              </span>
            </div>
          </div>

          {/* Right Column: Order Summary (4 cols) */}
          <div className="lg:col-span-4">
            <div className="p-8 rounded-sm bg-obsidian-900/60 border border-gold-500/25 space-y-6 sticky top-28 shadow-2xl">
              <h2 className="font-cinzel text-sm tracking-widest text-gold-300 font-bold uppercase border-b border-gold-500/20 pb-3">
                Summary of Heirlooms
              </h2>

              {/* Coupon Code Input */}
              <form onSubmit={handleApplyCoupon} className="space-y-2">
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Coupon (e.g. ROYAL10)"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    className="flex-1 bg-obsidian-950 border border-gold-500/25 px-3 py-2 text-xs text-pearl-100 placeholder-stone-600 rounded-sm focus:outline-none focus:border-gold-400"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 border border-gold-400 text-gold-300 text-xs font-cinzel tracking-wider uppercase hover:bg-gold-400 hover:text-obsidian-950 transition-colors"
                  >
                    Apply
                  </button>
                </div>
                {appliedCoupon && (
                  <div className="flex items-center justify-between text-xs text-gold-400 bg-gold-500/10 px-3 py-1.5 rounded border border-gold-500/20">
                    <span>Applied: <strong>{appliedCoupon}</strong></span>
                    <button
                      onClick={removeCoupon}
                      className="text-stone-400 hover:text-red-400 text-[11px] underline"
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
              </form>

              {/* Pricing breakdown */}
              <div className="space-y-3 text-xs text-stone-300 border-t border-gold-500/15 pt-4">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-gold-400">
                    <span>Privilege Discount</span>
                    <span>-{formatPrice(discount)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>GST (3% on Precious Jewellery)</span>
                  <span>{formatPrice(gst)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-gold-400" />
                    Insured Armored Courier
                  </span>
                  <span className="text-gold-300 font-cinzel font-semibold">FREE</span>
                </div>
                <div className="flex justify-between text-lg font-cinzel font-bold text-pearl-100 pt-3 border-t border-gold-500/20">
                  <span>Total Due</span>
                  <span className="text-gold-300">{formatPrice(total)}</span>
                </div>
              </div>

              {/* Checkout Button */}
              <Link
                to="/checkout"
                className="w-full py-4 bg-gold-metallic text-obsidian-950 font-cinzel font-bold text-xs tracking-widest uppercase hover:brightness-110 transition-all flex items-center justify-center gap-2 rounded-sm shadow-[0_0_20px_rgba(212,175,55,0.25)]"
              >
                Proceed to Checkout <ArrowRight className="w-4 h-4" />
              </Link>

              <div className="text-[11px] text-stone-400 text-center space-y-1 pt-2">
                <p>🔒 256-bit Encrypted SSL Checkout</p>
                <p>🛡️ 100% Insured transit with armored signature delivery</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
