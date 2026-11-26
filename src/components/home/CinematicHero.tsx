import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Sparkles, Crown, ArrowRight, Volume2, VolumeX } from 'lucide-react';
import { Link } from 'react-router-dom';

export const CinematicHero: React.FC = () => {
  const [isMuted, setIsMuted] = useState(true);

  // Character reveal animation variants
  const headline = 'Elegance That Lives Forever.';
  const words = headline.split(' ');

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.3,
      },
    },
  };

  const wordVariants = {
    hidden: { opacity: 0, y: 35, rotateX: -20 },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const scrollToNext = () => {
    const el = document.getElementById('brand-intro');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-obsidian-950">
      {/* Background Cinematic Visual with Vignette */}
      <div className="absolute inset-0 z-0">
        <motion.div
          initial={{ scale: 1.15 }}
          animate={{ scale: 1 }}
          transition={{ duration: 12, ease: 'easeOut' }}
          className="w-full h-full"
        >
          <img
            src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=2000&auto=format&fit=crop"
            alt="Royal Indian Haute Joaillerie"
            className="w-full h-full object-cover object-center opacity-40 brightness-75"
          />
        </motion.div>

        {/* Multi-layered cinematic gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950 via-obsidian-950/60 to-obsidian-950/80" />
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-obsidian-950/50 to-obsidian-950" />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-gold-500/10 rounded-full blur-[140px] pointer-events-none" />
      </div>

      {/* Natural Floating Jewellery Elements (Multi-Speed Depth) */}
      {/* Element 1: Floating Diamond Solitaire (Top Right) */}
      <motion.div
        animate={{
          y: [-12, 14, -12],
          rotate: [-2, 3, -2],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="hidden md:block absolute top-[18%] right-[8%] z-10 pointer-events-none"
      >
        <div className="relative w-44 h-44 lg:w-56 lg:h-56 rounded-full p-2 bg-gradient-to-br from-gold-500/20 via-transparent to-transparent backdrop-blur-md border border-gold-400/20 shadow-[0_0_40px_rgba(212,175,55,0.2)]">
          <img
            src="https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=600&auto=format&fit=crop"
            alt="Floating Solitaire Diamond"
            className="w-full h-full object-cover rounded-full mix-blend-screen opacity-85"
          />
          <div className="absolute -bottom-2 right-2 bg-obsidian-950/90 border border-gold-500/30 px-3 py-1 rounded text-[9px] font-cinzel text-gold-300">
            D-FLAWLESS SOLITAIRE
          </div>
        </div>
      </motion.div>

      {/* Element 2: Floating 22K Polki Medallion (Bottom Left) */}
      <motion.div
        animate={{
          y: [14, -14, 14],
          rotate: [3, -3, 3],
        }}
        transition={{
          duration: 9.5,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 0.5,
        }}
        className="hidden md:block absolute bottom-[18%] left-[6%] z-10 pointer-events-none"
      >
        <div className="relative w-40 h-40 lg:w-48 lg:h-48 rounded-full p-2 bg-gradient-to-tr from-gold-500/25 via-transparent to-transparent backdrop-blur-md border border-gold-400/25 shadow-[0_0_35px_rgba(212,175,55,0.18)]">
          <img
            src="https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=600&auto=format&fit=crop"
            alt="Floating Polki Medallion"
            className="w-full h-full object-cover rounded-full mix-blend-screen opacity-80"
          />
          <div className="absolute -top-2 left-2 bg-obsidian-950/90 border border-gold-500/30 px-3 py-1 rounded text-[9px] font-cinzel text-gold-300">
            22K JADAU POLKI
          </div>
        </div>
      </motion.div>

      {/* Center Editorial Hero Content */}
      <div className="relative z-20 max-w-5xl mx-auto px-6 text-center pt-24 pb-16">
        {/* Crest & Prestige Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold-400/30 bg-gold-500/10 backdrop-blur-sm mb-6 shadow-[0_0_15px_rgba(212,175,55,0.15)]"
        >
          <Crown className="w-3.5 h-3.5 text-gold-400" />
          <span className="text-[10px] md:text-xs font-cinzel tracking-[0.25em] text-gold-300 uppercase font-semibold">
            ROYAL INDIAN HAUTE JOAILLERIE
          </span>
          <Sparkles className="w-3.5 h-3.5 text-gold-400" />
        </motion.div>

        {/* Character-by-Character Headline Reveal */}
        <motion.h1
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="font-editorial text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight text-pearl-100 font-light leading-[1.08] mb-6"
        >
          {words.map((word, i) => (
            <motion.span
              key={i}
              variants={wordVariants}
              className={`inline-block mr-3 md:mr-5 ${
                word.toLowerCase().includes('forever') ? 'text-gold-gradient italic font-normal' : ''
              }`}
            >
              {word}
            </motion.span>
          ))}
        </motion.h1>

        {/* Supporting Editorial Prose */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="max-w-2xl mx-auto text-stone-300 font-sans text-sm md:text-base lg:text-lg leading-relaxed font-light mb-10"
        >
          Where timeless Indian craftsmanship meets the art of modern luxury. Explore ancestral Jadau polki, conflict-free solitaire diamonds, and sacred 22K temple gold created for eternity.
        </motion.p>

        {/* Dual Luxury CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6"
        >
          <Link
            to="/catalog"
            className="w-full sm:w-auto px-8 py-4 bg-gold-metallic text-obsidian-950 font-cinzel font-bold text-xs tracking-[0.2em] rounded-sm uppercase hover:brightness-110 hover:shadow-[0_0_25px_rgba(212,175,55,0.4)] transition-all flex items-center justify-center gap-2 group"
          >
            Explore Collections
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>

          <Link
            to="/our-story"
            className="w-full sm:w-auto px-8 py-4 border border-gold-400/40 text-pearl-100 font-cinzel text-xs tracking-[0.2em] rounded-sm uppercase hover:border-gold-300 hover:bg-gold-500/10 transition-all flex items-center justify-center"
          >
            Discover Our Story
          </Link>
        </motion.div>
      </div>

      {/* Bottom Controls: Minimal Scroll Indicator & Ambience Sound Toggle */}
      <div className="absolute bottom-8 left-0 right-0 z-20 max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Sound toggle simulator */}
        <button
          onClick={() => setIsMuted(!isMuted)}
          className="flex items-center gap-2 text-[10px] font-cinzel text-stone-400 hover:text-gold-300 transition-colors bg-obsidian-950/60 border border-gold-500/20 px-3 py-1.5 rounded-full"
          title="Toggle Royal Atelier Ambience"
        >
          {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5 text-gold-400" />}
          <span>{isMuted ? 'SOUND: OFF' : 'SOUND: ON'}</span>
        </button>

        {/* Scroll Indicator */}
        <button
          onClick={scrollToNext}
          className="flex flex-col items-center gap-2 text-[10px] font-cinzel tracking-widest text-gold-400/80 hover:text-gold-300 transition-colors group"
        >
          <span className="uppercase">SCROLL TO DISCOVER</span>
          <div className="w-5 h-8 rounded-full border border-gold-400/40 flex items-start justify-center p-1">
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
              className="w-1 h-2 rounded-full bg-gold-400"
            />
          </div>
        </button>

        {/* Hallmark Assurance Badge */}
        <div className="hidden sm:flex items-center gap-2 text-[10px] font-cinzel text-stone-400 bg-obsidian-950/60 border border-gold-500/20 px-3 py-1.5 rounded-full">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span>BIS 916 & GIA AUTHENTICATED</span>
        </div>
      </div>
    </section>
  );
};
