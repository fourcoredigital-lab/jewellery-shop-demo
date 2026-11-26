import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Heart,
  ShoppingBag,
  Menu,
  X,
  ChevronDown,
  Sparkles,
  Crown,
  Compass,
  Phone,
  Shield,
  Layers,
} from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useCurrency, CURRENCIES } from '../../context/CurrencyContext';
import { COLLECTIONS_DATA, CATEGORIES_DATA } from '../../data/products';
import { CurrencyCode } from '../../types';

interface NavbarProps {
  onOpenSearch: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenSearch }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeMegaMenu, setActiveMegaMenu] = useState<'collections' | 'jewellery' | null>(null);
  const [currencyDropdownOpen, setCurrencyDropdownOpen] = useState(false);

  const { totalItemCount, setIsCartOpen } = useCart();
  const { totalWishlistCount } = useWishlist();
  const { currency, setCurrency } = useCurrency();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setActiveMegaMenu(null);
  }, [location.pathname]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          isScrolled
            ? 'bg-obsidian-950/90 backdrop-blur-xl border-b border-gold-500/20 py-3.5 shadow-2xl'
            : 'bg-gradient-to-b from-obsidian-950/80 via-obsidian-950/40 to-transparent py-5'
        }`}
      >
        {/* Top Announcement Bar */}
        <div className="hidden lg:flex items-center justify-between max-w-7xl mx-auto px-6 text-[10px] tracking-widest text-gold-400/90 font-cinzel pb-2 border-b border-gold-500/10 mb-2">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <Shield className="w-3 h-3 text-gold-400" /> 100% BIS 916 & IGI CERTIFIED HEIRLOOMS
            </span>
            <span>•</span>
            <span>COMPLIMENTARY INSURED WORLDWIDE TRANSIT</span>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/bespoke" className="hover:text-gold-200 transition-colors flex items-center gap-1">
              <Crown className="w-3 h-3" /> PRIVATE SALON BOOKINGS
            </Link>
            <span>•</span>
            <Link to="/stores" className="hover:text-gold-200 transition-colors">
              GUJARAT SALONS: AHMEDABAD • SURAT • RAJKOT • VADODARA
            </Link>
          </div>
        </div>

        {/* Main Navbar Bar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
          {/* Left: Mobile Toggle & Desktop Links */}
          <div className="flex items-center gap-8">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-1.5 text-pearl-100 hover:text-gold-300 transition-colors"
              aria-label="Toggle navigation menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-7">
              <Link
                to="/"
                className={`text-xs font-cinzel tracking-widest uppercase transition-colors relative py-1 hover:text-gold-300 ${
                  location.pathname === '/' ? 'text-gold-300 font-semibold' : 'text-pearl-200'
                }`}
              >
                Home
              </Link>

              {/* Collections with Mega Menu Trigger */}
              <div
                className="relative"
                onMouseEnter={() => setActiveMegaMenu('collections')}
                onMouseLeave={() => setActiveMegaMenu(null)}
              >
                <Link
                  to="/catalog"
                  className="flex items-center gap-1 text-xs font-cinzel tracking-widest uppercase py-1 hover:text-gold-300 transition-colors text-pearl-200"
                >
                  Collections <ChevronDown className="w-3 h-3 text-gold-400" />
                </Link>

                {/* Collections Mega Menu Dropdown */}
                <AnimatePresence>
                  {activeMegaMenu === 'collections' && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.2 }}
                      className="absolute left-0 top-full pt-4 w-[850px] z-50 pointer-events-auto"
                    >
                      <div className="bg-obsidian-950/98 backdrop-blur-2xl border border-gold-500/25 p-6 rounded-sm shadow-2xl grid grid-cols-3 gap-6">
                        {COLLECTIONS_DATA.map((col) => (
                          <Link
                            key={col.id}
                            to={`/catalog?collection=${encodeURIComponent(col.name)}`}
                            className="group flex flex-col gap-2 p-2 rounded hover:bg-gold-500/5 transition-all"
                          >
                            <div className="relative aspect-[16/10] overflow-hidden rounded-sm border border-gold-500/15">
                              <img
                                src={col.image}
                                alt={col.name}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950/90 via-transparent to-transparent" />
                              <span className="absolute bottom-2 left-2 text-[10px] font-cinzel text-gold-300 font-semibold">
                                {col.purity}
                              </span>
                            </div>
                            <div>
                              <h4 className="font-editorial text-lg text-pearl-100 group-hover:text-gold-300 transition-colors">
                                {col.name}
                              </h4>
                              <p className="text-[11px] text-stone-400 line-clamp-1">
                                {col.tagline}
                              </p>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Jewellery Categories Mega Menu */}
              <div
                className="relative"
                onMouseEnter={() => setActiveMegaMenu('jewellery')}
                onMouseLeave={() => setActiveMegaMenu(null)}
              >
                <Link
                  to="/catalog"
                  className="flex items-center gap-1 text-xs font-cinzel tracking-widest uppercase py-1 hover:text-gold-300 transition-colors text-pearl-200"
                >
                  Jewellery <ChevronDown className="w-3 h-3 text-gold-400" />
                </Link>

                <AnimatePresence>
                  {activeMegaMenu === 'jewellery' && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.2 }}
                      className="absolute left-0 top-full pt-4 w-[720px] z-50 pointer-events-auto"
                    >
                      <div className="bg-obsidian-950/98 backdrop-blur-2xl border border-gold-500/25 p-6 rounded-sm shadow-2xl">
                        <div className="grid grid-cols-4 gap-4">
                          {CATEGORIES_DATA.map((cat) => (
                            <Link
                              key={cat.name}
                              to={`/catalog?category=${cat.name}`}
                              className="group flex flex-col items-center text-center p-2 rounded hover:bg-gold-500/5 transition-all"
                            >
                              <div className="w-16 h-16 rounded-full overflow-hidden border border-gold-500/20 mb-2 p-0.5">
                                <img
                                  src={cat.image}
                                  alt={cat.name}
                                  className="w-full h-full object-cover rounded-full group-hover:scale-110 transition-transform duration-500"
                                />
                              </div>
                              <span className="font-cinzel text-xs text-pearl-100 group-hover:text-gold-300 transition-colors">
                                {cat.name}
                              </span>
                              <span className="text-[10px] text-stone-400">{cat.count} Pieces</span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link
                to="/catalog?collection=Bridal%20Jewellery"
                className="text-xs font-cinzel tracking-widest uppercase hover:text-gold-300 transition-colors text-pearl-200"
              >
                Bridal
              </Link>

              <Link
                to="/our-story"
                className="text-xs font-cinzel tracking-widest uppercase hover:text-gold-300 transition-colors text-pearl-200"
              >
                Our Story
              </Link>

              <Link
                to="/bespoke"
                className="text-xs font-cinzel tracking-widest uppercase text-gold-400 hover:text-gold-300 transition-colors flex items-center gap-1"
              >
                <Sparkles className="w-3 h-3" /> Bespoke
              </Link>
            </nav>
          </div>

          {/* Center: Brand Crest & Logo */}
          <Link to="/" className="text-center group flex flex-col items-center">
            <span className="font-display text-2xl sm:text-3xl tracking-[0.25em] text-gold-gradient font-bold drop-shadow-md">
              SVARNA
            </span>
            <span className="text-[9px] tracking-[0.4em] uppercase text-gold-400/80 -mt-0.5 font-cinzel">
              Haute Joaillerie
            </span>
          </Link>

          {/* Right: Currency, Search, Wishlist, Bag, Admin */}
          <div className="flex items-center gap-4 sm:gap-6">
            {/* Currency Selector */}
            <div className="relative hidden sm:block">
              <button
                onClick={() => setCurrencyDropdownOpen(!currencyDropdownOpen)}
                className="flex items-center gap-1 text-[11px] font-cinzel text-gold-300 hover:text-gold-200 border border-gold-500/20 px-2 py-1 rounded-sm bg-obsidian-950/60"
              >
                <span>{currency}</span>
                <ChevronDown className="w-3 h-3" />
              </button>

              <AnimatePresence>
                {currencyDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 5 }}
                    className="absolute right-0 top-full mt-1.5 w-28 bg-obsidian-950 border border-gold-500/30 rounded-sm shadow-xl z-50 overflow-hidden"
                  >
                    {(Object.keys(CURRENCIES) as CurrencyCode[]).map((c) => (
                      <button
                        key={c}
                        onClick={() => {
                          setCurrency(c);
                          setCurrencyDropdownOpen(false);
                        }}
                        className={`w-full text-left px-3 py-1.5 text-xs font-cinzel hover:bg-gold-500/15 transition-colors flex items-center justify-between ${
                          currency === c ? 'text-gold-300 bg-gold-500/10 font-bold' : 'text-stone-300'
                        }`}
                      >
                        <span>{c}</span>
                        <span className="text-[10px] text-stone-400">{CURRENCIES[c].symbol}</span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Search Trigger */}
            <button
              onClick={onOpenSearch}
              className="p-1.5 text-pearl-200 hover:text-gold-300 transition-colors"
              aria-label="Search catalogue"
            >
              <Search className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            {/* Wishlist Link */}
            <Link
              to="/wishlist"
              className="relative p-1.5 text-pearl-200 hover:text-gold-300 transition-colors"
              aria-label="Wishlist"
            >
              <Heart className="w-4 h-4 sm:w-5 sm:h-5" />
              {totalWishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-gold-500 text-obsidian-950 text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {totalWishlistCount}
                </span>
              )}
            </Link>

            {/* Shopping Bag Trigger */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-1.5 text-pearl-200 hover:text-gold-300 transition-colors"
              aria-label="Open shopping bag"
            >
              <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5" />
              {totalItemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-gold-400 text-obsidian-950 text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center shadow-[0_0_8px_#D4AF37]">
                  {totalItemCount}
                </span>
              )}
            </button>

            {/* Admin Backoffice Quick Link (Discreet) */}
            <Link
              to="/admin"
              className="hidden xl:flex items-center gap-1 text-[10px] font-cinzel text-stone-500 hover:text-gold-400 transition-colors border-l border-gold-500/15 pl-4"
              title="Admin Salon Management"
            >
              <Layers className="w-3 h-3" />
            </Link>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '-100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '-100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 260 }}
            className="fixed inset-0 z-50 bg-obsidian-950 text-pearl-100 flex flex-col p-6 overflow-y-auto lg:hidden"
          >
            <div className="flex items-center justify-between pb-6 border-b border-gold-500/20">
              <span className="font-display text-xl tracking-widest text-gold-gradient font-bold">
                SVARNA
              </span>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-2 text-stone-400 hover:text-pearl-100"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Mobile Nav Links */}
            <div className="py-6 space-y-4">
              <Link
                to="/"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block text-base font-cinzel tracking-wider text-pearl-100 hover:text-gold-300"
              >
                Home
              </Link>
              <Link
                to="/catalog"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block text-base font-cinzel tracking-wider text-pearl-100 hover:text-gold-300"
              >
                All Jewellery
              </Link>
              <Link
                to="/catalog?collection=Gold%20Jewellery"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block text-base font-cinzel tracking-wider text-pearl-100 hover:text-gold-300"
              >
                Gold Jewellery (18K, 22K, 24K)
              </Link>
              <Link
                to="/catalog?collection=Diamond%20Jewellery"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block text-base font-cinzel tracking-wider text-pearl-100 hover:text-gold-300"
              >
                Diamond Solitaires
              </Link>
              <Link
                to="/catalog?collection=Bridal%20Jewellery"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block text-base font-cinzel tracking-wider text-gold-300 font-semibold"
              >
                The Royal Bridal Suite
              </Link>
              <Link
                to="/bespoke"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block text-base font-cinzel tracking-wider text-pearl-100 hover:text-gold-300"
              >
                Bespoke Commissions
              </Link>
              <Link
                to="/our-story"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block text-base font-cinzel tracking-wider text-pearl-100 hover:text-gold-300"
              >
                Our Heritage & Artistry
              </Link>
              <Link
                to="/stores"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block text-base font-cinzel tracking-wider text-pearl-100 hover:text-gold-300"
              >
                Find Flagship Boutiques
              </Link>
              <Link
                to="/admin"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block text-sm font-cinzel text-stone-500 hover:text-gold-400 pt-4 border-t border-gold-500/15"
              >
                Admin Salon Portal
              </Link>
            </div>

            {/* Mobile Currency Switcher */}
            <div className="pt-6 border-t border-gold-500/15 mt-auto">
              <p className="text-xs font-cinzel text-stone-400 mb-2">SELECT CURRENCY</p>
              <div className="grid grid-cols-4 gap-2">
                {(Object.keys(CURRENCIES) as CurrencyCode[]).map((c) => (
                  <button
                    key={c}
                    onClick={() => setCurrency(c)}
                    className={`py-2 text-xs font-cinzel border rounded-sm ${
                      currency === c
                        ? 'border-gold-400 bg-gold-500/20 text-gold-300 font-bold'
                        : 'border-gold-500/20 text-stone-400'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
