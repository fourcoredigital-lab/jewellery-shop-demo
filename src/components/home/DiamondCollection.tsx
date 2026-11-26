import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, Award, Gem } from 'lucide-react';
import { Link } from 'react-router-dom';
import { INITIAL_PRODUCTS } from '../../data/products';
import { useCurrency } from '../../context/CurrencyContext';

export const DiamondCollection: React.FC = () => {
  const { formatPrice } = useCurrency();

  // Filter 4 diamond pieces
  const diamondPieces = INITIAL_PRODUCTS.filter((p) => p.collection === 'Diamond Jewellery').slice(0, 4);

  return (
    <section className="py-28 md:py-36 bg-obsidian-950 text-pearl-100 relative overflow-hidden border-b border-gold-500/15">
      {/* Dark Luxury Diamond Lighting Effects */}
      <div className="absolute top-1/4 right-1/4 w-[600px] h-[600px] bg-cyan-500/5 rounded-full blur-[180px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[500px] h-[500px] bg-gold-500/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Tag */}
        <div className="text-center mb-6">
          <span className="text-xs font-cinzel tracking-[0.3em] text-cyan-200 uppercase inline-block border-b border-cyan-400/30 pb-1">
            GIA & IGI CERTIFIED DIAMONDS
          </span>
        </div>

        {/* Section Headline */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-editorial text-4xl sm:text-5xl md:text-6xl text-pearl-100 font-light">
            Brilliance <span className="text-champagne-gradient italic font-normal">Beyond Time</span>
          </h2>
          <p className="mt-4 text-xs sm:text-sm text-stone-300 font-light max-w-xl mx-auto leading-relaxed">
            From the historic Golconda mines to modern ethical laboratories, only diamonds of supreme fire, triple-excellent cuts, and exceptional crystal purity enter the SVARNA vault.
          </p>
        </div>

        {/* 4-Item Diamond Gallery Showcase */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {diamondPieces.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="group bg-obsidian-900/50 border border-gold-500/15 rounded-sm p-4 hover:border-cyan-400/50 hover:shadow-[0_0_30px_rgba(34,211,238,0.1)] transition-all flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-square overflow-hidden rounded-sm bg-obsidian-950 mb-4 border border-gold-500/10">
                  <img
                    src={product.images[0]}
                    alt={product.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute top-2.5 left-2.5 bg-obsidian-950/80 backdrop-blur-sm border border-cyan-400/30 px-2 py-0.5 text-[9px] font-cinzel text-cyan-200">
                    {product.diamondSpecs?.clarity || 'VVS1'} • {product.diamondSpecs?.color || 'D-E'}
                  </div>
                </div>

                <span className="text-[10px] font-cinzel tracking-widest text-gold-400 uppercase">
                  {product.category}
                </span>
                <h3 className="font-editorial text-xl text-pearl-100 group-hover:text-cyan-200 transition-colors mt-0.5 line-clamp-1">
                  {product.title}
                </h3>
                <p className="text-[11px] text-stone-400 line-clamp-1 mt-1">
                  {product.subtitle}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-gold-500/10 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-stone-500 font-cinzel block">HEIRLOOM VALUE</span>
                  <span className="font-cinzel text-base font-bold text-gold-300">
                    {formatPrice(product.price)}
                  </span>
                </div>
                <Link
                  to={`/product/${product.slug}`}
                  className="px-3 py-1.5 border border-gold-500/30 text-[11px] font-cinzel text-pearl-200 group-hover:border-cyan-400 group-hover:text-cyan-200 transition-colors flex items-center gap-1"
                >
                  Inspect <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 text-center">
          <Link
            to="/catalog?collection=Diamond%20Jewellery"
            className="inline-flex items-center gap-2 px-8 py-3.5 border border-cyan-400/40 text-cyan-200 hover:bg-cyan-500/10 text-xs font-cinzel tracking-widest uppercase transition-all rounded-sm shadow-[0_0_20px_rgba(34,211,238,0.15)]"
          >
            <Gem className="w-4 h-4" /> Discover Complete Diamond Collection
          </Link>
        </div>
      </div>
    </section>
  );
};
