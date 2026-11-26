import React, { useState, useRef, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShieldCheck,
  Award,
  Lock,
  Heart,
  ShoppingBag,
  Truck,
  RotateCcw,
  Sparkles,
  Star,
  Check,
  ChevronRight,
  Ruler,
  Share2,
  Clock,
  ArrowRight,
  Info,
} from 'lucide-react';
import { INITIAL_PRODUCTS } from '../data/products';
import { Product, GoldPurity, MetalColor } from '../types';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useCurrency } from '../context/CurrencyContext';

export const ProductDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { formatPrice } = useCurrency();

  // Find product by slug or id
  const product = INITIAL_PRODUCTS.find((p) => p.slug === slug || p.id === slug) || INITIAL_PRODUCTS[0];

  // Configurable options
  const [selectedPurity, setSelectedPurity] = useState<GoldPurity>(product.purity);
  const [selectedMetalColor, setSelectedMetalColor] = useState<MetalColor>(product.metalColor);
  const [selectedRingSize, setSelectedRingSize] = useState<string>(
    product.availableSizes ? product.availableSizes[0] : '14'
  );
  const [quantity, setQuantity] = useState(1);
  const [engravedText, setEngravedText] = useState('');
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  // Zoom magnifier states
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 0, y: 0 });
  const imageContainerRef = useRef<HTMLDivElement>(null);

  // Pincode delivery estimator
  const [pincode, setPincode] = useState('');
  const [deliveryEstimate, setDeliveryEstimate] = useState<string | null>(null);

  // Sync state when product changes
  useEffect(() => {
    setSelectedPurity(product.purity);
    setSelectedMetalColor(product.metalColor);
    if (product.availableSizes && product.availableSizes.length > 0) {
      setSelectedRingSize(product.availableSizes[0]);
    }
    setActiveImageIndex(0);
    window.scrollTo(0, 0);
  }, [product.slug]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!imageContainerRef.current) return;
    const { left, top, width, height } = imageContainerRef.current.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomPos({ x, y });
  };

  const handleCheckPincode = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pincode || pincode.length !== 6) return;
    // Simulate luxury armored courier calculation
    setDeliveryEstimate('Complimentary Armored Courier delivery by Friday. Fully insured transit.');
  };

  const isSaved = isInWishlist(product.id);

  const handleAddToCart = () => {
    addToCart(product, {
      purity: selectedPurity,
      metalColor: selectedMetalColor,
      ringSize: product.availableSizes ? selectedRingSize : undefined,
      quantity,
      engravedText: engravedText.trim() ? engravedText.trim() : undefined,
    });
  };

  const handleBuyNow = () => {
    handleAddToCart();
    navigate('/checkout');
  };

  // Compile all available images including multi-angles
  const allImages = [
    ...product.images,
    ...(product.angles?.model ? [product.angles.model] : []),
    ...(product.angles?.macro ? [product.angles.macro] : []),
    ...(product.angles?.craft ? [product.angles.craft] : []),
  ];

  // Related products from same collection or category
  const relatedProducts = INITIAL_PRODUCTS.filter(
    (p) => p.id !== product.id && (p.collection === product.collection || p.category === product.category)
  ).slice(0, 4);

  return (
    <div className="min-h-screen bg-obsidian-950 text-pearl-100 pt-28 pb-24">
      {/* Breadcrumb Path */}
      <div className="max-w-7xl mx-auto px-6 mb-8 text-xs font-cinzel text-stone-400 flex items-center gap-2">
        <Link to="/" className="hover:text-gold-300">Home</Link>
        <ChevronRight className="w-3 h-3 text-gold-500/50" />
        <Link to="/catalog" className="hover:text-gold-300">Vault</Link>
        <ChevronRight className="w-3 h-3 text-gold-500/50" />
        <Link to={`/catalog?collection=${encodeURIComponent(product.collection)}`} className="hover:text-gold-300">
          {product.collection}
        </Link>
        <ChevronRight className="w-3 h-3 text-gold-500/50" />
        <span className="text-gold-400 line-clamp-1">{product.title}</span>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column: Interactive Multi-Angle Gallery with Zoom (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            {/* Main Image with Magnifier */}
            <div
              ref={imageContainerRef}
              onMouseEnter={() => setIsZoomed(true)}
              onMouseLeave={() => setIsZoomed(false)}
              onMouseMove={handleMouseMove}
              className="relative aspect-square w-full rounded-sm overflow-hidden bg-obsidian-900 border border-gold-500/30 cursor-crosshair shadow-2xl"
            >
              <img
                src={allImages[activeImageIndex] || product.images[0]}
                alt={product.title}
                className="w-full h-full object-cover transition-transform duration-300"
              />

              {/* Magnifier Zoom Lens Effect */}
              {isZoomed && (
                <div
                  className="absolute inset-0 pointer-events-none transition-opacity duration-200"
                  style={{
                    backgroundImage: `url(${allImages[activeImageIndex] || product.images[0]})`,
                    backgroundPosition: `${zoomPos.x}% ${zoomPos.y}%`,
                    backgroundSize: '240%',
                  }}
                />
              )}

              {/* Badges */}
              <div className="absolute top-4 left-4 flex flex-col gap-2 pointer-events-none">
                <span className="bg-obsidian-950/85 backdrop-blur-md border border-gold-400/40 px-3 py-1 text-xs font-cinzel text-gold-300 font-semibold shadow-md">
                  {product.hallmarkCert.split(' ')[0]} {selectedPurity}
                </span>
                {product.isHeirloom && (
                  <span className="bg-gold-500/20 backdrop-blur-md border border-gold-400/40 px-3 py-1 text-[10px] font-cinzel text-gold-300 font-semibold shadow-md">
                    ROYAL ARCHIVE HEIRLOOM
                  </span>
                )}
              </div>

              {/* Zoom Instruction Hint */}
              <div className="absolute bottom-4 right-4 bg-obsidian-950/80 backdrop-blur-md border border-gold-500/20 px-3 py-1 rounded text-[10px] font-cinzel text-stone-300 pointer-events-none">
                HOVER TO MAGNIFY DETAILS
              </div>
            </div>

            {/* Thumbnail Carousel / Multi-Angle Selector */}
            <div className="flex gap-3 overflow-x-auto pb-2">
              {allImages.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImageIndex(i)}
                  className={`relative w-20 h-20 rounded-sm overflow-hidden border-2 flex-shrink-0 transition-all ${
                    activeImageIndex === i
                      ? 'border-gold-400 scale-105 shadow-[0_0_12px_rgba(212,175,55,0.3)]'
                      : 'border-gold-500/20 opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                  <span className="absolute bottom-0 inset-x-0 bg-obsidian-950/80 text-[8px] font-cinzel text-gold-300 text-center py-0.5">
                    {i === 0 ? 'FRONT' : i === 1 ? 'ANGLE' : i === 2 ? 'MODEL' : 'MACRO'}
                  </span>
                </button>
              ))}
            </div>

            {/* Hallmarking Certificate Assurance Banner */}
            <div className="p-4 rounded-sm bg-obsidian-900/40 border border-gold-500/20 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-6 h-6 text-gold-400" />
                <div>
                  <h4 className="font-cinzel text-xs text-pearl-100 font-semibold tracking-wide">
                    {product.hallmarkCert}
                  </h4>
                  <p className="text-[11px] text-stone-400">
                    Government assayed with unique HUID laser inscription & full provenance certificate.
                  </p>
                </div>
              </div>
              <div className="text-right">
                <span className="text-[10px] font-cinzel text-emerald-400 block font-bold">VERIFIED</span>
                <span className="text-[9px] text-stone-500 font-cinzel">BIS 916 GOVT</span>
              </div>
            </div>
          </div>

          {/* Right Column: Specifications, Customization & Purchase (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs uppercase tracking-[0.25em] font-cinzel text-gold-400 font-semibold">
                  {product.collection}
                </span>
                <div className="flex items-center gap-1 text-gold-400 text-xs">
                  <Star className="w-3.5 h-3.5 fill-current" />
                  <span className="font-semibold">{product.rating}</span>
                  <span className="text-stone-500">({product.reviewCount} Connoisseurs)</span>
                </div>
              </div>

              <h1 className="font-editorial text-3xl sm:text-4xl text-pearl-100 leading-tight">
                {product.title}
              </h1>
              <p className="text-xs text-stone-400 mt-1 font-light leading-relaxed">
                {product.subtitle}
              </p>

              {/* Price Breakdown */}
              <div className="flex items-baseline gap-4 my-5 pb-5 border-b border-gold-500/15">
                <span className="font-cinzel text-3xl font-bold text-gold-300">
                  {formatPrice(product.price)}
                </span>
                {product.originalPrice && (
                  <span className="text-base text-stone-500 line-through">
                    {formatPrice(product.originalPrice)}
                  </span>
                )}
                <span className="text-[10px] bg-gold-500/10 text-gold-300 px-2 py-0.5 border border-gold-500/20 font-cinzel">
                  INCLUSIVE OF 3% GST
                </span>
              </div>
            </div>

            {/* Gold Purity Selector */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-cinzel tracking-wider text-pearl-200 uppercase font-semibold">
                  Gold Purity Selection
                </label>
                <span className="text-[11px] text-gold-400 font-cinzel">
                  {selectedPurity === '24K' ? '99.9% Sovereign Gold' : selectedPurity === '22K' ? '91.6% Royal Gold' : '75.0% Fine Gold'}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2.5">
                {(['18K', '22K', '24K'] as GoldPurity[]).map((purity) => (
                  <button
                    key={purity}
                    onClick={() => setSelectedPurity(purity)}
                    className={`py-2.5 text-xs font-cinzel border rounded-sm transition-all ${
                      selectedPurity === purity
                        ? 'border-gold-400 bg-gold-500/20 text-gold-300 font-bold shadow-[0_0_12px_rgba(212,175,55,0.2)]'
                        : 'border-gold-500/20 text-stone-400 hover:border-gold-500/50'
                    }`}
                  >
                    {purity}
                  </button>
                ))}
              </div>
            </div>

            {/* Metal Color Option */}
            <div>
              <label className="text-xs font-cinzel tracking-wider text-pearl-200 uppercase font-semibold block mb-2">
                Metal Color: <span className="text-gold-400">{selectedMetalColor}</span>
              </label>
              <div className="flex flex-wrap gap-2.5">
                {(['Yellow Gold', 'Antique Gold', 'Rose Gold', 'White Gold'] as MetalColor[]).map((col) => (
                  <button
                    key={col}
                    onClick={() => setSelectedMetalColor(col)}
                    className={`px-3 py-1.5 text-xs font-cinzel border rounded-sm transition-all ${
                      selectedMetalColor === col
                        ? 'border-gold-400 bg-gold-500/20 text-gold-300 font-bold'
                        : 'border-gold-500/20 text-stone-400 hover:border-gold-500/50'
                    }`}
                  >
                    {col}
                  </button>
                ))}
              </div>
            </div>

            {/* Ring / Bangle Size Selector if available */}
            {product.availableSizes && (
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-cinzel tracking-wider text-pearl-200 uppercase font-semibold">
                    Size (Indian Standard)
                  </label>
                  <Link to="/care-guide#size-guide" className="text-[11px] text-gold-400 hover:underline flex items-center gap-1 font-cinzel">
                    <Ruler className="w-3 h-3" /> Size Guide
                  </Link>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.availableSizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedRingSize(size)}
                      className={`w-9 h-9 text-xs font-cinzel border rounded-sm flex items-center justify-center transition-all ${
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

            {/* Laser Engraving Option */}
            <div>
              <label className="text-xs font-cinzel tracking-wider text-pearl-200 uppercase font-semibold block mb-1">
                Complimentary Inscription Engraving (Optional)
              </label>
              <input
                type="text"
                maxLength={24}
                placeholder="e.g. Forever & Always • 12.12.26"
                value={engravedText}
                onChange={(e) => setEngravedText(e.target.value)}
                className="w-full bg-obsidian-900 border border-gold-500/25 px-3 py-2 text-xs text-pearl-100 placeholder-stone-600 rounded-sm focus:outline-none focus:border-gold-400"
              />
              <span className="text-[10px] text-stone-500 font-sans mt-0.5 block">
                Up to 24 characters laser-engraved inside the inner metal shank.
              </span>
            </div>

            {/* Quantity and Action Buttons */}
            <div className="space-y-3 pt-2">
              <div className="flex gap-3">
                <button
                  onClick={handleAddToCart}
                  className="flex-1 py-4 bg-gold-metallic text-obsidian-950 font-cinzel font-bold text-xs tracking-widest hover:brightness-110 transition-all uppercase flex items-center justify-center gap-2 rounded-sm shadow-[0_0_20px_rgba(212,175,55,0.25)]"
                >
                  <ShoppingBag className="w-4 h-4" /> Add to Bag
                </button>
                <button
                  onClick={() => toggleWishlist(product)}
                  className={`p-4 border rounded-sm transition-colors ${
                    isSaved
                      ? 'border-red-400/50 bg-red-500/10 text-red-400'
                      : 'border-gold-500/30 hover:border-gold-400 text-stone-300'
                  }`}
                  aria-label="Wishlist"
                >
                  <Heart className={`w-5 h-5 ${isSaved ? 'fill-current' : ''}`} />
                </button>
              </div>

              <button
                onClick={handleBuyNow}
                className="w-full py-3.5 border border-gold-400 text-gold-300 font-cinzel font-semibold text-xs tracking-widest uppercase hover:bg-gold-500/10 transition-colors rounded-sm"
              >
                Instant Concierge Checkout
              </button>
            </div>

            {/* Pincode Delivery Estimator */}
            <div className="p-4 rounded-sm bg-obsidian-900/50 border border-gold-500/15 space-y-2">
              <span className="text-xs font-cinzel text-stone-300 uppercase flex items-center gap-2">
                <Truck className="w-4 h-4 text-gold-400" /> Insured Delivery Check
              </span>
              <form onSubmit={handleCheckPincode} className="flex gap-2">
                <input
                  type="text"
                  maxLength={6}
                  placeholder="Enter 6-digit Pincode (e.g. 400026)"
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value.replace(/\D/g, ''))}
                  className="flex-1 bg-obsidian-950 border border-gold-500/25 px-3 py-1.5 text-xs text-pearl-100 placeholder-stone-600 rounded-sm focus:outline-none focus:border-gold-400"
                />
                <button
                  type="submit"
                  className="px-4 py-1.5 border border-gold-400 text-gold-300 text-xs font-cinzel tracking-wider uppercase hover:bg-gold-400 hover:text-obsidian-950 transition-colors"
                >
                  Check
                </button>
              </form>
              {deliveryEstimate && (
                <p className="text-xs text-emerald-400 font-sans flex items-center gap-1.5 pt-1">
                  <Check className="w-3.5 h-3.5 flex-shrink-0" />
                  {deliveryEstimate}
                </p>
              )}
            </div>

            {/* Certified Specifications Table */}
            <div className="border border-gold-500/15 rounded-sm p-5 bg-obsidian-900/30 space-y-3">
              <h3 className="font-cinzel text-xs tracking-widest text-gold-300 uppercase font-semibold">
                Certified Specifications Dossier
              </h3>
              <div className="grid grid-cols-2 gap-3 text-xs text-stone-300">
                <div>
                  <span className="text-[11px] text-stone-500 block font-cinzel">GROSS WEIGHT</span>
                  <span className="font-semibold text-pearl-100">{product.grossWeight}</span>
                </div>
                <div>
                  <span className="text-[11px] text-stone-500 block font-cinzel">NET GOLD WEIGHT</span>
                  <span className="font-semibold text-pearl-100">{product.netWeight}</span>
                </div>
                <div>
                  <span className="text-[11px] text-stone-500 block font-cinzel">HALLMARK CODE</span>
                  <span className="font-semibold text-gold-300">{product.sku}</span>
                </div>
                <div>
                  <span className="text-[11px] text-stone-500 block font-cinzel">OCCASION</span>
                  <span className="font-semibold text-pearl-100">{product.occasion || 'Royal Nuptials'}</span>
                </div>
                {product.diamondSpecs && (
                  <div className="col-span-2 pt-2 border-t border-gold-500/10">
                    <span className="text-[11px] text-stone-500 block font-cinzel">DIAMOND DETAILS</span>
                    <span className="font-semibold text-cyan-200">
                      {product.diamondSpecs.carat} • {product.diamondSpecs.clarity} Clarity • {product.diamondSpecs.color} Color • {product.diamondSpecs.certification}
                    </span>
                  </div>
                )}
                {product.gemstones && (
                  <div className="col-span-2 pt-2 border-t border-gold-500/10">
                    <span className="text-[11px] text-stone-500 block font-cinzel">PRECIOUS GEMSTONES</span>
                    <span className="font-semibold text-pearl-200">{product.gemstones}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Storytelling & Craftsmanship Lore */}
        <div className="my-20 p-8 sm:p-12 rounded-sm bg-obsidian-900/40 border border-gold-500/20 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div>
            <span className="text-xs font-cinzel tracking-[0.3em] text-gold-400 uppercase inline-block border-b border-gold-500/30 pb-1 mb-2">
              THE CREATION SAGA
            </span>
            <h3 className="font-editorial text-3xl sm:text-4xl text-pearl-100 mb-4">
              Story of the Masterpiece
            </h3>
            <p className="text-xs sm:text-sm text-stone-300 font-light leading-relaxed mb-4">
              {product.description}
            </p>
            <p className="text-xs sm:text-sm text-stone-300 font-light leading-relaxed">
              {product.story}
            </p>
          </div>

          <div className="relative aspect-video rounded-sm overflow-hidden border border-gold-500/25">
            <img
              src={product.angles?.craft || product.images[0]}
              alt="Craftsmanship"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950/80 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 right-4">
              <span className="text-[10px] font-cinzel text-gold-300 uppercase">
                HANDCRAFTED IN INDIA • 240 ARTISAN HOURS
              </span>
            </div>
          </div>
        </div>

        {/* Related Heirlooms */}
        {relatedProducts.length > 0 && (
          <div className="mt-20">
            <div className="flex items-center justify-between mb-8">
              <div>
                <span className="text-xs font-cinzel tracking-widest text-gold-400 uppercase">
                  COMPLIMENTARY HEIRLOOMS
                </span>
                <h3 className="font-editorial text-3xl text-pearl-100">
                  Complete the Suite
                </h3>
              </div>
              <Link to="/catalog" className="text-xs font-cinzel text-gold-300 hover:underline">
                View All →
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((p) => (
                <Link
                  key={p.id}
                  to={`/product/${p.slug}`}
                  className="group bg-obsidian-900/50 border border-gold-500/15 rounded-sm p-3 hover:border-gold-400 transition-all block"
                >
                  <div className="relative aspect-square rounded-sm overflow-hidden bg-obsidian-950 mb-3">
                    <img
                      src={p.images[0]}
                      alt={p.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <p className="text-[10px] font-cinzel text-gold-400 uppercase">{p.category}</p>
                  <h4 className="font-editorial text-base text-pearl-100 group-hover:text-gold-200 transition-colors line-clamp-1">
                    {p.title}
                  </h4>
                  <p className="font-cinzel text-sm text-gold-300 font-bold mt-2">
                    {formatPrice(p.price)}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
