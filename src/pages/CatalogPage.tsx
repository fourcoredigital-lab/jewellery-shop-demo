import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  SlidersHorizontal,
  X,
  Heart,
  Eye,
  ShoppingBag,
  Sparkles,
  ArrowUpDown,
  Check,
  RotateCcw,
  Star,
  ChevronDown,
} from 'lucide-react';
import { INITIAL_PRODUCTS, COLLECTIONS_DATA, CATEGORIES_DATA } from '../data/products';
import { Product, JewelleryCategory, CollectionType, GoldPurity, MetalColor } from '../types';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { useCurrency } from '../context/CurrencyContext';
import { QuickViewModal } from '../components/common/QuickViewModal';

export const CatalogPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { formatPrice } = useCurrency();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { addToCart } = useCart();

  // Filters state from URL or defaults
  const categoryParam = searchParams.get('category') as JewelleryCategory | null;
  const collectionParam = searchParams.get('collection') as CollectionType | null;

  const [selectedCategory, setSelectedCategory] = useState<string>(categoryParam || 'All');
  const [selectedCollection, setSelectedCollection] = useState<string>(collectionParam || 'All');
  const [selectedPurity, setSelectedPurity] = useState<string>('All');
  const [selectedMetalColor, setSelectedMetalColor] = useState<string>('All');
  const [selectedOccasion, setSelectedOccasion] = useState<string>('All');
  const [priceRange, setPriceRange] = useState<number>(1800000);
  const [inStockOnly, setInStockOnly] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<string>('featured');
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState<boolean>(false);

  // Quick view state
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  // Update when URL params change
  useEffect(() => {
    if (categoryParam) setSelectedCategory(categoryParam);
    if (collectionParam) setSelectedCollection(collectionParam);
  }, [categoryParam, collectionParam]);

  // Reset all filters
  const handleResetFilters = () => {
    setSelectedCategory('All');
    setSelectedCollection('All');
    setSelectedPurity('All');
    setSelectedMetalColor('All');
    setSelectedOccasion('All');
    setPriceRange(1800000);
    setInStockOnly(false);
    setSortBy('featured');
    setSearchParams({});
  };

  // Filtered & sorted products
  const filteredProducts = useMemo(() => {
    return INITIAL_PRODUCTS.filter((product) => {
      if (selectedCategory !== 'All' && product.category !== selectedCategory) return false;
      if (selectedCollection !== 'All' && product.collection !== selectedCollection) return false;
      if (selectedPurity !== 'All' && product.purity !== selectedPurity) return false;
      if (selectedMetalColor !== 'All' && product.metalColor !== selectedMetalColor) return false;
      if (selectedOccasion !== 'All' && product.occasion !== selectedOccasion) return false;
      if (product.price > priceRange) return false;
      if (inStockOnly && !product.inStock) return false;
      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'newest') return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
      return (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0);
    });
  }, [
    selectedCategory,
    selectedCollection,
    selectedPurity,
    selectedMetalColor,
    selectedOccasion,
    priceRange,
    inStockOnly,
    sortBy,
  ]);

  const activeFilterCount =
    (selectedCategory !== 'All' ? 1 : 0) +
    (selectedCollection !== 'All' ? 1 : 0) +
    (selectedPurity !== 'All' ? 1 : 0) +
    (selectedMetalColor !== 'All' ? 1 : 0) +
    (selectedOccasion !== 'All' ? 1 : 0) +
    (priceRange < 1800000 ? 1 : 0) +
    (inStockOnly ? 1 : 0);

  return (
    <div className="min-h-screen bg-obsidian-950 text-pearl-100 pt-28 pb-24">
      {/* Editorial Header Banner */}
      <div className="max-w-7xl mx-auto px-6 mb-12">
        <div className="relative border-b border-gold-500/20 pb-8 pt-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-cinzel tracking-[0.3em] text-gold-400 uppercase inline-block pb-1">
                HAUTE JOAILLERIE REPOSITORY
              </span>
              <h1 className="font-editorial text-4xl sm:text-5xl md:text-6xl text-pearl-100 font-light mt-1">
                {selectedCollection !== 'All'
                  ? selectedCollection
                  : selectedCategory !== 'All'
                  ? selectedCategory
                  : 'The Royal Vault'}
              </h1>
              <p className="text-xs md:text-sm text-stone-400 max-w-xl font-light mt-2">
                Certified 22K and 24K sovereign gold, GIA/IGI-certified solitaires, and uncut syndicate Polki diamonds curated for connoisseurs of timeless jewellery art.
              </p>
            </div>

            <div className="text-xs font-cinzel text-stone-400">
              SHOWING <strong className="text-gold-300">{filteredProducts.length}</strong> HEIRLOOM MASTERPIECES
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Controls Bar: Mobile Filter Button & Sorting */}
        <div className="flex items-center justify-between pb-6 mb-8 border-b border-gold-500/10">
          <button
            onClick={() => setIsMobileFilterOpen(true)}
            className="lg:hidden flex items-center gap-2 px-4 py-2 border border-gold-500/30 text-xs font-cinzel text-pearl-100 rounded-sm"
          >
            <SlidersHorizontal className="w-4 h-4 text-gold-400" />
            <span>Filters {activeFilterCount > 0 && `(${activeFilterCount})`}</span>
          </button>

          {/* Active Filter Pills (Desktop) */}
          <div className="hidden lg:flex flex-wrap items-center gap-2">
            {activeFilterCount > 0 && (
              <>
                <span className="text-xs text-stone-400 font-cinzel mr-1">Active:</span>
                {selectedCategory !== 'All' && (
                  <span className="inline-flex items-center gap-1 px-3 py-1 bg-gold-500/10 border border-gold-500/30 text-xs text-gold-300 rounded-full">
                    {selectedCategory}
                    <X
                      className="w-3 h-3 cursor-pointer hover:text-white"
                      onClick={() => setSelectedCategory('All')}
                    />
                  </span>
                )}
                {selectedCollection !== 'All' && (
                  <span className="inline-flex items-center gap-1 px-3 py-1 bg-gold-500/10 border border-gold-500/30 text-xs text-gold-300 rounded-full">
                    {selectedCollection}
                    <X
                      className="w-3 h-3 cursor-pointer hover:text-white"
                      onClick={() => setSelectedCollection('All')}
                    />
                  </span>
                )}
                {selectedPurity !== 'All' && (
                  <span className="inline-flex items-center gap-1 px-3 py-1 bg-gold-500/10 border border-gold-500/30 text-xs text-gold-300 rounded-full">
                    {selectedPurity}
                    <X
                      className="w-3 h-3 cursor-pointer hover:text-white"
                      onClick={() => setSelectedPurity('All')}
                    />
                  </span>
                )}
                <button
                  onClick={handleResetFilters}
                  className="text-xs text-stone-400 hover:text-gold-300 underline font-cinzel ml-2"
                >
                  Clear All
                </button>
              </>
            )}
          </div>

          {/* Sort By Dropdown */}
          <div className="flex items-center gap-3 ml-auto">
            <span className="hidden sm:inline-block text-xs font-cinzel text-stone-400 uppercase">
              Sort By:
            </span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-obsidian-900 border border-gold-500/25 px-3 py-2 text-xs font-cinzel text-pearl-100 rounded-sm focus:outline-none focus:border-gold-400"
            >
              <option value="featured">Featured Heirlooms</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
              <option value="newest">New Creations</option>
            </select>
          </div>
        </div>

        {/* Main Catalog Layout (Sidebar Filters + Products Grid) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Desktop Filter Sidebar (3 columns) */}
          <div className="hidden lg:block lg:col-span-3 space-y-8 pr-4 border-r border-gold-500/15">
            {/* Reset Filters button */}
            {activeFilterCount > 0 && (
              <button
                onClick={handleResetFilters}
                className="w-full py-2 border border-gold-500/25 text-stone-300 hover:text-gold-300 hover:border-gold-400 text-xs font-cinzel tracking-wider uppercase transition-colors flex items-center justify-center gap-2 rounded-sm"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reset Filters
              </button>
            )}

            {/* Category Filter */}
            <div>
              <h3 className="font-cinzel text-xs tracking-widest text-gold-300 uppercase mb-3 font-semibold">
                Category
              </h3>
              <div className="space-y-1.5 text-xs text-stone-400">
                <button
                  onClick={() => setSelectedCategory('All')}
                  className={`block w-full text-left py-1 hover:text-gold-300 transition-colors ${
                    selectedCategory === 'All' ? 'text-gold-400 font-semibold pl-2 border-l border-gold-400' : ''
                  }`}
                >
                  All Categories ({INITIAL_PRODUCTS.length})
                </button>
                {CATEGORIES_DATA.map((cat) => (
                  <button
                    key={cat.name}
                    onClick={() => setSelectedCategory(cat.name)}
                    className={`block w-full text-left py-1 hover:text-gold-300 transition-colors ${
                      selectedCategory === cat.name ? 'text-gold-400 font-semibold pl-2 border-l border-gold-400' : ''
                    }`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Collection Filter */}
            <div className="border-t border-gold-500/10 pt-6">
              <h3 className="font-cinzel text-xs tracking-widest text-gold-300 uppercase mb-3 font-semibold">
                Collection
              </h3>
              <div className="space-y-1.5 text-xs text-stone-400">
                <button
                  onClick={() => setSelectedCollection('All')}
                  className={`block w-full text-left py-1 hover:text-gold-300 transition-colors ${
                    selectedCollection === 'All' ? 'text-gold-400 font-semibold pl-2 border-l border-gold-400' : ''
                  }`}
                >
                  All Collections
                </button>
                {COLLECTIONS_DATA.map((col) => (
                  <button
                    key={col.id}
                    onClick={() => setSelectedCollection(col.name)}
                    className={`block w-full text-left py-1 hover:text-gold-300 transition-colors ${
                      selectedCollection === col.name ? 'text-gold-400 font-semibold pl-2 border-l border-gold-400' : ''
                    }`}
                  >
                    {col.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Gold Purity Filter */}
            <div className="border-t border-gold-500/10 pt-6">
              <h3 className="font-cinzel text-xs tracking-widest text-gold-300 uppercase mb-3 font-semibold">
                Gold Purity
              </h3>
              <div className="flex flex-wrap gap-2">
                {['All', '18K', '22K', '24K'].map((purity) => (
                  <button
                    key={purity}
                    onClick={() => setSelectedPurity(purity)}
                    className={`px-3 py-1.5 text-xs font-cinzel rounded-sm border transition-all ${
                      selectedPurity === purity
                        ? 'border-gold-400 bg-gold-500/20 text-gold-300 font-bold'
                        : 'border-gold-500/20 text-stone-400 hover:border-gold-500/40'
                    }`}
                  >
                    {purity}
                  </button>
                ))}
              </div>
            </div>

            {/* Metal Color Filter */}
            <div className="border-t border-gold-500/10 pt-6">
              <h3 className="font-cinzel text-xs tracking-widest text-gold-300 uppercase mb-3 font-semibold">
                Metal Color
              </h3>
              <div className="space-y-1.5 text-xs text-stone-400">
                {['All', 'Yellow Gold', 'Antique Gold', 'Rose Gold', 'White Gold'].map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedMetalColor(color)}
                    className={`block w-full text-left py-1 hover:text-gold-300 transition-colors ${
                      selectedMetalColor === color ? 'text-gold-400 font-semibold pl-2 border-l border-gold-400' : ''
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Slider */}
            <div className="border-t border-gold-500/10 pt-6">
              <div className="flex justify-between items-center mb-2">
                <h3 className="font-cinzel text-xs tracking-widest text-gold-300 uppercase font-semibold">
                  Max Price
                </h3>
                <span className="text-xs font-cinzel text-gold-400">
                  {formatPrice(priceRange)}
                </span>
              </div>
              <input
                type="range"
                min={200000}
                max={1800000}
                step={25000}
                value={priceRange}
                onChange={(e) => setPriceRange(Number(e.target.value))}
                className="w-full accent-gold-400 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-stone-500 mt-1 font-cinzel">
                <span>₹2,00,000</span>
                <span>₹18,00,000+</span>
              </div>
            </div>

            {/* In Stock Toggle */}
            <div className="border-t border-gold-500/10 pt-6">
              <label className="flex items-center gap-3 cursor-pointer text-xs text-stone-300">
                <input
                  type="checkbox"
                  checked={inStockOnly}
                  onChange={(e) => setInStockOnly(e.target.checked)}
                  className="rounded border-gold-500/30 text-gold-500 focus:ring-0 accent-gold-400 w-4 h-4"
                />
                <span>Available for Immediate Dispatch</span>
              </label>
            </div>
          </div>

          {/* Product Cards Grid (9 columns) */}
          <div className="lg:col-span-9">
            {filteredProducts.length === 0 ? (
              <div className="text-center py-24 border border-gold-500/15 rounded-sm p-8 bg-obsidian-900/40 space-y-4">
                <Sparkles className="w-12 h-12 text-gold-400/50 mx-auto" />
                <h3 className="font-editorial text-3xl text-pearl-100">
                  No Heirlooms Match This Selection
                </h3>
                <p className="text-xs text-stone-400 max-w-sm mx-auto">
                  Adjust your price threshold, gold purity, or category filters, or speak with our concierge regarding bespoke commissions.
                </p>
                <button
                  onClick={handleResetFilters}
                  className="mt-4 px-6 py-2.5 bg-gold-metallic text-obsidian-950 font-cinzel font-bold text-xs tracking-widest uppercase rounded-sm"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map((product) => {
                  const isSaved = isInWishlist(product.id);
                  return (
                    <motion.div
                      key={product.id}
                      layout
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.4 }}
                      className="group bg-obsidian-900/40 border border-gold-500/15 rounded-sm overflow-hidden hover:border-gold-400/60 hover:shadow-[0_10px_30px_rgba(212,175,55,0.12)] transition-all flex flex-col justify-between"
                    >
                      {/* Image & Quick Action Badges */}
                      <div className="relative aspect-square overflow-hidden bg-obsidian-950">
                        <Link to={`/product/${product.slug}`}>
                          <img
                            src={product.images[0]}
                            alt={product.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                          />
                        </Link>

                        {/* Top Badges */}
                        <div className="absolute top-3 left-3 flex flex-col gap-1.5 pointer-events-none">
                          <span className="bg-obsidian-950/80 backdrop-blur-sm border border-gold-500/30 px-2.5 py-0.5 text-[10px] font-cinzel text-gold-300 font-semibold">
                            {product.purity}
                          </span>
                          {product.isHeirloom && (
                            <span className="bg-gold-500/20 backdrop-blur-sm border border-gold-400/40 px-2 py-0.5 text-[9px] font-cinzel text-gold-300">
                              ROYAL HEIRLOOM
                            </span>
                          )}
                        </div>

                        {/* Wishlist Button */}
                        <button
                          onClick={() => toggleWishlist(product)}
                          className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-colors ${
                            isSaved
                              ? 'bg-red-500/20 text-red-400 border border-red-500/40'
                              : 'bg-obsidian-950/70 text-stone-300 hover:text-gold-300 border border-gold-500/20'
                          }`}
                          aria-label="Save to Wishlist"
                        >
                          <Heart className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
                        </button>

                        {/* Quick View Button on Hover */}
                        <div className="absolute inset-x-3 bottom-3 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button
                            onClick={() => setQuickViewProduct(product)}
                            className="w-full py-2.5 bg-obsidian-950/90 backdrop-blur-md border border-gold-400 text-gold-300 text-xs font-cinzel tracking-wider uppercase flex items-center justify-center gap-1.5 hover:bg-gold-400 hover:text-obsidian-950 transition-colors shadow-lg"
                          >
                            <Eye className="w-3.5 h-3.5" /> Quick View
                          </button>
                        </div>
                      </div>

                      {/* Info & Pricing */}
                      <div className="p-5 flex flex-col flex-1 justify-between">
                        <div>
                          <div className="flex items-center justify-between text-[10px] text-stone-400 font-cinzel tracking-wider uppercase mb-1">
                            <span>{product.collection}</span>
                            <span>{product.grossWeight}</span>
                          </div>

                          <Link
                            to={`/product/${product.slug}`}
                            className="font-editorial text-xl text-pearl-100 group-hover:text-gold-200 transition-colors line-clamp-1"
                          >
                            {product.title}
                          </Link>

                          <p className="text-xs text-stone-400 line-clamp-1 mt-1 font-light">
                            {product.subtitle}
                          </p>

                          {/* Diamond specs pill if applicable */}
                          {product.diamondSpecs && (
                            <div className="mt-2 text-[10px] text-stone-400 bg-obsidian-950/60 px-2 py-1 rounded border border-gold-500/10 inline-block font-sans">
                              {product.diamondSpecs.carat} • {product.diamondSpecs.clarity} • {product.diamondSpecs.color}
                            </div>
                          )}
                        </div>

                        {/* Price & Add to Bag */}
                        <div className="mt-4 pt-4 border-t border-gold-500/10 flex items-center justify-between">
                          <div>
                            <span className="font-cinzel text-lg font-bold text-gold-300">
                              {formatPrice(product.price)}
                            </span>
                            {product.originalPrice && (
                              <span className="text-xs text-stone-500 line-through block">
                                {formatPrice(product.originalPrice)}
                              </span>
                            )}
                          </div>

                          <button
                            onClick={() => addToCart(product)}
                            className="p-2.5 rounded-sm border border-gold-500/30 text-gold-300 hover:bg-gold-500 hover:text-obsidian-950 transition-all"
                            title="Add to Shopping Bag"
                          >
                            <ShoppingBag className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Quick View Modal */}
      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />

      {/* Mobile Filters Drawer */}
      <AnimatePresence>
        {isMobileFilterOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileFilterOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25 }}
              className="fixed inset-y-0 left-0 w-4/5 max-w-sm bg-obsidian-950 border-r border-gold-500/20 p-6 overflow-y-auto space-y-6"
            >
              <div className="flex items-center justify-between border-b border-gold-500/20 pb-4">
                <span className="font-cinzel text-sm text-gold-300 font-bold tracking-wider">
                  FILTER HEIRLOOMS
                </span>
                <button
                  onClick={() => setIsMobileFilterOpen(false)}
                  className="p-1 text-stone-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Mobile Category */}
              <div>
                <h4 className="font-cinzel text-xs text-gold-300 uppercase mb-2">Category</h4>
                <div className="space-y-1 text-xs">
                  <button
                    onClick={() => setSelectedCategory('All')}
                    className={`block w-full text-left py-1 ${selectedCategory === 'All' ? 'text-gold-400 font-bold' : 'text-stone-400'}`}
                  >
                    All Categories
                  </button>
                  {CATEGORIES_DATA.map((c) => (
                    <button
                      key={c.name}
                      onClick={() => setSelectedCategory(c.name)}
                      className={`block w-full text-left py-1 ${selectedCategory === c.name ? 'text-gold-400 font-bold' : 'text-stone-400'}`}
                    >
                      {c.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Mobile Purity */}
              <div>
                <h4 className="font-cinzel text-xs text-gold-300 uppercase mb-2">Gold Purity</h4>
                <div className="flex gap-2">
                  {['All', '18K', '22K', '24K'].map((p) => (
                    <button
                      key={p}
                      onClick={() => setSelectedPurity(p)}
                      className={`px-3 py-1 text-xs font-cinzel border rounded-sm ${selectedPurity === p ? 'border-gold-400 bg-gold-500/20 text-gold-300' : 'border-gold-500/20 text-stone-400'}`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={() => setIsMobileFilterOpen(false)}
                className="w-full py-3 bg-gold-metallic text-obsidian-950 font-cinzel font-bold text-xs tracking-widest uppercase rounded-sm"
              >
                Apply Filters ({filteredProducts.length})
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
