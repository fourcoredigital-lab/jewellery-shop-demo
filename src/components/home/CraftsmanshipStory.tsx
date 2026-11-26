import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Hammer, Sparkles, Eye, ShieldCheck, Flame } from 'lucide-react';

const CRAFT_STEPS = [
  {
    step: '01',
    title: 'The Ancestral Goldsmith (Sonar Karigar)',
    desc: 'Using ancestral repoussé techniques, pure 22K and 24K gold is heated in charcoal crucibles and hand-hammered over pine resin beds to form sculpted temple reliefs and three-dimensional botanical motifs.',
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=1200&auto=format&fit=crop',
    icon: Flame,
  },
  {
    step: '02',
    title: 'Jadau & Pure Gold Foil Nesting (Kundan)',
    desc: 'Uncut syndicate Polki diamonds are set into recessed gold matrices lined with hyper-pure 24K gold foils (Kundan). Cold-welded by pressure without modern soldering, creating a luminous mirror bed beneath each gem.',
    image: 'https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?q=80&w=1200&auto=format&fit=crop',
    icon: Sparkles,
  },
  {
    step: '03',
    title: 'The Secret Reversible Meenakari',
    desc: 'On the reverse of royal wedding suites, master enamellers paint pulverized mineral glass into carved grooves, firing each color at 850°C to create vivid peacock blues, ruby reds, and emerald greens that touch the skin.',
    image: 'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?q=80&w=1200&auto=format&fit=crop',
    icon: Eye,
  },
  {
    step: '04',
    title: 'Microscopic Diamond Claw Setting',
    desc: 'In our contemporary diamond studio, solitaires are mounted under 40x stereoscopic microscopes, with hand-drawn prongs securing each stone for maximum light entry, brilliant scintillation, and zero optical distortion.',
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=1200&auto=format&fit=crop',
    icon: Hammer,
  },
];

export const CraftsmanshipStory: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section className="py-28 md:py-36 bg-obsidian-950 text-pearl-100 relative overflow-hidden border-b border-gold-500/15">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Tag */}
        <div className="text-center mb-6">
          <span className="text-xs font-cinzel tracking-[0.3em] text-gold-400 uppercase inline-block border-b border-gold-500/30 pb-1">
            THE LIVING ATELIER
          </span>
        </div>

        {/* Section Headline */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="font-editorial text-4xl sm:text-5xl md:text-6xl text-pearl-100 font-light">
            Every Detail Has A Story.
            <br />
            <span className="text-gold-gradient italic font-normal">Every Creation Has A Soul.</span>
          </h2>
          <p className="mt-4 text-xs sm:text-sm text-stone-300 font-light max-w-xl mx-auto leading-relaxed">
            Witness the confluence of 500-year-old royal Rajasthani and Dravidian jewellery techniques with precision Swiss and French lapidary standards.
          </p>
        </div>

        {/* Interactive Craftsmanship Showcase (Sticky Image + Scroll/Click Steps) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column: Interactive Craft Steps */}
          <div className="lg:col-span-6 space-y-4">
            {CRAFT_STEPS.map((step, idx) => {
              const Icon = step.icon;
              const isActive = activeStep === idx;
              return (
                <div
                  key={step.step}
                  onClick={() => setActiveStep(idx)}
                  className={`p-6 rounded-sm border cursor-pointer transition-all duration-400 ${
                    isActive
                      ? 'bg-obsidian-900/90 border-gold-400 shadow-[0_0_25px_rgba(212,175,55,0.15)]'
                      : 'bg-obsidian-950/40 border-gold-500/15 hover:border-gold-500/40 opacity-70 hover:opacity-100'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <span className="font-cinzel text-lg font-bold text-gold-400">
                      {step.step}
                    </span>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <Icon className="w-4 h-4 text-gold-400" />
                        <h3 className="font-cinzel text-base text-pearl-100 font-semibold tracking-wide">
                          {step.title}
                        </h3>
                      </div>
                      <p className="text-xs text-stone-400 leading-relaxed mt-2 font-light">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: Visual Transformation corresponding to Active Step */}
          <div className="lg:col-span-6 relative">
            <div className="relative aspect-[4/5] rounded-sm overflow-hidden border border-gold-500/30 shadow-2xl bg-obsidian-900">
              <motion.img
                key={activeStep}
                src={CRAFT_STEPS[activeStep].image}
                alt={CRAFT_STEPS[activeStep].title}
                initial={{ opacity: 0, scale: 1.08 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7 }}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950 via-obsidian-950/30 to-transparent" />

              <div className="absolute top-6 left-6 bg-obsidian-950/90 border border-gold-500/30 px-3.5 py-1 text-xs font-cinzel text-gold-300">
                STAGE {CRAFT_STEPS[activeStep].step} OF 04
              </div>

              <div className="absolute bottom-6 left-6 right-6">
                <span className="text-[10px] font-cinzel tracking-widest text-gold-400 uppercase">
                  ATELIER VERIFICATION
                </span>
                <p className="font-editorial text-2xl text-pearl-100 mt-1">
                  {CRAFT_STEPS[activeStep].title}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
