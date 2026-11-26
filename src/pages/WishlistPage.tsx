import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Trash2, ArrowRight, Sparkles } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { useCurrency } from '../context/CurrencyContext';

export const WishlistPage: React.FC = () => {
  const { wishlist, removeFromWishlist, clearWishlist } = useWishlist();
  const { addToCart } = useCart();
  const { formatPrice } = useCurrency();

  const handleMoveToBag = (product: any) => {
    addToCart(product);
    removeFromWishlist(product.id);
  };

  if (wishlist.length === 0) {
    return (
      <div className="min-h-screen bg-obsidian-950 text-pearl-100 pt-32 pb-24 flex items-center justify-center">
        <div className="max-w-md mx-auto px-6 text-center space-y-6">
          <div className="w-20 h-20 mx-auto rounded-full bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-400">
            <Heart className="w-8 h-8" />
          </div>
          <h1 className="font-editorial text-4xl text-pearl-100">
            Your Wishlist is Empty
          </h1>
          <p className="text-xs text-stone-400 font-light leading-relaxed">
            Curate your personal collection of royal heirlooms. Save diamond solitaires, ancestral polki sets, and handcrafted 22K gold creations for your upcoming celebrations.
          </p>
          <Link
            to="/catalog"
            className="inline-block px-8 py-3.5 bg-gold-metallic text-obsidian-950 font-cinzel font-bold text-xs tracking-widest uppercase rounded-sm hover:brightness-110 transition-all shadow-[0_0_20px_rgba(212,175,55,0.25)]"
          >
            Discover Jewellery
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-obsidian-950 text-pearl-100 pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-gold-500/20 pb-6 mb-10 gap-4">
          <div>
            <span className="text-xs font-cinzel tracking-[0.3em] text-gold-400 uppercase">
              PRIVATE VAULT
            </span>
            <h1 className="font-editorial text-4xl sm:text-5xl text-pearl-100 font-light mt-1">
              Saved Heirlooms ({wishlist.length})
            </h1>
          </div>
          <button
            onClick={clearWishlist}
            className="text-xs text-stone-400 hover:text-red-400 font-cinzel underline underline-offset-4"
          >
            Clear Entire Wishlist
          </button>
        </div>

        {/* Wishlist Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {wishlist.map((product) => (
            <div
              key={product.id}
              className="group bg-obsidian-900/50 border border-gold-500/15 rounded-sm p-4 hover:border-gold-400/60 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-square rounded-sm overflow-hidden bg-obsidian-950 mb-3">
                  <Link to={`/product/${product.slug}`}>
                    <img
                      src={product.images[0]}
                      alt={product.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </Link>
                  <button
                    onClick={() => removeFromWishlist(product.id)}
                    className="absolute top-2.5 right-2.5 p-1.5 rounded-full bg-obsidian-950/80 text-stone-400 hover:text-red-400 transition-colors"
                    title="Remove from Wishlist"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                  <div className="absolute top-2.5 left-2.5 bg-obsidian-950/80 px-2 py-0.5 border border-gold-500/20 text-[9px] font-cinzel text-gold-300">
                    {product.purity}
                  </div>
                </div>

                <span className="text-[10px] font-cinzel text-gold-400 uppercase">
                  {product.category}
                </span>
                <Link
                  to={`/product/${product.slug}`}
                  className="font-editorial text-xl text-pearl-100 group-hover:text-gold-200 transition-colors line-clamp-1 block mt-0.5"
                >
                  {product.title}
                </Link>
                <p className="text-[11px] text-stone-400 line-clamp-1 mt-1 font-light">
                  {product.subtitle}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-gold-500/15 flex items-center justify-between">
                <span className="font-cinzel text-base font-bold text-gold-300">
                  {formatPrice(product.price)}
                </span>
                <button
                  onClick={() => handleMoveToBag(product)}
                  className="px-3 py-1.5 bg-gold-metallic text-obsidian-950 font-cinzel font-bold text-xs tracking-wider uppercase hover:brightness-110 transition-all flex items-center gap-1.5 rounded-sm"
                >
                  <ShoppingBag className="w-3.5 h-3.5" /> Move to Bag
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
