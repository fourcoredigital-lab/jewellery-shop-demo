import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, Sparkles, ArrowRight } from 'lucide-react';
import { INITIAL_PRODUCTS } from '../../data/products';
import { useCurrency } from '../../context/CurrencyContext';
import { Link, useNavigate } from 'react-router-dom';

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

const POPULAR_SEARCHES = [
  'Polki Choker',
  'Solitaire Ring',
  'Temple Gold',
  'Rani Haar',
  'Diamond Necklace',
  'Chandbali',
  '22K Bangles',
  'Bridal Sets',
];

export const SearchOverlay: React.FC<SearchOverlayProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const { formatPrice } = useCurrency();
  const navigate = useNavigate();

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  const filteredProducts = query.trim()
    ? INITIAL_PRODUCTS.filter((product) => {
        const q = query.toLowerCase();
        return (
          product.title.toLowerCase().includes(q) ||
          product.subtitle.toLowerCase().includes(q) ||
          product.category.toLowerCase().includes(q) ||
          product.collection.toLowerCase().includes(q) ||
          (product.gemstones && product.gemstones.toLowerCase().includes(q)) ||
          product.tags.some((t) => t.toLowerCase().includes(q))
        );
      })
    : [];

  const handleSelectProduct = (slug: string) => {
    onClose();
    navigate(`/product/${slug}`);
  };

  const handleSelectSuggestion = (suggestion: string) => {
    setQuery(suggestion);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 bg-obsidian-950/95 backdrop-blur-xl text-pearl-100 flex flex-col"
        >
          {/* Top Bar with Close */}
          <div className="max-w-7xl mx-auto w-full px-6 py-6 flex items-center justify-between border-b border-gold-500/15">
            <span className="font-cinzel text-xs tracking-widest text-gold-400">
              SVARNA CONCIERGE SEARCH
            </span>
            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-gold-500/10 text-stone-400 hover:text-gold-300 transition-colors"
              aria-label="Close search"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Search Input Hero */}
          <div className="max-w-4xl mx-auto w-full px-6 pt-10 pb-6">
            <div className="relative border-b-2 border-gold-500/40 focus-within:border-gold-400 transition-colors pb-3">
              <Search className="w-8 h-8 text-gold-400 absolute left-0 top-1/2 -translate-y-1/2" />
              <input
                ref={inputRef}
                type="text"
                placeholder="Search royal polki, solitaire diamonds, 22K temple gold..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full pl-12 pr-10 bg-transparent text-xl md:text-3xl font-editorial tracking-wide text-pearl-100 placeholder-stone-500 focus:outline-none"
              />
              {query && (
                <button
                  onClick={() => setQuery('')}
                  className="absolute right-0 top-1/2 -translate-y-1/2 text-stone-400 hover:text-pearl-100"
                >
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>

            {/* Popular Curated Searches */}
            {!query && (
              <div className="mt-8">
                <p className="text-xs font-cinzel tracking-widest text-gold-400/80 mb-3 uppercase">
                  Popular Searches
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {POPULAR_SEARCHES.map((item) => (
                    <button
                      key={item}
                      onClick={() => handleSelectSuggestion(item)}
                      className="px-4 py-1.5 rounded-full border border-gold-500/20 bg-gold-500/5 hover:border-gold-400 hover:bg-gold-500/15 text-xs text-pearl-200 transition-all"
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Results Grid */}
          <div className="max-w-6xl mx-auto w-full px-6 flex-1 overflow-y-auto pb-12">
            {query.trim() && (
              <div>
                <p className="text-xs font-cinzel text-stone-400 mb-6 tracking-wider">
                  FOUND {filteredProducts.length} {filteredProducts.length === 1 ? 'HEIRLOOM' : 'HEIRLOOMS'} FOR "{query}"
                </p>

                {filteredProducts.length === 0 ? (
                  <div className="text-center py-16 space-y-3">
                    <p className="font-editorial text-2xl text-pearl-200">
                      No jewellery matched your search
                    </p>
                    <p className="text-xs text-stone-400 max-w-sm mx-auto">
                      Try searching with broader terms such as "Diamond", "Gold", "Necklace", or speak with our concierge for bespoke commissions.
                    </p>
                    <button
                      onClick={() => {
                        onClose();
                        navigate('/bespoke');
                      }}
                      className="mt-4 px-6 py-2.5 border border-gold-400 text-gold-300 text-xs font-cinzel tracking-widest hover:bg-gold-400 hover:text-obsidian-950 transition-colors"
                    >
                      BOOK BESPOKE CONSULTATION
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {filteredProducts.map((product) => (
                      <div
                        key={product.id}
                        onClick={() => handleSelectProduct(product.slug)}
                        className="group cursor-pointer bg-obsidian-900/60 border border-gold-500/15 rounded-sm overflow-hidden hover:border-gold-400/60 transition-all p-3"
                      >
                        <div className="relative aspect-square overflow-hidden rounded-sm bg-obsidian-950 mb-3">
                          <img
                            src={product.images[0]}
                            alt={product.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                          />
                          <div className="absolute top-2 left-2 bg-obsidian-950/80 px-2 py-0.5 border border-gold-500/20 text-[10px] text-gold-300 font-cinzel">
                            {product.purity}
                          </div>
                        </div>
                        <p className="text-[10px] uppercase font-cinzel text-gold-400 tracking-wider">
                          {product.category}
                        </p>
                        <h4 className="font-editorial text-base text-pearl-100 group-hover:text-gold-200 transition-colors line-clamp-1 mt-0.5">
                          {product.title}
                        </h4>
                        <div className="flex items-center justify-between mt-2 pt-2 border-t border-gold-500/10">
                          <span className="font-cinzel text-sm text-gold-300 font-semibold">
                            {formatPrice(product.price)}
                          </span>
                          <span className="text-[11px] text-stone-400 group-hover:text-gold-300 flex items-center gap-0.5 transition-colors">
                            View <ArrowRight className="w-3 h-3" />
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
