import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Calendar, Check, Send, ShieldCheck, Diamond, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { sendInquiryToEmail, TARGET_EMAIL } from '../../utils/sendInquiry';

export const PersonalizedJewellery: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    city: 'Ahmedabad',
    jewelleryType: 'Custom Engagement Ring',
    goldPurity: '22K Royal Gold',
    estimatedBudget: '₹5,00,000 - ₹10,00,000',
    preferredConsultation: 'In-Boutique (Sindhu Bhavan Flagship, Ahmedabad)',
    notes: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;

    setIsSubmitting(true);
    await sendInquiryToEmail({
      name: formData.name,
      phone: formData.phone,
      email: formData.email,
      city: formData.city,
      jewelleryType: formData.jewelleryType,
      budget: formData.estimatedBudget,
      purity: formData.goldPurity,
      consultationType: formData.preferredConsultation,
      message: formData.notes,
      formType: 'VIP Salon Booking',
    });

    setIsSubmitting(false);
    setSubmitted(true);
  };

  return (
    <section className="py-28 md:py-36 bg-obsidian-900 text-pearl-100 relative overflow-hidden border-b border-gold-500/15">
      {/* Background Ambience */}
      <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-[700px] h-[500px] bg-gold-500/5 rounded-full blur-[170px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Bespoke Narrative & Pillars */}
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs font-cinzel tracking-[0.3em] text-gold-400 uppercase inline-block border-b border-gold-500/30 pb-1">
              ROYAL GUJARAT BESPOKE ATELIER
            </span>
            <h2 className="font-editorial text-4xl sm:text-5xl md:text-6xl text-pearl-100 font-light leading-tight">
              Personalized <span className="text-gold-gradient italic font-normal">Creations</span>
            </h2>
            <p className="text-xs sm:text-sm text-stone-300 font-light leading-relaxed">
              Transform your personal love story, Gujarati bridal Gharchola ensemble, or family heirloom vision into an unrepeatable masterpiece. Collaborate one-on-one with our principal Saurashtra goldsmiths and certified Surat diamond specialists.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-gold-500/10 border border-gold-500/20 flex items-center justify-center text-gold-400 flex-shrink-0 mt-0.5">
                  <Diamond className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-cinzel text-sm text-pearl-100 font-semibold">
                    Direct Surat Diamond Bourse Sourcing
                  </h4>
                  <p className="text-[11px] text-stone-400 font-light">
                    Direct access to conflict-free D-Flawless solitaires cut and polished in Surat with GIA & IGI laser inscriptions.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-gold-500/10 border border-gold-500/20 flex items-center justify-center text-gold-400 flex-shrink-0 mt-0.5">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-cinzel text-sm text-pearl-100 font-semibold">
                    Gujarati Bridal Trousseau Styling
                  </h4>
                  <p className="text-[11px] text-stone-400 font-light">
                    Specialized harmonization of heavy Polki chokers, Rani Haars, and Damini with traditional Panetar and Bandhani silhouettes.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-gold-500/10 border border-gold-500/20 flex items-center justify-center text-gold-400 flex-shrink-0 mt-0.5">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-cinzel text-sm text-pearl-100 font-semibold">
                    Complimentary Inscription & Hallmarking
                  </h4>
                  <p className="text-[11px] text-stone-400 font-light">
                    Inscribe initials, wedding dates, or auspicious Gujarati mantras inside the band with BIS 916 & 999 certificate.
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-4 flex items-center gap-4">
              <a
                href="https://wa.me/919825011999"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-sm border border-emerald-500/30 text-emerald-400 text-xs font-cinzel flex items-center gap-2 hover:bg-emerald-500/10 transition-colors"
              >
                <MessageCircle className="w-4 h-4" /> WhatsApp Gujarat Concierge
              </a>
              <Link
                to="/bespoke"
                className="text-xs font-cinzel text-gold-300 hover:text-gold-200 underline underline-offset-4"
              >
                View Bespoke Portfolio →
              </Link>
            </div>
          </div>

          {/* Right Column: Interactive Consultation Booking Card */}
          <div className="lg:col-span-6">
            <div className="p-8 sm:p-10 rounded-sm bg-obsidian-950/90 border border-gold-500/30 shadow-2xl relative">
              {submitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-16 h-16 mx-auto rounded-full bg-gold-500/10 border border-gold-400 flex items-center justify-center text-gold-400">
                    <Check className="w-8 h-8" />
                  </div>
                  <h3 className="font-editorial text-3xl text-pearl-100">
                    Consultation Transmitted
                  </h3>
                  <p className="text-xs text-stone-300 max-w-sm mx-auto font-light leading-relaxed">
                    Thank you, <strong className="text-gold-300">{formData.name}</strong>. Your royal brief has been routed directly to our Gujarat Salon Desk at <span className="text-gold-400">{TARGET_EMAIL}</span>. Our Private Client Director will contact you at <strong>{formData.phone}</strong> shortly.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-4 px-6 py-2 border border-gold-400/40 text-gold-300 text-xs font-cinzel tracking-wider uppercase hover:bg-gold-500/10 transition-colors"
                  >
                    Submit Another Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="flex items-center justify-between border-b border-gold-500/20 pb-3 mb-2">
                    <div>
                      <h3 className="font-cinzel text-base text-gold-300 font-semibold tracking-wider">
                        BOOK A GUJARAT PRIVATE SALON
                      </h3>
                      <p className="text-[11px] text-stone-400">
                        Inquiries routed to: {TARGET_EMAIL}
                      </p>
                    </div>
                    <Calendar className="w-5 h-5 text-gold-400" />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[11px] font-cinzel tracking-wider text-stone-300 block mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Maharani Baa / Radhika Patel"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-obsidian-900 border border-gold-500/25 px-3 py-2 text-xs text-pearl-100 placeholder-stone-600 rounded-sm focus:outline-none focus:border-gold-400"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-cinzel tracking-wider text-stone-300 block mb-1">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98250 00000"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full bg-obsidian-900 border border-gold-500/25 px-3 py-2 text-xs text-pearl-100 placeholder-stone-600 rounded-sm focus:outline-none focus:border-gold-400"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[11px] font-cinzel tracking-wider text-stone-300 block mb-1">
                        Email Address
                      </label>
                      <input
                        type="email"
                        placeholder="client@luxury.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-obsidian-900 border border-gold-500/25 px-3 py-2 text-xs text-pearl-100 placeholder-stone-600 rounded-sm focus:outline-none focus:border-gold-400"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-cinzel tracking-wider text-stone-300 block mb-1">
                        Gujarat City
                      </label>
                      <select
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        className="w-full bg-obsidian-900 border border-gold-500/25 px-3 py-2 text-xs text-pearl-100 rounded-sm focus:outline-none focus:border-gold-400"
                      >
                        <option>Ahmedabad</option>
                        <option>Surat</option>
                        <option>Rajkot</option>
                        <option>Vadodara</option>
                        <option>Jamnagar</option>
                        <option>Bhavnagar</option>
                        <option>Gandhinagar</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[11px] font-cinzel tracking-wider text-stone-300 block mb-1">
                        Jewellery Type
                      </label>
                      <select
                        value={formData.jewelleryType}
                        onChange={(e) => setFormData({ ...formData, jewelleryType: e.target.value })}
                        className="w-full bg-obsidian-900 border border-gold-500/25 px-3 py-2 text-xs text-pearl-100 rounded-sm focus:outline-none focus:border-gold-400"
                      >
                        <option>Custom Engagement Solitaire Ring</option>
                        <option>Gujarati Bridal Trousseau Suite (Panetar/Gharchola)</option>
                        <option>Rajkot 22K Sovereign Gold Necklace</option>
                        <option>Syndicate Uncut Polki Emerald Choker</option>
                        <option>Surat Diamond Tennis Bracelet / Kada</option>
                        <option>Sacred Family Heirloom Redesign</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-[11px] font-cinzel tracking-wider text-stone-300 block mb-1">
                        Estimated Budget
                      </label>
                      <select
                        value={formData.estimatedBudget}
                        onChange={(e) => setFormData({ ...formData, estimatedBudget: e.target.value })}
                        className="w-full bg-obsidian-900 border border-gold-500/25 px-3 py-2 text-xs text-pearl-100 rounded-sm focus:outline-none focus:border-gold-400"
                      >
                        <option>₹2,50,000 - ₹5,00,000</option>
                        <option>₹5,00,000 - ₹10,00,000</option>
                        <option>₹10,00,000 - ₹25,00,000</option>
                        <option>₹25,00,000+ (Haute Joaillerie Vault)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="text-[11px] font-cinzel tracking-wider text-stone-300 block mb-1">
                      Consultation Venue
                    </label>
                    <select
                      value={formData.preferredConsultation}
                      onChange={(e) => setFormData({ ...formData, preferredConsultation: e.target.value })}
                      className="w-full bg-obsidian-900 border border-gold-500/25 px-3 py-2 text-xs text-pearl-100 rounded-sm focus:outline-none focus:border-gold-400"
                    >
                      <option>In-Boutique (Sindhu Bhavan Flagship, Ahmedabad)</option>
                      <option>In-Boutique (Ghod Dod Road Solitaire Salon, Surat)</option>
                      <option>In-Boutique (Palace Road Heritage Haveli, Rajkot)</option>
                      <option>In-Boutique (Alkapuri High Street, Vadodara)</option>
                      <option>Virtual Video Concierge (Zoom / HD Facetime)</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-[11px] font-cinzel tracking-wider text-stone-300 block mb-1">
                      Design Notes & Preferences (Optional)
                    </label>
                    <textarea
                      rows={2}
                      placeholder="e.g. Looking for a traditional Kathiawadi bridal choker in 22K gold with matching jhumkas..."
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      className="w-full bg-obsidian-900 border border-gold-500/25 px-3 py-2 text-xs text-pearl-100 placeholder-stone-600 rounded-sm focus:outline-none focus:border-gold-400"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 bg-gold-metallic text-obsidian-950 font-cinzel font-bold text-xs tracking-widest uppercase hover:brightness-110 transition-all flex items-center justify-center gap-2 rounded-sm shadow-[0_0_20px_rgba(212,175,55,0.25)] disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <>Transmitting to {TARGET_EMAIL}...</>
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5" /> Transmit Bespoke Inquiry to Salon Desk
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
