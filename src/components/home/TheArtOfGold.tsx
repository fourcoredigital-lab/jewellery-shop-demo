import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck, Sparkles, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const GOLD_STANDARDS = [
  {
    karat: '24K Sovereign Gold',
    purity: '99.9% Pure Elemental Gold',
    hallmark: 'BIS 999 Government Stamp',
    usage: 'Pure filigree heirlooms, sacred medallions, investment sovereign bars',
    characteristics: 'Luminous deep yellow hue, malleable, zero alloy dilution',
    highlight: 'Purest form known to antiquity',
  },
  {
    karat: '22K Royal Gold',
    purity: '91.6% Pure Gold (BIS 916)',
    hallmark: 'BIS 916 Government Stamp',
    usage: 'Ancestral temple necklaces, grand rani haars, handcrafted kadas',
    characteristics: 'The golden standard of royal Indian bridal jewellery with structural strength',
    highlight: 'Classic Indian heritage benchmark',
  },
  {
    karat: '18K Haute Joaillerie',
    purity: '75.0% Fine Gold',
    hallmark: 'BIS 750 Stamp',
    usage: 'Solitaire diamond rings, pavé necklaces, modern luxury bracelets',
    characteristics: 'Engineered for exceptional diamond claw retention in Yellow, Rose & White gold',
    highlight: 'Preferred for high-carat diamonds',
  },
];

export const TheArtOfGold: React.FC = () => {
  const [activeTab, setActiveTab] = useState(1); // default 22K

  return (
    <section className="py-28 md:py-36 bg-obsidian-950 text-pearl-100 relative overflow-hidden border-b border-gold-500/15">
      {/* Background Radiance */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-gold-500/10 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Tag */}
        <div className="text-center mb-6">
          <span className="text-xs font-cinzel tracking-[0.3em] text-gold-400 uppercase inline-block border-b border-gold-500/30 pb-1">
            METALLURGICAL ARTISTRY
          </span>
        </div>

        {/* Headline */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-editorial text-4xl sm:text-5xl md:text-6xl text-pearl-100 font-light leading-tight">
            Gold Is Not Just Precious.
            <br />
            <span className="text-gold-gradient italic font-normal">It Is Personal.</span>
          </h2>
          <p className="mt-4 text-xs sm:text-sm text-stone-300 font-light leading-relaxed">
            In Indian tradition, gold is auspicious—born from the rays of Surya itself. At SVARNA, every gram is strictly hallmarked under the Bureau of Indian Standards (BIS) to ensure unconditional purity.
          </p>
        </div>

        {/* Content Layout: Visual & Interactive Purity Selector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column: Cinematic Gold Macro Visual with Floating Cutout */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative aspect-[4/5] rounded-sm overflow-hidden border border-gold-400/30 shadow-2xl bg-obsidian-900 group">
              <img
                src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=1200&auto=format&fit=crop"
                alt="22K Handcrafted Indian Gold"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950/80 via-transparent to-transparent" />

              <div className="absolute top-6 left-6 bg-obsidian-950/90 border border-gold-400/40 px-3.5 py-1.5 text-xs font-cinzel text-gold-300">
                BIS CERTIFIED PURITY ASSURANCE
              </div>

              <div className="absolute bottom-6 left-6 right-6">
                <span className="text-[10px] font-cinzel tracking-widest text-gold-400 uppercase">
                  THE RADIANCE OF 22 KARATS
                </span>
                <p className="font-editorial text-xl sm:text-2xl text-pearl-100 mt-1">
                  "Gold softens to the warmth of the wearer’s pulse, capturing a lifetime of celebrations."
                </p>
              </div>
            </div>

            {/* Overlapping Floating Gold Texture */}
            <motion.div
              animate={{ y: [-10, 10, -10] }}
              transition={{ repeat: Infinity, duration: 7, ease: 'easeInOut' }}
              className="hidden sm:block absolute -bottom-8 -right-8 w-44 h-44 rounded-sm overflow-hidden border-2 border-gold-400/40 bg-obsidian-950 shadow-2xl z-20 p-1"
            >
              <img
                src="https://images.unsplash.com/photo-1611591475155-426c754d434f?q=80&w=600&auto=format&fit=crop"
                alt="Gold Bangle Texture"
                className="w-full h-full object-cover rounded-sm"
              />
            </motion.div>
          </motion.div>

          {/* Right Column: Karat Benchmark Breakdown */}
          <div className="lg:col-span-6 space-y-6 lg:pl-4">
            {/* Karat Tabs */}
            <div className="flex border-b border-gold-500/20 pb-2 gap-4">
              {GOLD_STANDARDS.map((std, i) => (
                <button
                  key={std.karat}
                  onClick={() => setActiveTab(i)}
                  className={`pb-2 text-xs sm:text-sm font-cinzel tracking-wider transition-all relative ${
                    activeTab === i
                      ? 'text-gold-300 font-bold'
                      : 'text-stone-400 hover:text-stone-200'
                  }`}
                >
                  {std.karat.split(' ')[0]}
                  {activeTab === i && (
                    <motion.div
                      layoutId="activeKaratLine"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-gold-400 shadow-[0_0_8px_#D4AF37]"
                    />
                  )}
                </button>
              ))}
            </div>

            {/* Active Karat Details Card */}
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="p-8 rounded-sm bg-obsidian-900/60 border border-gold-500/25 space-y-5"
            >
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-cinzel tracking-widest text-gold-400 uppercase">
                    {GOLD_STANDARDS[activeTab].highlight}
                  </span>
                  <h3 className="font-editorial text-3xl text-pearl-100">
                    {GOLD_STANDARDS[activeTab].karat}
                  </h3>
                </div>
                <div className="px-3 py-1 bg-gold-500/10 border border-gold-500/30 text-xs font-cinzel text-gold-300">
                  {GOLD_STANDARDS[activeTab].hallmark}
                </div>
              </div>

              <div className="space-y-3 text-xs text-stone-300 border-t border-gold-500/10 pt-4">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-gold-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="text-pearl-100 font-semibold">Purity Formulation: </span>
                    {GOLD_STANDARDS[activeTab].purity}
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-gold-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="text-pearl-100 font-semibold">Ideal Creation: </span>
                    {GOLD_STANDARDS[activeTab].usage}
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-gold-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="text-pearl-100 font-semibold">Aesthetic Property: </span>
                    {GOLD_STANDARDS[activeTab].characteristics}
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-4 border-t border-gold-500/15">
                <Link
                  to={`/catalog?collection=Gold%20Jewellery`}
                  className="w-full py-3.5 bg-gold-metallic text-obsidian-950 font-cinzel font-bold text-xs tracking-widest hover:brightness-110 transition-all uppercase flex items-center justify-center gap-2 rounded-sm"
                >
                  Explore Gold Collection <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
