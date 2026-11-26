import React from 'react';
import { motion } from 'framer-motion';
import { Crown, Award, ShieldCheck, Sparkles, Quote } from 'lucide-react';
import { Link } from 'react-router-dom';

const PRESS_ACCOLADES = [
  {
    publication: 'VOGUE INDIA',
    quote: 'SVARNA redefines contemporary Indian luxury with the grandeur of royal Patiala vaults and the razor-sharp refinement of Place Vendôme.',
  },
  {
    publication: 'HARPER’S BAZAAR',
    quote: 'The Padmavati Polki Choker is quite simply the most breath-taking piece of high jewellery crafted in the subcontinent this decade.',
  },
  {
    publication: 'ARCHITECTURAL DIGEST',
    quote: 'Walking into their Sindhu Bhavan Road atelier in Ahmedabad is akin to entering a sanctum where time slows down and metallurgy ascends to fine art.',
  },
];

export const BrandHeritageStory: React.FC = () => {
  return (
    <section className="py-28 md:py-36 bg-obsidian-950 text-pearl-100 relative overflow-hidden border-b border-gold-500/15">
      {/* Background Decor */}
      <div className="absolute top-1/3 right-10 w-[600px] h-[600px] bg-gold-500/5 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Heritage Story Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 space-y-6"
          >
            <span className="text-xs font-cinzel tracking-[0.3em] text-gold-400 uppercase inline-block border-b border-gold-500/30 pb-1">
              THE HOUSE OF SVARNA
            </span>
            <h2 className="font-editorial text-4xl sm:text-5xl md:text-6xl text-pearl-100 font-light leading-tight">
              A Symphony of Heritage & <span className="text-gold-gradient italic font-normal">Modern Majesty</span>
            </h2>
            <p className="text-xs sm:text-sm text-stone-300 font-light leading-relaxed">
              Founded in 1968 in the historic jeweler quarters of Ahmedabad’s Manek Chowk and Rajkot’s Soni Bazar, and elevated to international acclaim with flagship salons across Ahmedabad, Surat, Rajkot, and Vadodara, SVARNA embodies the living soul of Royal Gujarat jewellery.
            </p>
            <p className="text-xs sm:text-sm text-stone-300 font-light leading-relaxed">
              Every creation begins as a hand-painted watercolor gouache rendering, taking inspiration from temple architecture, Mughal miniature paintings, and royal Indian coronation regalia. We refuse mass production—each design is strictly limited or unique.
            </p>

            <div className="grid grid-cols-3 gap-6 pt-4 border-t border-gold-500/15">
              <div>
                <span className="font-editorial text-3xl sm:text-4xl text-gold-300 font-bold block">
                  50+
                </span>
                <span className="text-[10px] font-cinzel tracking-wider text-stone-400 uppercase">
                  Years of Royalty
                </span>
              </div>
              <div>
                <span className="font-editorial text-3xl sm:text-4xl text-gold-300 font-bold block">
                  100%
                </span>
                <span className="text-[10px] font-cinzel tracking-wider text-stone-400 uppercase">
                  BIS Hallmarked
                </span>
              </div>
              <div>
                <span className="font-editorial text-3xl sm:text-4xl text-gold-300 font-bold block">
                  240+
                </span>
                <span className="text-[10px] font-cinzel tracking-wider text-stone-400 uppercase">
                  Hours Per Heirloom
                </span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative aspect-[4/5] rounded-sm overflow-hidden border border-gold-500/30 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=1200&auto=format&fit=crop"
                alt="SVARNA High Jewellery Model"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <span className="text-[10px] font-cinzel text-gold-300 tracking-widest uppercase">
                  EDITORIAL ARCHIVE • MUMBAI SALON
                </span>
                <p className="font-editorial text-xl text-pearl-100 italic mt-0.5">
                  "Jewellery that doesn't just ornament, but transforms."
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Press Accolades Carousel / Grid */}
        <div className="pt-12 border-t border-gold-500/20">
          <div className="text-center mb-10">
            <span className="text-[10px] font-cinzel tracking-[0.3em] text-gold-400 uppercase">
              CRITICAL ACCLAIM & EDITORIAL PRAISE
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PRESS_ACCOLADES.map((item, i) => (
              <div
                key={item.publication}
                className="p-6 rounded-sm bg-obsidian-900/40 border border-gold-500/15 flex flex-col justify-between"
              >
                <div>
                  <Quote className="w-6 h-6 text-gold-400/50 mb-3" />
                  <p className="font-editorial text-lg text-pearl-100 italic leading-relaxed">
                    "{item.quote}"
                  </p>
                </div>
                <div className="mt-6 pt-3 border-t border-gold-500/10">
                  <span className="font-cinzel text-xs tracking-widest text-gold-300 font-bold uppercase">
                    {item.publication}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
