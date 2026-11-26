import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { COLLECTIONS_DATA } from '../../data/products';

export const ExploreCollections: React.FC = () => {
  return (
    <section className="py-28 md:py-36 bg-obsidian-900 text-pearl-100 relative overflow-hidden border-b border-gold-500/15">
      {/* Background Ambience */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="text-xs font-cinzel tracking-[0.3em] text-gold-400 uppercase inline-block border-b border-gold-500/30 pb-1 mb-3">
              CURATED HEIRLOOMS
            </span>
            <h2 className="font-editorial text-4xl sm:text-5xl md:text-6xl text-pearl-100 font-light">
              Explore Our <span className="text-gold-gradient italic font-normal">Collections</span>
            </h2>
            <p className="text-xs md:text-sm text-stone-400 mt-2 max-w-lg font-light">
              Six signature realms of Indian high jewellery, each honoring a distinct royal aesthetic, metallurgical purity, and lapidary mastery.
            </p>
          </div>

          <Link
            to="/catalog"
            className="self-start md:self-end px-6 py-3 border border-gold-400/40 text-gold-300 hover:border-gold-300 hover:bg-gold-500/10 text-xs font-cinzel tracking-widest uppercase transition-all flex items-center gap-2 group"
          >
            View Complete Vault <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Asymmetrical Editorial Showcase Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Card 1: Gold Jewellery (Featured 7 columns wide) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="md:col-span-7 group relative"
          >
            <Link
              to={`/catalog?collection=${encodeURIComponent(COLLECTIONS_DATA[0].name)}`}
              className="block relative aspect-[16/11] overflow-hidden rounded-sm border border-gold-500/20 bg-obsidian-950"
            >
              <img
                src={COLLECTIONS_DATA[0].image}
                alt={COLLECTIONS_DATA[0].name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950 via-obsidian-950/40 to-transparent opacity-90 group-hover:opacity-80 transition-opacity" />

              <div className="absolute top-6 left-6 bg-obsidian-950/80 backdrop-blur-sm border border-gold-500/30 px-3 py-1 text-[10px] font-cinzel text-gold-300">
                {COLLECTIONS_DATA[0].purity}
              </div>

              <div className="absolute bottom-6 left-6 right-6">
                <span className="text-[11px] font-cinzel tracking-[0.2em] text-gold-400 uppercase">
                  HAUTE SOUVERAIN
                </span>
                <h3 className="font-editorial text-3xl sm:text-4xl text-pearl-100 mt-1 mb-2 group-hover:text-gold-200 transition-colors">
                  {COLLECTIONS_DATA[0].name}
                </h3>
                <p className="text-xs text-stone-300 line-clamp-2 max-w-md font-light">
                  {COLLECTIONS_DATA[0].desc}
                </p>
                <div className="mt-4 flex items-center gap-2 text-xs font-cinzel text-gold-300 group-hover:translate-x-1 transition-transform">
                  <span>Explore Gold Suite</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </Link>
          </motion.div>

          {/* Card 2: Diamond Jewellery (5 columns wide) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="md:col-span-5 group relative"
          >
            <Link
              to={`/catalog?collection=${encodeURIComponent(COLLECTIONS_DATA[1].name)}`}
              className="block relative aspect-[16/11] md:aspect-auto md:h-full overflow-hidden rounded-sm border border-gold-500/20 bg-obsidian-950"
            >
              <img
                src={COLLECTIONS_DATA[1].image}
                alt={COLLECTIONS_DATA[1].name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950 via-obsidian-950/40 to-transparent opacity-90 group-hover:opacity-80 transition-opacity" />

              <div className="absolute top-6 left-6 bg-obsidian-950/80 backdrop-blur-sm border border-gold-500/30 px-3 py-1 text-[10px] font-cinzel text-gold-300">
                {COLLECTIONS_DATA[1].purity}
              </div>

              <div className="absolute bottom-6 left-6 right-6">
                <span className="text-[11px] font-cinzel tracking-[0.2em] text-gold-400 uppercase">
                  SOLITAIRE ARCHITECTURE
                </span>
                <h3 className="font-editorial text-3xl sm:text-4xl text-pearl-100 mt-1 mb-2 group-hover:text-gold-200 transition-colors">
                  {COLLECTIONS_DATA[1].name}
                </h3>
                <p className="text-xs text-stone-300 line-clamp-2 font-light">
                  {COLLECTIONS_DATA[1].desc}
                </p>
                <div className="mt-4 flex items-center gap-2 text-xs font-cinzel text-gold-300 group-hover:translate-x-1 transition-transform">
                  <span>Discover Diamonds</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </Link>
          </motion.div>

          {/* Card 3: Bridal Jewellery (5 columns wide) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="md:col-span-5 group relative"
          >
            <Link
              to={`/catalog?collection=${encodeURIComponent(COLLECTIONS_DATA[2].name)}`}
              className="block relative aspect-[16/11] md:aspect-auto md:h-full overflow-hidden rounded-sm border border-gold-500/20 bg-obsidian-950"
            >
              <img
                src={COLLECTIONS_DATA[2].image}
                alt={COLLECTIONS_DATA[2].name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-burgundy-950 via-burgundy-950/40 to-transparent opacity-90 group-hover:opacity-85 transition-opacity" />

              <div className="absolute top-6 left-6 bg-burgundy-900/80 backdrop-blur-sm border border-gold-500/30 px-3 py-1 text-[10px] font-cinzel text-gold-300">
                {COLLECTIONS_DATA[2].purity}
              </div>

              <div className="absolute bottom-6 left-6 right-6">
                <span className="text-[11px] font-cinzel tracking-[0.2em] text-gold-400 uppercase">
                  THE ROYAL TROUSSEAU
                </span>
                <h3 className="font-editorial text-3xl sm:text-4xl text-pearl-100 mt-1 mb-2 group-hover:text-gold-200 transition-colors">
                  {COLLECTIONS_DATA[2].name}
                </h3>
                <p className="text-xs text-stone-300 line-clamp-2 font-light">
                  {COLLECTIONS_DATA[2].desc}
                </p>
                <div className="mt-4 flex items-center gap-2 text-xs font-cinzel text-gold-300 group-hover:translate-x-1 transition-transform">
                  <span>Enter Bridal Suite</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </Link>
          </motion.div>

          {/* Card 4: Temple Jewellery (7 columns wide) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="md:col-span-7 group relative"
          >
            <Link
              to={`/catalog?collection=${encodeURIComponent(COLLECTIONS_DATA[3].name)}`}
              className="block relative aspect-[16/11] overflow-hidden rounded-sm border border-gold-500/20 bg-obsidian-950"
            >
              <img
                src={COLLECTIONS_DATA[3].image}
                alt={COLLECTIONS_DATA[3].name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950 via-obsidian-950/40 to-transparent opacity-90 group-hover:opacity-80 transition-opacity" />

              <div className="absolute top-6 left-6 bg-obsidian-950/80 backdrop-blur-sm border border-gold-500/30 px-3 py-1 text-[10px] font-cinzel text-gold-300">
                {COLLECTIONS_DATA[3].purity}
              </div>

              <div className="absolute bottom-6 left-6 right-6">
                <span className="text-[11px] font-cinzel tracking-[0.2em] text-gold-400 uppercase">
                  SACRED NAKSHI SCULPTURE
                </span>
                <h3 className="font-editorial text-3xl sm:text-4xl text-pearl-100 mt-1 mb-2 group-hover:text-gold-200 transition-colors">
                  {COLLECTIONS_DATA[3].name}
                </h3>
                <p className="text-xs text-stone-300 line-clamp-2 max-w-md font-light">
                  {COLLECTIONS_DATA[3].desc}
                </p>
                <div className="mt-4 flex items-center gap-2 text-xs font-cinzel text-gold-300 group-hover:translate-x-1 transition-transform">
                  <span>Explore Temple Sacred Art</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </Link>
          </motion.div>

          {/* Cards 5 & 6: Polki & Kundan (6 columns each) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="md:col-span-6 group relative"
          >
            <Link
              to={`/catalog?collection=${encodeURIComponent(COLLECTIONS_DATA[4].name)}`}
              className="block relative aspect-[16/10] overflow-hidden rounded-sm border border-gold-500/20 bg-obsidian-950"
            >
              <img
                src={COLLECTIONS_DATA[4].image}
                alt={COLLECTIONS_DATA[4].name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950 via-obsidian-950/40 to-transparent opacity-90 group-hover:opacity-80 transition-opacity" />

              <div className="absolute bottom-6 left-6 right-6">
                <span className="text-[11px] font-cinzel tracking-[0.2em] text-gold-400 uppercase">
                  MUGHAL UNCTUT DIAMONDS
                </span>
                <h3 className="font-editorial text-2xl sm:text-3xl text-pearl-100 mt-1 mb-1 group-hover:text-gold-200 transition-colors">
                  {COLLECTIONS_DATA[4].name}
                </h3>
                <p className="text-xs text-stone-300 line-clamp-1 font-light">
                  {COLLECTIONS_DATA[4].desc}
                </p>
                <div className="mt-3 flex items-center gap-2 text-xs font-cinzel text-gold-300 group-hover:translate-x-1 transition-transform">
                  <span>View Polki Vault</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="md:col-span-6 group relative"
          >
            <Link
              to={`/catalog?collection=${encodeURIComponent(COLLECTIONS_DATA[5].name)}`}
              className="block relative aspect-[16/10] overflow-hidden rounded-sm border border-gold-500/20 bg-obsidian-950"
            >
              <img
                src={COLLECTIONS_DATA[5].image}
                alt={COLLECTIONS_DATA[5].name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950 via-obsidian-950/40 to-transparent opacity-90 group-hover:opacity-80 transition-opacity" />

              <div className="absolute bottom-6 left-6 right-6">
                <span className="text-[11px] font-cinzel tracking-[0.2em] text-gold-400 uppercase">
                  JADAU & MEENAKARI
                </span>
                <h3 className="font-editorial text-2xl sm:text-3xl text-pearl-100 mt-1 mb-1 group-hover:text-gold-200 transition-colors">
                  {COLLECTIONS_DATA[5].name}
                </h3>
                <p className="text-xs text-stone-300 line-clamp-1 font-light">
                  {COLLECTIONS_DATA[5].desc}
                </p>
                <div className="mt-3 flex items-center gap-2 text-xs font-cinzel text-gold-300 group-hover:translate-x-1 transition-transform">
                  <span>View Kundan Vault</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
