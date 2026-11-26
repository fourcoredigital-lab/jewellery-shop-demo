import React from 'react';
import { motion } from 'framer-motion';
import { Crown, Sparkles, ArrowRight, Calendar, HeartHandshake } from 'lucide-react';
import { Link } from 'react-router-dom';
import { INITIAL_PRODUCTS } from '../../data/products';
import { useCurrency } from '../../context/CurrencyContext';

export const BridalExperience: React.FC = () => {
  const { formatPrice } = useCurrency();

  // Curate 3 majestic bridal masterpieces
  const bridalHeirlooms = INITIAL_PRODUCTS.filter(
    (p) => p.collection === 'Bridal Jewellery' || p.category === 'Bridal Sets' || p.tags.includes('Royal Heirloom')
  ).slice(0, 3);

  return (
    <section className="py-28 md:py-36 bg-gradient-to-b from-burgundy-950 via-obsidian-950 to-burgundy-950 text-pearl-100 relative overflow-hidden border-b border-gold-500/20">
      {/* Deep Burgundy & Antique Gold Atmospheric Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[900px] h-[600px] bg-burgundy-800/20 rounded-full blur-[200px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-gold-500/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Editorial Section Crest */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold-400/30 bg-burgundy-900/60 backdrop-blur-sm">
            <Crown className="w-3.5 h-3.5 text-gold-400" />
            <span className="text-[10px] font-cinzel tracking-[0.25em] text-gold-300 uppercase font-semibold">
              THE ROYAL INDIAN TROUSSEAU
            </span>
            <Sparkles className="w-3.5 h-3.5 text-gold-400" />
          </div>
        </div>

        {/* Cinematic Headline */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-editorial text-4xl sm:text-5xl md:text-7xl text-pearl-100 font-light leading-[1.1]">
            For The Moments
            <br />
            <span className="text-gold-gradient italic font-normal">That Become Forever.</span>
          </h2>
          <p className="mt-4 text-xs sm:text-sm text-stone-300 font-light max-w-xl mx-auto leading-relaxed">
            Imperial Kundan sets with secret reverse Meenakari enamel, multi-strand Polki rani haars, and consecrated temple jewellery to crown the royal Indian bride.
          </p>
        </div>

        {/* Hero Bridal Editorial Feature (Split Layout) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-16">
          {/* Left: Full-scale Bridal Photography */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 relative"
          >
            <div className="relative aspect-[16/11] rounded-sm overflow-hidden border-2 border-gold-400/40 shadow-2xl bg-burgundy-950 group">
              <img
                src="https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?q=80&w=1200&auto=format&fit=crop"
                alt="Royal Indian Bridal Suite"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-burgundy-950 via-burgundy-950/30 to-transparent" />

              <div className="absolute top-6 left-6 bg-burgundy-900/90 border border-gold-400/30 px-3.5 py-1.5 text-xs font-cinzel text-gold-300">
                THE PATIALA RANI HAAR SUITE
              </div>

              <div className="absolute bottom-6 left-6 right-6">
                <span className="text-[10px] font-cinzel tracking-widest text-gold-400 uppercase">
                  COMPLETE 7-PIECE BRIDAL ENSEMBLE
                </span>
                <h3 className="font-editorial text-2xl sm:text-3xl text-pearl-100 mt-1 mb-2">
                  Choker, Rani Haar, Chandbalis, Maang Tikka, Haathphool & Nath
                </h3>
                <p className="text-xs text-stone-300 line-clamp-2 max-w-lg font-light">
                  Hand-crafted over 320 artisan hours with uncut syndicate Polki diamonds, Burmese rubies, and Colombian emerald beads.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right: Private Salon Consultation Card */}
          <div className="lg:col-span-5 space-y-6 lg:pl-4">
            <div className="p-8 rounded-sm bg-burgundy-900/40 border border-gold-400/30 backdrop-blur-md space-y-5">
              <span className="text-xs font-cinzel tracking-widest text-gold-400 uppercase flex items-center gap-1.5">
                <HeartHandshake className="w-4 h-4" /> BESPOKE BRIDAL PRIVILEGE
              </span>
              <h3 className="font-editorial text-3xl text-pearl-100 leading-tight">
                Curate Your Custom Nuptial Trousseau
              </h3>
              <p className="text-xs text-stone-300 leading-relaxed font-light">
                Our master jewellery architects and gemologists offer private appointments to coordinate your neckline silhouette with your bridal lehenga embroidery and heirloom jewels.
              </p>

              <div className="space-y-2.5 text-xs text-stone-300 border-t border-gold-500/20 pt-4">
                <p className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold-400" />
                  Private Salon VIP Suite with Champagne Service
                </p>
                <p className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold-400" />
                  3D CAD Renderings & Custom Stone Matching
                </p>
                <p className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold-400" />
                  BIS 916 & GIA Certification Documentation
                </p>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <Link
                  to="/bespoke"
                  className="w-full py-3 bg-gold-metallic text-obsidian-950 font-cinzel font-bold text-xs tracking-widest uppercase hover:brightness-110 transition-all flex items-center justify-center gap-2 rounded-sm"
                >
                  <Calendar className="w-3.5 h-3.5" /> Book Consultation
                </Link>
                <Link
                  to="/catalog?collection=Bridal%20Jewellery"
                  className="w-full py-3 border border-gold-400/40 text-gold-300 font-cinzel text-xs tracking-widest uppercase hover:bg-gold-500/10 transition-all text-center rounded-sm"
                >
                  Discover Bridal
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* 3 Featured Bridal Masterpieces Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {bridalHeirlooms.map((piece, i) => (
            <motion.div
              key={piece.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group bg-burgundy-950/60 border border-gold-500/20 rounded-sm p-4 hover:border-gold-400 transition-all"
            >
              <div className="relative aspect-square rounded-sm overflow-hidden bg-obsidian-950 mb-3 border border-gold-500/15">
                <img
                  src={piece.images[0]}
                  alt={piece.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-2.5 left-2.5 bg-obsidian-950/90 border border-gold-500/30 px-2 py-0.5 text-[9px] font-cinzel text-gold-300">
                  {piece.purity} • {piece.grossWeight}
                </div>
              </div>
              <p className="text-[10px] font-cinzel tracking-wider text-gold-400 uppercase">
                {piece.category}
              </p>
              <h4 className="font-editorial text-xl text-pearl-100 group-hover:text-gold-200 transition-colors line-clamp-1 mt-0.5">
                {piece.title}
              </h4>
              <div className="mt-3 pt-3 border-t border-gold-500/15 flex items-center justify-between">
                <span className="font-cinzel text-sm font-bold text-gold-300">
                  {formatPrice(piece.price)}
                </span>
                <Link
                  to={`/product/${piece.slug}`}
                  className="text-xs font-cinzel text-stone-300 group-hover:text-gold-300 flex items-center gap-1 transition-colors"
                >
                  View Details <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
