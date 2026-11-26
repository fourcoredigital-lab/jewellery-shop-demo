import React from 'react';
import { motion } from 'framer-motion';
import { Crown, Sparkles, Award, ShieldCheck, HeartHandshake, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';

export const OurStoryPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-obsidian-950 text-pearl-100 pt-28 pb-24">
      {/* Hero */}
      <div className="max-w-7xl mx-auto px-6 mb-20 text-center">
        <span className="text-xs font-cinzel tracking-[0.3em] text-gold-400 uppercase inline-block border-b border-gold-500/30 pb-1 mb-4">
          CHRONICLES OF THE ROYAL HOUSE
        </span>
        <h1 className="font-editorial text-4xl sm:text-6xl md:text-7xl text-pearl-100 font-light max-w-4xl mx-auto leading-tight">
          Where Heritage Meets the <span className="text-gold-gradient italic font-normal">Sublime Art of Modern Luxury</span>
        </h1>
        <p className="mt-6 text-xs sm:text-base text-stone-300 max-w-2xl mx-auto font-light leading-relaxed">
          For over half a century, SVARNA has preserved the sacred heritage of royal Indian goldsmithing, elevating ancestral jewelry crafts into timeless international haute joaillerie.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-6 space-y-24">
        {/* Story Chapter 1: The Genesis */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="text-xs font-cinzel tracking-widest text-gold-400 uppercase">
              1968 • CHAPTER I
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl text-pearl-100">
              The Vault of Manek Chowk & Soni Bazar
            </h2>
            <p className="text-xs sm:text-sm text-stone-300 font-light leading-relaxed">
              In 1968, amidst the historic goldsmith alleyways of Ahmedabad’s Manek Chowk and Rajkot’s Soni Bazar, master goldsmith Vallabhdas Zaveri founded a quiet atelier dedicated to a singular obsession: resurrecting the royal jewellery techniques of Saurashtra, Kutch, and Patan royal courts.
            </p>
            <p className="text-xs sm:text-sm text-stone-300 font-light leading-relaxed">
              While mass machinery began flooding the 20th century market, SVARNA made an unyielding pledge: every piece must be shaped entirely by human hands, using pure 22K sovereign gold and natural, unheated gemstones.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] rounded-sm overflow-hidden border border-gold-500/30 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=1200&auto=format&fit=crop"
                alt="Goldsmith Atelier Crafting"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950/80 via-transparent to-transparent" />
            </div>
          </div>
        </div>

        {/* Story Chapter 2: The Art of Jadau & Meenakari */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="relative aspect-[4/3] rounded-sm overflow-hidden border border-gold-500/30 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?q=80&w=1200&auto=format&fit=crop"
                alt="Royal Meenakari Enameling"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950/80 via-transparent to-transparent" />
            </div>
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
            <span className="text-xs font-cinzel tracking-widest text-gold-400 uppercase">
              DYNASTIC CRAFT • CHAPTER II
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl text-pearl-100">
              The Seven Hereditary Families
            </h2>
            <p className="text-xs sm:text-sm text-stone-300 font-light leading-relaxed">
              Today, SVARNA partners exclusively with seven hereditary karigar lineages across Jaipur, Bikaner, Thanjavur, and West Bengal. These master artisans pass secret formulations of 24K gold foil setting and vitreous mineral enameling from father to son.
            </p>
            <p className="text-xs sm:text-sm text-stone-300 font-light leading-relaxed">
              A single Polki bridal necklace involves seven distinct specialists: the Chitera (designer), Ghaaria (engraver), Meenakar (enameller), Jadia (stone setter), and Patua (stringer of Basra pearls).
            </p>
          </div>
        </div>

        {/* Story Chapter 3: Ethical Luxury & Hallmarking */}
        <div className="p-8 sm:p-12 rounded-sm bg-obsidian-900/40 border border-gold-500/20 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-3">
            <div className="w-12 h-12 rounded bg-gold-500/10 border border-gold-400/40 flex items-center justify-center text-gold-300">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="font-cinzel text-base text-pearl-100 font-semibold">
              BIS 916 & 999 Assured
            </h3>
            <p className="text-xs text-stone-400 leading-relaxed font-light">
              We never compromise. Every milligram of gold undergoes XRF spectrometry and laser assaying under the Bureau of Indian Standards with unique traceable HUID certificates.
            </p>
          </div>

          <div className="space-y-3">
            <div className="w-12 h-12 rounded bg-gold-500/10 border border-gold-400/40 flex items-center justify-center text-gold-300">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="font-cinzel text-base text-pearl-100 font-semibold">
              Kimberley Certified Solitaires
            </h3>
            <p className="text-xs text-stone-400 leading-relaxed font-light">
              100% of our diamonds are ethically mined, conflict-free, and graded with GIA/IGI triple-excellent cuts, with zero tolerance for compromised origins.
            </p>
          </div>

          <div className="space-y-3">
            <div className="w-12 h-12 rounded bg-gold-500/10 border border-gold-400/40 flex items-center justify-center text-gold-300">
              <HeartHandshake className="w-6 h-6" />
            </div>
            <h3 className="font-cinzel text-base text-pearl-100 font-semibold">
              Artisan Patronage Fund
            </h3>
            <p className="text-xs text-stone-400 leading-relaxed font-light">
              A fixed 5% endowment from every heirloom commissioned goes toward medical healthcare, education, and apprentice stipends for our artisan families in Rajasthan and Tamil Nadu.
            </p>
          </div>
        </div>

        {/* Closing CTA */}
        <div className="text-center pt-8">
          <Link
            to="/catalog"
            className="inline-block px-8 py-4 bg-gold-metallic text-obsidian-950 font-cinzel font-bold text-xs tracking-widest uppercase rounded-sm hover:brightness-110 transition-all shadow-[0_0_20px_rgba(212,175,55,0.25)]"
          >
            Explore the Royal Archive
          </Link>
        </div>
      </div>
    </div>
  );
};
