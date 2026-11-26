import React, { useState } from 'react';
import { Shield, Sparkles, AlertTriangle, Droplets, Ruler, CheckCircle2, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

const RING_SIZES = [
  { indian: '10', us: '5.25', diameter: '15.9 mm', circ: '50.0 mm' },
  { indian: '12', us: '6.0', diameter: '16.5 mm', circ: '51.9 mm' },
  { indian: '14', us: '6.75', diameter: '17.2 mm', circ: '54.0 mm' },
  { indian: '16', us: '7.5', diameter: '17.8 mm', circ: '56.0 mm' },
  { indian: '18', us: '8.25', diameter: '18.4 mm', circ: '57.8 mm' },
  { indian: '20', us: '9.0', diameter: '19.1 mm', circ: '60.0 mm' },
  { indian: '22', us: '9.75', diameter: '19.7 mm', circ: '61.9 mm' },
  { indian: '24', us: '10.75', diameter: '20.4 mm', circ: '64.1 mm' },
];

const BANGLE_SIZES = [
  { indian: '2.2', diameterInches: '2.125 in', diameterMm: '54.0 mm', circMm: '169.6 mm' },
  { indian: '2.4', diameterInches: '2.250 in', diameterMm: '57.2 mm', circMm: '179.6 mm' },
  { indian: '2.6', diameterInches: '2.375 in', diameterMm: '60.3 mm', circMm: '189.5 mm' },
  { indian: '2.8', diameterInches: '2.500 in', diameterMm: '63.5 mm', circMm: '199.5 mm' },
  { indian: '2.10', diameterInches: '2.625 in', diameterMm: '66.7 mm', circMm: '209.5 mm' },
];

export const JewelleryCarePage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'care' | 'size'>('care');

  return (
    <div className="min-h-screen bg-obsidian-950 text-pearl-100 pt-28 pb-24">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-6 mb-16 text-center">
        <span className="text-xs font-cinzel tracking-[0.3em] text-gold-400 uppercase inline-block border-b border-gold-500/30 pb-1 mb-4">
          PRESERVATION & FIT
        </span>
        <h1 className="font-editorial text-4xl sm:text-6xl text-pearl-100 font-light">
          Jewellery Care & <span className="text-gold-gradient italic font-normal">Sizing Atelier</span>
        </h1>
        <p className="mt-4 text-xs sm:text-sm text-stone-300 max-w-xl mx-auto font-light leading-relaxed">
          Heirlooms crafted to outlive generations require thoughtful stewardship. Discover professional protocols to protect your 22K gold, polki, and solitaires.
        </p>

        {/* Tab Toggle */}
        <div className="flex justify-center mt-8 gap-4">
          <button
            onClick={() => setActiveTab('care')}
            className={`px-6 py-2.5 text-xs font-cinzel tracking-wider uppercase border rounded-sm transition-all ${
              activeTab === 'care'
                ? 'border-gold-400 bg-gold-500/20 text-gold-300 font-bold'
                : 'border-gold-500/20 text-stone-400 hover:text-white'
            }`}
          >
            Care & Maintenance Guide
          </button>
          <button
            id="size-guide"
            onClick={() => setActiveTab('size')}
            className={`px-6 py-2.5 text-xs font-cinzel tracking-wider uppercase border rounded-sm transition-all ${
              activeTab === 'size'
                ? 'border-gold-400 bg-gold-500/20 text-gold-300 font-bold'
                : 'border-gold-500/20 text-stone-400 hover:text-white'
            }`}
          >
            Ring & Bangle Size Guide
          </button>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6">
        {activeTab === 'care' ? (
          <div className="space-y-12">
            {/* Critical Care Guidelines */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Polki & Kundan Care (Highest Precaution) */}
              <div className="p-8 rounded-sm bg-obsidian-900/50 border border-gold-500/20 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded bg-amber-500/10 border border-amber-400/30 flex items-center justify-center text-amber-400">
                    <AlertTriangle className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-cinzel text-base text-gold-300 font-bold">
                      Polki & Kundan Safeguards
                    </h3>
                    <span className="text-[10px] text-stone-400 uppercase font-cinzel">Strictly Zero Water Contact</span>
                  </div>
                </div>
                <p className="text-xs text-stone-300 leading-relaxed font-light">
                  Uncut Polki diamonds rest atop pure 24K gold foil (Kundan) and organic shellac. Water, steam, or liquid cleansers will seep into the setting, cloud the foil, and permanently dull the mirror effect.
                </p>
                <ul className="text-xs text-stone-400 space-y-1.5 list-disc pl-4 font-light">
                  <li>Never immerse in water or ultrasonic baths.</li>
                  <li>Clean gently using a dry, lint-free suede cloth.</li>
                  <li>Store in airtight velvet pouches with silica moisture packets.</li>
                </ul>
              </div>

              {/* Diamond Solitaire Care */}
              <div className="p-8 rounded-sm bg-obsidian-900/50 border border-gold-500/20 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center text-cyan-400">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-cinzel text-base text-cyan-200 font-bold">
                      Solitaire Diamond Care
                    </h3>
                    <span className="text-[10px] text-stone-400 uppercase font-cinzel">Preserving Fire & Scintillation</span>
                  </div>
                </div>
                <p className="text-xs text-stone-300 leading-relaxed font-light">
                  Diamonds naturally attract body oils and lotion residues, forming a film over the pavilion facets. Routine gentle cleansing restores maximum light reflection.
                </p>
                <ul className="text-xs text-stone-400 space-y-1.5 list-disc pl-4 font-light">
                  <li>Soak in lukewarm water with mild dish soap for 10 minutes.</li>
                  <li>Brush gently around prongs with an extra-soft baby toothbrush.</li>
                  <li>Rinse under warm running water and pat dry with microfiber.</li>
                </ul>
              </div>

              {/* 22K & 24K Pure Gold Care */}
              <div className="p-8 rounded-sm bg-obsidian-900/50 border border-gold-500/20 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded bg-gold-500/10 border border-gold-400/30 flex items-center justify-center text-gold-300">
                    <Shield className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-cinzel text-base text-gold-300 font-bold">
                      22K & 24K Sovereign Gold
                    </h3>
                    <span className="text-[10px] text-stone-400 uppercase font-cinzel">Preventing Abrasions & Scratches</span>
                  </div>
                </div>
                <p className="text-xs text-stone-300 leading-relaxed font-light">
                  High-karat gold is inherently softer than alloyed metals. While it never rusts or tarnishes, forceful impacts or harsh chemicals can alter its hand-chiseled Nakshi contours.
                </p>
                <ul className="text-xs text-stone-400 space-y-1.5 list-disc pl-4 font-light">
                  <li>Avoid wearing during gym, swimming pools, or sports activities.</li>
                  <li>Keep away from household chlorine bleach and harsh detergents.</li>
                  <li>Take advantage of SVARNA's complimentary annual ultrasonic spa.</li>
                </ul>
              </div>

              {/* Emeralds & Pearls (Porous Gems) */}
              <div className="p-8 rounded-sm bg-obsidian-900/50 border border-gold-500/20 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded bg-emerald-500/10 border border-emerald-400/30 flex items-center justify-center text-emerald-400">
                    <Droplets className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-cinzel text-base text-emerald-300 font-bold">
                      Emeralds & Basra Pearls
                    </h3>
                    <span className="text-[10px] text-stone-400 uppercase font-cinzel">Last On, First Off Rule</span>
                  </div>
                </div>
                <p className="text-xs text-stone-300 leading-relaxed font-light">
                  Pearls and natural emeralds are organic and porous. Perfumes, hairsprays, and alcohol-based cosmetics can erode the nacre or dry out natural cedarwood cedar-oil emerald treatments.
                </p>
                <ul className="text-xs text-stone-400 space-y-1.5 list-disc pl-4 font-light">
                  <li>Always apply makeup, perfume, and hairspray before putting on jewels.</li>
                  <li>Wipe with a damp soft chamois leather after every wearing.</li>
                  <li>Store flat in separate silk-lined compartments.</li>
                </ul>
              </div>
            </div>

            {/* Salon Complimentary Spa Service */}
            <div className="p-8 rounded-sm bg-obsidian-900/80 border border-gold-400/30 text-center space-y-3">
              <h3 className="font-editorial text-3xl text-pearl-100">
                Lifetime Complimentary Spa Service
              </h3>
              <p className="text-xs text-stone-300 max-w-xl mx-auto font-light leading-relaxed">
                Bring any SVARNA creation to our Ahmedabad, Surat, Rajkot, or Vadodara flagship salons for complimentary inspection, prong tightening, steam cleaning, and ultrasonic rejuvenation.
              </p>
              <Link
                to="/stores"
                className="inline-block mt-2 px-6 py-2.5 bg-gold-metallic text-obsidian-950 font-cinzel font-bold text-xs tracking-wider uppercase rounded-sm hover:brightness-110"
              >
                Find Nearest Boutique
              </Link>
            </div>
          </div>
        ) : (
          /* Sizing Guide Tab */
          <div className="space-y-12">
            {/* Ring Size Chart */}
            <div className="p-8 rounded-sm bg-obsidian-900/50 border border-gold-500/20 space-y-6">
              <div className="flex items-center justify-between border-b border-gold-500/15 pb-4">
                <div>
                  <h3 className="font-editorial text-2xl text-pearl-100">
                    Indian Ring Size Chart
                  </h3>
                  <p className="text-xs text-stone-400 font-light">
                    Measure the inner diameter of an existing well-fitting ring in millimeters.
                  </p>
                </div>
                <Ruler className="w-6 h-6 text-gold-400" />
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left">
                  <thead>
                    <tr className="border-b border-gold-500/20 text-gold-300 font-cinzel">
                      <th className="py-2.5 px-3">Indian Size</th>
                      <th className="py-2.5 px-3">US Size</th>
                      <th className="py-2.5 px-3">Inner Diameter (mm)</th>
                      <th className="py-2.5 px-3">Inner Circumference (mm)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gold-500/10 text-stone-300">
                    {RING_SIZES.map((row) => (
                      <tr key={row.indian} className="hover:bg-gold-500/5">
                        <td className="py-2.5 px-3 font-cinzel font-bold text-gold-400">
                          {row.indian}
                        </td>
                        <td className="py-2.5 px-3">{row.us}</td>
                        <td className="py-2.5 px-3">{row.diameter}</td>
                        <td className="py-2.5 px-3">{row.circ}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Bangle Size Chart */}
            <div className="p-8 rounded-sm bg-obsidian-900/50 border border-gold-500/20 space-y-6">
              <div className="flex items-center justify-between border-b border-gold-500/15 pb-4">
                <div>
                  <h3 className="font-editorial text-2xl text-pearl-100">
                    Indian Bangle & Kada Size Chart
                  </h3>
                  <p className="text-xs text-stone-400 font-light">
                    Traditional Indian bangle sizing is expressed in inches and sixteenths (e.g. 2-4 = 2 inches + 4/16ths).
                  </p>
                </div>
                <Ruler className="w-6 h-6 text-gold-400" />
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left">
                  <thead>
                    <tr className="border-b border-gold-500/20 text-gold-300 font-cinzel">
                      <th className="py-2.5 px-3">Bangle Size</th>
                      <th className="py-2.5 px-3">Diameter (Inches)</th>
                      <th className="py-2.5 px-3">Diameter (mm)</th>
                      <th className="py-2.5 px-3">Circumference (mm)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gold-500/10 text-stone-300">
                    {BANGLE_SIZES.map((row) => (
                      <tr key={row.indian} className="hover:bg-gold-500/5">
                        <td className="py-2.5 px-3 font-cinzel font-bold text-gold-400">
                          {row.indian}
                        </td>
                        <td className="py-2.5 px-3">{row.diameterInches}</td>
                        <td className="py-2.5 px-3">{row.diameterMm}</td>
                        <td className="py-2.5 px-3">{row.circMm}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
