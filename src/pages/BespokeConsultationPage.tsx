import React, { useState } from 'react';
import { Crown, Calendar, Check, Send, Sparkles, Diamond, ShieldCheck, Phone, Mail } from 'lucide-react';
import { sendInquiryToEmail, TARGET_EMAIL } from '../utils/sendInquiry';

export const BespokeConsultationPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    city: 'Ahmedabad',
    preferredConsultation: 'In-Boutique (Sindhu Bhavan Flagship, Ahmedabad)',
    jewelleryType: 'Custom Engagement Solitaire Ring',
    goldPurity: '22K Royal Gold',
    estimatedBudget: '₹5,00,000 - ₹10,00,000',
    timeline: '2-4 Weeks',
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
      formType: 'Bespoke Consultation',
    });

    setIsSubmitting(false);
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-obsidian-950 text-pearl-100 pt-28 pb-24">
      {/* Editorial Header */}
      <div className="max-w-7xl mx-auto px-6 mb-16 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold-400/30 bg-gold-500/10 mb-4">
          <Crown className="w-3.5 h-3.5 text-gold-400" />
          <span className="text-xs font-cinzel tracking-[0.25em] text-gold-300 uppercase font-semibold">
            ROYAL GUJARAT BESPOKE ATELIER
          </span>
        </div>

        <h1 className="font-editorial text-4xl sm:text-6xl md:text-7xl text-pearl-100 font-light max-w-4xl mx-auto leading-tight">
          Where Your Sacred Story Becomes an <span className="text-gold-gradient italic font-normal">Eternal Heirloom</span>
        </h1>

        <p className="mt-4 text-xs sm:text-base text-stone-300 max-w-2xl mx-auto font-light leading-relaxed">
          From sourcing rare D-Flawless Surat solitaires to hand-hammering custom 22K Saurashtra temple necklaces, embark on an intimate journey of bespoke royal jewellery creation in Gujarat.
        </p>

        <p className="text-xs text-gold-400 font-cinzel tracking-wider mt-2">
          Direct Concierge Desk: <a href={`mailto:${TARGET_EMAIL}`} className="underline">{TARGET_EMAIL}</a>
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: 4-Step Bespoke Atelier Journey (6 cols) */}
          <div className="lg:col-span-6 space-y-8">
            <h2 className="font-cinzel text-sm tracking-widest text-gold-300 uppercase font-bold border-b border-gold-500/20 pb-3">
              The Gujarat Bespoke Protocol
            </h2>

            <div className="space-y-6">
              <div className="flex gap-4 p-5 rounded-sm bg-obsidian-900/50 border border-gold-500/15">
                <div className="w-10 h-10 rounded-full bg-gold-500/10 border border-gold-400 text-gold-300 font-cinzel font-bold text-sm flex items-center justify-center flex-shrink-0">
                  01
                </div>
                <div>
                  <h3 className="font-cinzel text-sm text-pearl-100 font-semibold">
                    Private Salon Consultation in Ahmedabad or Surat
                  </h3>
                  <p className="text-xs text-stone-400 mt-1 leading-relaxed font-light">
                    Meet with our Creative Director at our Sindhu Bhavan Road salon or via private concierge link to coordinate with your Gujarati wedding trousseau, Panetar, and Gharchola hues.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 p-5 rounded-sm bg-obsidian-900/50 border border-gold-500/15">
                <div className="w-10 h-10 rounded-full bg-gold-500/10 border border-gold-400 text-gold-300 font-cinzel font-bold text-sm flex items-center justify-center flex-shrink-0">
                  02
                </div>
                <div>
                  <h3 className="font-cinzel text-sm text-pearl-100 font-semibold">
                    Watercolor Gouache & 3D Prototyping
                  </h3>
                  <p className="text-xs text-stone-400 mt-1 leading-relaxed font-light">
                    Our artists render life-sized gouache illustrations followed by stereolithographic 3D resin prototypes you can try on in person before precious gold pouring begins.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 p-5 rounded-sm bg-obsidian-900/50 border border-gold-500/15">
                <div className="w-10 h-10 rounded-full bg-gold-500/10 border border-gold-400 text-gold-300 font-cinzel font-bold text-sm flex items-center justify-center flex-shrink-0">
                  03
                </div>
                <div>
                  <h3 className="font-cinzel text-sm text-pearl-100 font-semibold">
                    Surat Diamond Bourse Direct Procurement
                  </h3>
                  <p className="text-xs text-stone-400 mt-1 leading-relaxed font-light">
                    We source conflict-free diamonds with GIA triple-excellent certifications directly from Surat cutting houses, accompanied by untreated Colombian emeralds and Basra pearls.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 p-5 rounded-sm bg-obsidian-900/50 border border-gold-500/15">
                <div className="w-10 h-10 rounded-full bg-gold-500/10 border border-gold-400 text-gold-300 font-cinzel font-bold text-sm flex items-center justify-center flex-shrink-0">
                  04
                </div>
                <div>
                  <h3 className="font-cinzel text-sm text-pearl-100 font-semibold">
                    Saurashtra Master Karigar Execution
                  </h3>
                  <p className="text-xs text-stone-400 mt-1 leading-relaxed font-light">
                    Over 180 to 400 artisan hours of hand-sculpting in Rajkot and Ahmedabad, culminating in private champagne unveiling with full BIS 916 government assay certificate.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Consultation Booking Form (6 cols) */}
          <div className="lg:col-span-6">
            <div className="p-8 sm:p-10 rounded-sm bg-obsidian-900/80 border border-gold-500/30 shadow-2xl relative">
              {submitted ? (
                <div className="py-16 text-center space-y-4">
                  <div className="w-16 h-16 mx-auto rounded-full bg-gold-500/10 border-2 border-gold-400 flex items-center justify-center text-gold-400">
                    <Check className="w-8 h-8" />
                  </div>
                  <h3 className="font-editorial text-3xl text-pearl-100">
                    Consultation Transmitted
                  </h3>
                  <p className="text-xs text-stone-300 max-w-sm mx-auto font-light leading-relaxed">
                    Thank you, <strong className="text-gold-300">{formData.name}</strong>. Your bespoke inquiry has been routed directly to our Gujarat Salon Desk at <span className="text-gold-400">{TARGET_EMAIL}</span>. We will contact you at <strong>{formData.phone}</strong> to confirm your reservation.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-4 px-6 py-2 border border-gold-400/40 text-gold-300 text-xs font-cinzel tracking-wider uppercase hover:bg-gold-500/10 transition-colors"
                  >
                    Submit Another Commission
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="border-b border-gold-500/20 pb-3 mb-2 flex items-center justify-between">
                    <div>
                      <h3 className="font-cinzel text-base text-gold-300 font-bold tracking-wider">
                        COMMISSION A GUJARAT HEIRLOOM
                      </h3>
                      <p className="text-[11px] text-stone-400">Direct transmission to: {TARGET_EMAIL}</p>
                    </div>
                    <Calendar className="w-5 h-5 text-gold-400" />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[11px] font-cinzel text-stone-300 block mb-1">
                        Client Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Radhika Patel / Maharani Baa"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-obsidian-950 border border-gold-500/25 px-3 py-2 text-xs text-pearl-100 rounded-sm focus:outline-none focus:border-gold-400"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-cinzel text-stone-300 block mb-1">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98250 00000"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full bg-obsidian-950 border border-gold-500/25 px-3 py-2 text-xs text-pearl-100 rounded-sm focus:outline-none focus:border-gold-400"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[11px] font-cinzel text-stone-300 block mb-1">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="client@luxury.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-obsidian-950 border border-gold-500/25 px-3 py-2 text-xs text-pearl-100 rounded-sm focus:outline-none focus:border-gold-400"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-cinzel text-stone-300 block mb-1">
                        Gujarat City
                      </label>
                      <select
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        className="w-full bg-obsidian-950 border border-gold-500/25 px-3 py-2 text-xs text-pearl-100 rounded-sm focus:outline-none focus:border-gold-400"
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
                      <label className="text-[11px] font-cinzel text-stone-300 block mb-1">
                        Commission Category
                      </label>
                      <select
                        value={formData.jewelleryType}
                        onChange={(e) => setFormData({ ...formData, jewelleryType: e.target.value })}
                        className="w-full bg-obsidian-950 border border-gold-500/25 px-3 py-2 text-xs text-pearl-100 rounded-sm focus:outline-none focus:border-gold-400"
                      >
                        <option>Custom Engagement Solitaire Ring</option>
                        <option>Gujarati Bridal Trousseau (Panetar/Gharchola)</option>
                        <option>Syndicate Uncut Polki Choker with Emeralds</option>
                        <option>Rajkot 22K Sovereign Gold Temple Piece</option>
                        <option>Surat Diamond Tennis Bracelet / Kada</option>
                        <option>Family Heirloom Modernization</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-[11px] font-cinzel text-stone-300 block mb-1">
                        Estimated Budget
                      </label>
                      <select
                        value={formData.estimatedBudget}
                        onChange={(e) => setFormData({ ...formData, estimatedBudget: e.target.value })}
                        className="w-full bg-obsidian-950 border border-gold-500/25 px-3 py-2 text-xs text-pearl-100 rounded-sm focus:outline-none focus:border-gold-400"
                      >
                        <option>₹2,50,000 - ₹5,00,000</option>
                        <option>₹5,00,000 - ₹10,00,000</option>
                        <option>₹10,00,000 - ₹25,00,000</option>
                        <option>₹25,00,000+ (Haute Joaillerie Vault)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="text-[11px] font-cinzel text-stone-300 block mb-1">
                      Consultation Venue
                    </label>
                    <select
                      value={formData.preferredConsultation}
                      onChange={(e) => setFormData({ ...formData, preferredConsultation: e.target.value })}
                      className="w-full bg-obsidian-950 border border-gold-500/25 px-3 py-2 text-xs text-pearl-100 rounded-sm focus:outline-none focus:border-gold-400"
                    >
                      <option>In-Boutique (Sindhu Bhavan Flagship, Ahmedabad)</option>
                      <option>In-Boutique (Ghod Dod Road Solitaire Salon, Surat)</option>
                      <option>In-Boutique (Palace Road Heritage Haveli, Rajkot)</option>
                      <option>In-Boutique (Alkapuri High Street, Vadodara)</option>
                      <option>Virtual Encrypted Video Concierge (Zoom / HD)</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-[11px] font-cinzel text-stone-300 block mb-1">
                      Specific Notes, Gemstone Desires, or Inscription
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Share metal purity preferences (18K/22K/24K), diamond shapes (Emerald cut, Oval, Heart), or custom wedding dates..."
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      className="w-full bg-obsidian-950 border border-gold-500/25 px-3 py-2 text-xs text-pearl-100 rounded-sm focus:outline-none focus:border-gold-400"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 bg-gold-metallic text-obsidian-950 font-cinzel font-bold text-xs tracking-widest uppercase hover:brightness-110 transition-all flex items-center justify-center gap-2 rounded-sm shadow-[0_0_20px_rgba(212,175,55,0.25)] disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <>Transmitting to {TARGET_EMAIL}...</>
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5" /> Transmit Bespoke Brief to Gujarat Salon Desk
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
