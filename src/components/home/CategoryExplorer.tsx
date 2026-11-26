import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CATEGORIES_DATA } from '../../data/products';

export const CategoryExplorer: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollAmount = clientWidth * 0.75;
      scrollRef.current.scrollTo({
        left: direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section className="py-24 md:py-32 bg-obsidian-950 text-pearl-100 relative overflow-hidden border-b border-gold-500/15">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header with Navigation Arrows */}
        <div className="flex items-end justify-between mb-12">
          <div>
            <span className="text-xs font-cinzel tracking-[0.3em] text-gold-400 uppercase inline-block border-b border-gold-500/30 pb-1 mb-2">
              PRECIOUS TAXONOMY
            </span>
            <h2 className="font-editorial text-4xl sm:text-5xl text-pearl-100 font-light">
              Discover by <span className="text-gold-gradient italic font-normal">Category</span>
            </h2>
            <p className="text-xs text-stone-400 mt-2 font-light">
              Swipe or explore our royal categories crafted in pure gold and conflict-free gemstones.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => scroll('left')}
              className="p-3 rounded-full border border-gold-500/25 text-stone-300 hover:text-gold-300 hover:border-gold-400 hover:bg-gold-500/10 transition-colors"
              aria-label="Previous categories"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => scroll('right')}
              className="p-3 rounded-full border border-gold-500/25 text-stone-300 hover:text-gold-300 hover:border-gold-400 hover:bg-gold-500/10 transition-colors"
              aria-label="Next categories"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Horizontal Scroll Track */}
        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto pb-6 scrollbar-none snap-x snap-mandatory"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {CATEGORIES_DATA.map((cat, idx) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className="snap-start flex-shrink-0 w-64 sm:w-72 group"
            >
              <Link
                to={`/catalog?category=${cat.name}`}
                className="block relative aspect-[3/4] overflow-hidden rounded-sm border border-gold-500/20 bg-obsidian-900 shadow-xl"
              >
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950 via-obsidian-950/25 to-transparent" />

                <div className="absolute top-4 right-4 bg-obsidian-950/80 backdrop-blur-sm border border-gold-500/30 px-2.5 py-0.5 text-[10px] font-cinzel text-gold-300">
                  {cat.count} PIECES
                </div>

                <div className="absolute bottom-5 left-5 right-5">
                  <span className="text-[10px] font-cinzel tracking-widest text-gold-400 uppercase">
                    {cat.tag}
                  </span>
                  <h3 className="font-editorial text-2xl text-pearl-100 group-hover:text-gold-200 transition-colors mt-0.5">
                    {cat.name}
                  </h3>
                  <div className="mt-2 flex items-center gap-1.5 text-xs font-cinzel text-gold-300 opacity-0 group-hover:opacity-100 transition-opacity">
                    <span>Explore Category</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
