import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShieldCheck, Award, Heart, ShoppingBag, Eye, Star, ArrowRight } from 'lucide-react';
import { Product, GoldPurity, MetalColor } from '../../types';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useCurrency } from '../../context/CurrencyContext';
import { Link } from 'react-router-dom';

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({ product, onClose }) => {
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { formatPrice } = useCurrency();

  const [selectedPurity, setSelectedPurity] = useState<GoldPurity>('22K');
  const [selectedMetalColor, setSelectedMetalColor] = useState<MetalColor>('Yellow Gold');
  const [selectedRingSize, setSelectedRingSize] = useState<string>('14');
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  // Sync state when product opens
  React.useEffect(() => {
    if (product) {
      setSelectedPurity(product.purity);
      setSelectedMetalColor(product.metalColor);
      if (product.availableSizes && product.availableSizes.length > 0) {
        setSelectedRingSize(product.availableSizes[0]);
      }
      setActiveImageIndex(0);
    }
  }, [product]);

  if (!product) return null;

  const isSaved = isInWishlist(product.id);

  const handleAddToCart = () => {
    addToCart(product, {
      purity: selectedPurity,
      metalColor: selectedMetalColor,
      ringSize: product.availableSizes ? selectedRingSize : undefined,
    });
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 sm:p-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-md"
        />

        <motion.div
          initial={{ scale: 0.95, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 20 }}
          transition={{ type: 'spring', duration: 0.5 }}
          className="relative w-full max-w-4xl bg-obsidian-900 border border-gold-500/30 rounded-sm shadow-2xl overflow-hidden z-10 grid grid-cols-1 md:grid-cols-2 text-pearl-100"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 p-2 rounded-full bg-obsidian-950/80 text-stone-300 hover:text-gold-300 border border-gold-500/20 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Left: Product Imagery */}
          <div className="bg-obsidian-950 p-6 flex flex-col justify-between border-b md:border-b-0 md:border-r border-gold-500/15">
            <div className="relative aspect-square w-full rounded-sm overflow-hidden bg-obsidian-900 border border-gold-500/20">
              <img
                src={product.images[activeImageIndex] || product.images[0]}
                alt={product.title}
                className="w-full h-full object-cover transition-all duration-500"
              />
              <div className="absolute top-3 left-3 bg-obsidian-950/80 backdrop-blur-sm px-2.5 py-1 border border-gold-500/30 text-[10px] font-cinzel text-gold-300">
                {product.hallmarkCert.split(' ')[0]} {product.purity}
              </div>
            </div>

            {/* Thumbnail switcher */}
            {product.images.length > 1 && (
              <div className="flex gap-2.5 mt-4">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImageIndex(i)}
                    className={`relative w-14 h-14 rounded-sm overflow-hidden border transition-all ${
                      activeImageIndex === i
                        ? 'border-gold-400 scale-105'
                        : 'border-gold-500/20 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Product Details & Purchase Actions */}
          <div className="p-6 md:p-8 flex flex-col justify-between max-h-[85vh] overflow-y-auto">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[11px] uppercase tracking-widest font-cinzel text-gold-400">
                  {product.collection}
                </span>
                <span className="text-stone-500">•</span>
                <span className="text-[11px] font-sans text-stone-400">{product.category}</span>
              </div>

              <h3 className="font-editorial text-2xl md:text-3xl text-pearl-100 leading-tight">
                {product.title}
              </h3>
              <p className="text-xs text-stone-400 mt-1">{product.subtitle}</p>

              {/* Price */}
              <div className="flex items-baseline gap-3 my-4">
                <span className="font-cinzel text-2xl font-bold text-gold-300">
                  {formatPrice(product.price)}
                </span>
                {product.originalPrice && (
                  <span className="text-sm text-stone-500 line-through">
                    {formatPrice(product.originalPrice)}
                  </span>
                )}
                <span className="text-[10px] bg-gold-500/10 text-gold-400 px-2 py-0.5 border border-gold-500/20 font-cinzel">
                  INCL. TAX
                </span>
              </div>

              {/* Verified Specifications Snippet */}
              <div className="grid grid-cols-2 gap-2 text-xs bg-obsidian-950/60 p-3 rounded border border-gold-500/10 mb-4">
                <div>
                  <span className="text-stone-400 text-[11px]">Gross Weight:</span>
                  <p className="font-semibold text-pearl-200">{product.grossWeight}</p>
                </div>
                <div>
                  <span className="text-stone-400 text-[11px]">Net Gold:</span>
                  <p className="font-semibold text-pearl-200">{product.netWeight}</p>
                </div>
                {product.diamondSpecs && (
                  <div className="col-span-2 pt-1 border-t border-gold-500/10">
                    <span className="text-stone-400 text-[11px]">Diamond Spec:</span>
                    <p className="font-semibold text-gold-300">
                      {product.diamondSpecs.carat} • {product.diamondSpecs.color}/{product.diamondSpecs.clarity} ({product.diamondSpecs.certification})
                    </p>
                  </div>
                )}
              </div>

              {/* Gold Purity Selector */}
              <div className="mb-4">
                <label className="text-[11px] font-cinzel tracking-wider text-stone-300 uppercase block mb-1.5">
                  Gold Purity
                </label>
                <div className="flex gap-2">
                  {(['18K', '22K', '24K'] as GoldPurity[]).map((purity) => (
                    <button
                      key={purity}
                      onClick={() => setSelectedPurity(purity)}
                      className={`px-3 py-1.5 text-xs font-cinzel border rounded-sm transition-all ${
                        selectedPurity === purity
                          ? 'border-gold-400 bg-gold-500/20 text-gold-300 font-semibold shadow-[0_0_10px_rgba(212,175,55,0.2)]'
                          : 'border-gold-500/20 text-stone-400 hover:border-gold-500/50'
                      }`}
                    >
                      {purity}
                    </button>
                  ))}
                </div>
              </div>

              {/* Ring Size if applicable */}
              {product.availableSizes && (
                <div className="mb-4">
                  <label className="text-[11px] font-cinzel tracking-wider text-stone-300 uppercase block mb-1.5">
                    Ring Size (Indian Standard)
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {product.availableSizes.map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedRingSize(size)}
                        className={`w-8 h-8 text-xs font-cinzel border rounded-sm flex items-center justify-center transition-all ${
                          selectedRingSize === size
                            ? 'border-gold-400 bg-gold-400 text-obsidian-950 font-bold'
                            : 'border-gold-500/20 text-stone-400 hover:border-gold-500/50'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="pt-4 border-t border-gold-500/15 space-y-3">
              <div className="flex gap-3">
                <button
                  onClick={handleAddToCart}
                  className="flex-1 py-3 bg-gold-metallic text-obsidian-950 font-cinzel font-bold text-xs tracking-widest hover:brightness-110 transition-all uppercase flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(212,175,55,0.25)]"
                >
                  <ShoppingBag className="w-4 h-4" /> Add to Bag
                </button>
                <button
                  onClick={() => toggleWishlist(product)}
                  className={`p-3 border rounded-sm transition-colors ${
                    isSaved
                      ? 'border-red-400/50 bg-red-500/10 text-red-400'
                      : 'border-gold-500/30 hover:border-gold-400 text-stone-300'
                  }`}
                  aria-label="Wishlist"
                >
                  <Heart className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
                </button>
              </div>

              <Link
                to={`/product/${product.slug}`}
                onClick={onClose}
                className="w-full py-2.5 text-center text-xs text-gold-400 hover:text-gold-300 font-cinzel tracking-wider flex items-center justify-center gap-1 transition-colors"
              >
                View Full Heirloom Dossier <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
