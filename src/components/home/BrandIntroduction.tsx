import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Shield, HeartHandshake, Eye } from 'lucide-react';

export const BrandIntroduction: React.FC = () => {
  return (
    <section id="brand-intro" className="relative py-28 md:py-36 bg-obsidian-950 text-pearl-100 overflow-hidden border-b border-gold-500/15">
      {/* Subtle Background Radial Gold Glow */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[600px] h-[600px] bg-gold-500/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Editorial Section Label */}
        <div className="text-center mb-8">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-xs font-cinzel tracking-[0.3em] text-gold-400 uppercase inline-block border-b border-gold-500/30 pb-1.5"
          >
            THE SVARNA PHILOSOPHY
          </motion.span>
        </div>

        {/* Large Editorial Headline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-4xl mx-auto mb-20"
        >
          <h2 className="font-editorial text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light leading-[1.15] text-pearl-100">
            More Than Jewellery.
            <br />
            <span className="text-gold-gradient italic font-normal">A Legacy of Forever.</span>
          </h2>
          <p className="mt-8 text-stone-300 font-sans text-base md:text-lg leading-relaxed max-w-2xl mx-auto font-light">
            In the ancient Indian tradition of <em>Abharana</em>, precious jewels were never mere embellishments—they were sacred conduits of divine energy, talismans of devotion, and ancestral heirlooms passed from mother to daughter across dynasties.
          </p>
        </motion.div>

        {/* Asymmetrical Editorial Composition with Floating Macro Photography */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Macro Jewellery Image with Golden Parallax Frame */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.9 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative aspect-[4/5] rounded-sm overflow-hidden border border-gold-500/30 shadow-2xl group">
              <img
                src="https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?q=80&w=1000&auto=format&fit=crop"
                alt="22K Handcrafted Indian Gold & Polki Detail"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <span className="text-[10px] font-cinzel tracking-widest text-gold-300 uppercase block mb-1">
                  ATELIER ARCHIVE #184
                </span>
                <p className="font-editorial text-xl text-pearl-100 italic">
                  "Each diamond is placed so that it captures sunlight by day and candlelight by night."
                </p>
              </div>
            </div>

            {/* Overlapping Floating Macro Cutout */}
            <motion.div
              animate={{ y: [-8, 8, -8] }}
              transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
              className="hidden sm:block absolute -bottom-10 -right-8 w-48 h-48 rounded-sm overflow-hidden border-2 border-gold-400/40 bg-obsidian-950 p-1 shadow-2xl z-20"
            >
              <img
                src="https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=500&auto=format&fit=crop"
                alt="Solitaire Diamond Setting"
                className="w-full h-full object-cover rounded-sm"
              />
            </motion.div>
          </motion.div>

          {/* Right Column: Three Pillars of Royal Craftsmanship */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="lg:col-span-6 space-y-8 lg:pl-6"
          >
            {/* Pillar 1 */}
            <div className="p-6 rounded-sm bg-obsidian-900/40 border border-gold-500/15 hover:border-gold-500/40 transition-all group">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-sm bg-gold-500/10 border border-gold-500/25 flex items-center justify-center text-gold-400 group-hover:bg-gold-500/20 transition-colors flex-shrink-0">
                  <Shield className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-cinzel text-base text-gold-300 font-semibold tracking-wide">
                    Ancestral Lineage & Living Ateliers
                  </h4>
                  <p className="text-xs text-stone-400 leading-relaxed mt-2 font-light">
                    Every piece is crafted in multi-generational artisan workshops in Jaipur, Thanjavur, and Mumbai, where goldsmith families have safeguarded royal Nakshi, Jadau, and Kundan traditions for over seven generations.
                  </p>
                </div>
              </div>
            </div>

            {/* Pillar 2 */}
            <div className="p-6 rounded-sm bg-obsidian-900/40 border border-gold-500/15 hover:border-gold-500/40 transition-all group">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-sm bg-gold-500/10 border border-gold-500/25 flex items-center justify-center text-gold-400 group-hover:bg-gold-500/20 transition-colors flex-shrink-0">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-cinzel text-base text-gold-300 font-semibold tracking-wide">
                    Conflict-Free & Certified Solitaires
                  </h4>
                  <p className="text-xs text-stone-400 leading-relaxed mt-2 font-light">
                    We select solely the top tier of diamonds—D-F exceptional color grades and VVS clarity—authenticated by the Gemological Institute of America (GIA) and International Gemological Institute (IGI).
                  </p>
                </div>
              </div>
            </div>

            {/* Pillar 3 */}
            <div className="p-6 rounded-sm bg-obsidian-900/40 border border-gold-500/15 hover:border-gold-500/40 transition-all group">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-sm bg-gold-500/10 border border-gold-500/25 flex items-center justify-center text-gold-400 group-hover:bg-gold-500/20 transition-colors flex-shrink-0">
                  <HeartHandshake className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-cinzel text-base text-gold-300 font-semibold tracking-wide">
                    Hallmarked Purity & Lifetime Guarantee
                  </h4>
                  <p className="text-xs text-stone-400 leading-relaxed mt-2 font-light">
                    Guaranteed BIS 916 (22-karat) and BIS 999 (24-karat) purity with government hallmark accreditation. Accompanied by lifetime buyback, complimentary annual ultrasonic cleaning, and heirloom insurance certification.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
