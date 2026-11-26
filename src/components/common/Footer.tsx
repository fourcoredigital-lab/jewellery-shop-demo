import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Award, Lock, Sparkles, Send, PhoneCall, MapPin, Mail } from 'lucide-react';
import { sendInquiryToEmail, TARGET_EMAIL } from '../../utils/sendInquiry';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) return;
    await sendInquiryToEmail({
      email,
      formType: 'Private Circle Newsletter',
      message: 'Client subscribed to SVARNA Gujarat Private Circle Salon Previews',
    });
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-obsidian-950 text-pearl-100 border-t border-gold-500/20 pt-16 pb-12 relative overflow-hidden">
      {/* Decorative Gold Glow in Background */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-24 bg-gold-500/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Top Newsletter & Concierge Privilege Banner */}
        <div className="bg-obsidian-900/60 border border-gold-500/25 p-8 md:p-10 rounded-sm mb-16 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <span className="text-xs font-cinzel tracking-widest text-gold-400 uppercase flex items-center gap-1.5 mb-2">
                <Sparkles className="w-3.5 h-3.5" /> SVARNA PRIVATE CIRCLE
              </span>
              <h3 className="font-editorial text-2xl md:text-3xl text-pearl-100">
                Receive Invitations to Private Royal Salon Previews
              </h3>
              <p className="text-xs text-stone-400 mt-2 max-w-md">
                Be the first to view unreleased high-jewellery archival suites, private high-carat acquisitions, and bespoke atelier exhibitions.
              </p>
            </div>

            <div>
              {subscribed ? (
                <div className="bg-gold-500/10 border border-gold-500/30 p-4 rounded text-center">
                  <p className="font-cinzel text-xs text-gold-300 font-semibold tracking-wider">
                    WELCOME TO THE SVARNA PRIVATE CIRCLE
                  </p>
                  <p className="text-[11px] text-stone-300 mt-1">
                    Your concierge welcome dossier has been dispatched to your inbox.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-2">
                  <input
                    type="email"
                    required
                    placeholder="Enter your personal email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="flex-1 bg-obsidian-950 border border-gold-500/30 px-4 py-3 text-xs text-pearl-100 placeholder-stone-500 rounded-sm focus:outline-none focus:border-gold-400"
                  />
                  <button
                    type="submit"
                    className="px-6 py-3 bg-gold-metallic text-obsidian-950 text-xs font-cinzel font-bold tracking-widest hover:brightness-110 transition-all uppercase flex items-center gap-2 rounded-sm"
                  >
                    Subscribe <Send className="w-3 h-3" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* 5-Column Navigation Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-gold-500/15">
          {/* Col 1: Brand Lore */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="inline-block">
              <span className="font-display text-2xl tracking-[0.25em] text-gold-gradient font-bold">
                SVARNA
              </span>
              <p className="text-[9px] tracking-[0.4em] uppercase text-gold-400/80 font-cinzel">
                Haute Joaillerie Heritage
              </p>
            </Link>
            <p className="text-xs text-stone-400 leading-relaxed max-w-sm">
              Founded on the sacred traditions of royal Indian goldsmithing and contemporary French high-jewellery architecture. Every creation is an individual work of fine art, certified with pure hallmarked sovereign gold and conflict-free natural diamonds.
            </p>
            <div className="pt-2 text-xs text-stone-400 space-y-1">
              <p className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-gold-400 flex-shrink-0" />
                Gujarat Flagship: Sindhu Bhavan Road, Bodakdev, Ahmedabad 380054
              </p>
              <p className="flex items-center gap-2">
                <PhoneCall className="w-3.5 h-3.5 text-gold-400 flex-shrink-0" />
                Gujarat Concierge: +91 (079) 4900 4400 / +91 98250 11999
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-gold-400 flex-shrink-0" />
                Direct Enquiries: <a href="mailto:fourcoredigital@gmail.com" className="text-gold-300 hover:underline">{TARGET_EMAIL}</a>
              </p>
            </div>
          </div>

          {/* Col 2: The Collections */}
          <div className="space-y-3">
            <h4 className="font-cinzel text-xs tracking-widest text-gold-300 uppercase">
              The Collections
            </h4>
            <ul className="space-y-2 text-xs text-stone-400">
              <li>
                <Link to="/catalog?collection=Gold%20Jewellery" className="hover:text-gold-300 transition-colors">
                  22K & 24K Sovereign Gold
                </Link>
              </li>
              <li>
                <Link to="/catalog?collection=Diamond%20Jewellery" className="hover:text-gold-300 transition-colors">
                  Solitaire Diamond Haute
                </Link>
              </li>
              <li>
                <Link to="/catalog?collection=Bridal%20Jewellery" className="hover:text-gold-300 transition-colors">
                  The Royal Bridal Suite
                </Link>
              </li>
              <li>
                <Link to="/catalog?collection=Polki%20Jewellery" className="hover:text-gold-300 transition-colors">
                  Uncut Syndicate Polki
                </Link>
              </li>
              <li>
                <Link to="/catalog?collection=Kundan%20Jewellery" className="hover:text-gold-300 transition-colors">
                  Imperial Kundan Meenakari
                </Link>
              </li>
              <li>
                <Link to="/catalog?collection=Temple%20Jewellery" className="hover:text-gold-300 transition-colors">
                  Sacred Temple Nakshi
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Client Services */}
          <div className="space-y-3">
            <h4 className="font-cinzel text-xs tracking-widest text-gold-300 uppercase">
              Client Privileges
            </h4>
            <ul className="space-y-2 text-xs text-stone-400">
              <li>
                <Link to="/bespoke" className="hover:text-gold-300 transition-colors">
                  Bespoke Commissions
                </Link>
              </li>
              <li>
                <Link to="/stores" className="hover:text-gold-300 transition-colors">
                  Boutiques & Salons
                </Link>
              </li>
              <li>
                <Link to="/care-guide" className="hover:text-gold-300 transition-colors">
                  Jewellery Care Guide
                </Link>
              </li>
              <li>
                <Link to="/care-guide#size-guide" className="hover:text-gold-300 transition-colors">
                  Ring & Bangle Sizing Chart
                </Link>
              </li>
              <li>
                <a
                  href="https://wa.me/919825011999"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gold-300 transition-colors flex items-center gap-1 text-emerald-400/90"
                >
                  WhatsApp Gujarat Concierge
                </a>
              </li>
              <li>
                <Link to="/admin" className="hover:text-gold-300 transition-colors text-stone-500">
                  Salon Portal Access
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Trust & Guarantees */}
          <div className="space-y-3">
            <h4 className="font-cinzel text-xs tracking-widest text-gold-300 uppercase">
              Hallmark & Certifications
            </h4>
            <ul className="space-y-2.5 text-xs text-stone-400">
              <li className="flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-gold-400 flex-shrink-0 mt-0.5" />
                <span>BIS 916 & 999 Government Hallmarked</span>
              </li>
              <li className="flex items-start gap-2">
                <Award className="w-4 h-4 text-gold-400 flex-shrink-0 mt-0.5" />
                <span>GIA & IGI Certified Solitaires</span>
              </li>
              <li className="flex items-start gap-2">
                <Lock className="w-4 h-4 text-gold-400 flex-shrink-0 mt-0.5" />
                <span>100% Insured Armored Doorstep Transit</span>
              </li>
              <li className="flex items-start gap-2">
                <Sparkles className="w-4 h-4 text-gold-400 flex-shrink-0 mt-0.5" />
                <span>Lifetime Exchange & Buyback Guarantee</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar: Copyright, Social & Security */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-[11px] text-stone-500 gap-4">
          <p>© {new Date().getFullYear()} SVARNA HAUTE JOAILLERIE PVT. LTD. ALL RIGHTS RESERVED.</p>
          <div className="flex items-center gap-6">
            <Link to="/care-guide" className="hover:text-stone-300">Privacy Policy</Link>
            <span>•</span>
            <Link to="/care-guide" className="hover:text-stone-300">Terms of Service</Link>
            <span>•</span>
            <Link to="/care-guide" className="hover:text-stone-300">Authenticity Guarantee</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
