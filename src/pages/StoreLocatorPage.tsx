import React, { useState } from 'react';
import { MapPin, Phone, Clock, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';

const GUJARAT_BOUTIQUES = [
  {
    city: 'Ahmedabad (Gujarat Flagship)',
    name: 'SVARNA Sindhu Bhavan Flagship Palace',
    address: '14 SVARNA Crest, Sindhu Bhavan Road, Bodakdev, Ahmedabad, Gujarat 380054',
    hours: 'Monday – Sunday: 10:30 AM – 8:30 PM (Private Appointments Recommended)',
    phone: '+91 (079) 4900 4400 / +91 98250 11999',
    image: 'https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=800&auto=format&fit=crop',
    features: ['Private Bridal Trousseau Vault', 'Champagne & High-Tea Salon', 'In-House Master Karigar Studio'],
  },
  {
    city: 'Surat (Diamond Capital)',
    name: 'SVARNA Ghod Dod Solitaire Salon',
    address: 'Platinum Galleria, Ghod Dod Road, Athwa, Surat, Gujarat 395007',
    hours: 'Monday – Saturday: 10:30 AM – 8:30 PM',
    phone: '+91 (0261) 289 1100 / +91 98251 77220',
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=800&auto=format&fit=crop',
    features: ['Direct Surat Diamond Bourse Sourcing', 'High-Carat Solitaire Room', '3D Laser Assaying'],
  },
  {
    city: 'Rajkot (Gold Heritage)',
    name: 'SVARNA Soni Bazar Heritage Haveli',
    address: 'Palace Road, Near Historic Soni Bazar, Rajkot, Gujarat 360001',
    hours: 'Monday – Saturday: 10:30 AM – 8:00 PM',
    phone: '+91 (0281) 224 8890 / +91 98240 33119',
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800&auto=format&fit=crop',
    features: ['22K & 24K Sovereign Gold Vault', 'Traditional Saurashtra Temple Jewellery', 'Wax Die Customization'],
  },
  {
    city: 'Vadodara',
    name: 'SVARNA Sayaji Pavilion',
    address: 'RC Dutt Road, Alkapuri High Street, Vadodara, Gujarat 390007',
    hours: 'Tuesday – Sunday: 11:00 AM – 8:30 PM',
    phone: '+91 (0265) 235 9900',
    image: 'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?q=80&w=800&auto=format&fit=crop',
    features: ['Royal Gaekwad Heritage Collection', 'Uncut Polki Viewing Room', 'VIP Concierge'],
  },
  {
    city: 'Jamnagar',
    name: 'SVARNA Darbargadh Salon',
    address: 'Darbargadh Chowk, Old Heritage City, Jamnagar, Gujarat 361001',
    hours: 'Monday – Saturday: 10:00 AM – 7:30 PM',
    phone: '+91 (0288) 267 1144',
    image: 'https://images.unsplash.com/photo-1611591475155-426c754d434f?q=80&w=800&auto=format&fit=crop',
    features: ['Basra Pearl Tassels', 'Emerald Cabochon Sorting', 'Hereditary Goldsmith Consultations'],
  },
  {
    city: 'Bhavnagar',
    name: 'SVARNA Crescent Salon',
    address: 'Crescent Circle, Waghawadi Road, Bhavnagar, Gujarat 364002',
    hours: 'Monday – Saturday: 10:30 AM – 8:00 PM',
    phone: '+91 (0278) 242 5500',
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=800&auto=format&fit=crop',
    features: ['Traditional Kathiawadi Kadas', 'Bridal Chokers', 'Private Consultation Suite'],
  },
];

export const StoreLocatorPage: React.FC = () => {
  const [selectedCity, setSelectedCity] = useState<string>('All');

  const filteredBoutiques =
    selectedCity === 'All'
      ? GUJARAT_BOUTIQUES
      : GUJARAT_BOUTIQUES.filter((b) => b.city.toLowerCase().includes(selectedCity.toLowerCase()));

  return (
    <div className="min-h-screen bg-obsidian-950 text-pearl-100 pt-28 pb-24">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-6 mb-16 text-center">
        <span className="text-xs font-cinzel tracking-[0.3em] text-gold-400 uppercase inline-block border-b border-gold-500/30 pb-1 mb-4">
          GUJARAT FLAGSHIP SALONS & PRIVATE VAULTS
        </span>
        <h1 className="font-editorial text-4xl sm:text-6xl text-pearl-100 font-light max-w-3xl mx-auto">
          Visit Our <span className="text-gold-gradient italic font-normal">Gujarat Salons</span>
        </h1>
        <p className="mt-4 text-xs sm:text-sm text-stone-300 max-w-xl mx-auto font-light leading-relaxed">
          Step into a private sanctuary of Gujarat high jewellery. Experience Gujarati hospitality, inspect certified Surat solitaires, and try on 22K Rajkot gold heirlooms in person.
        </p>

        {/* City Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
          {['All', 'Ahmedabad', 'Surat', 'Rajkot', 'Vadodara', 'Jamnagar', 'Bhavnagar'].map((c) => (
            <button
              key={c}
              onClick={() => setSelectedCity(c)}
              className={`px-4 py-2 text-xs font-cinzel border rounded-sm transition-all ${
                selectedCity === c
                  ? 'border-gold-400 bg-gold-500/20 text-gold-300 font-bold shadow-[0_0_12px_rgba(212,175,55,0.2)]'
                  : 'border-gold-500/20 text-stone-400 hover:border-gold-500/40'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Salons Grid */}
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredBoutiques.map((b) => (
          <div
            key={b.name}
            className="group rounded-sm bg-obsidian-900/50 border border-gold-500/20 overflow-hidden hover:border-gold-400 transition-all flex flex-col justify-between shadow-xl"
          >
            <div>
              <div className="relative aspect-[16/10] overflow-hidden bg-obsidian-950">
                <img
                  src={b.image}
                  alt={b.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950/90 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-4 text-xs font-cinzel text-gold-300 font-bold uppercase">
                  {b.city}
                </span>
              </div>

              <div className="p-6 space-y-4">
                <h3 className="font-editorial text-2xl text-pearl-100 leading-snug">
                  {b.name}
                </h3>

                <div className="space-y-2 text-xs text-stone-300 font-light">
                  <p className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-gold-400 flex-shrink-0 mt-0.5" />
                    <span>{b.address}</span>
                  </p>
                  <p className="flex items-start gap-2">
                    <Clock className="w-4 h-4 text-gold-400 flex-shrink-0 mt-0.5" />
                    <span>{b.hours}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-gold-400 flex-shrink-0" />
                    <span>{b.phone}</span>
                  </p>
                </div>

                <div className="pt-3 border-t border-gold-500/10 space-y-1">
                  {b.features.map((feat) => (
                    <span
                      key={feat}
                      className="inline-block text-[10px] font-cinzel text-gold-300/80 mr-3 mb-1"
                    >
                      • {feat}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-6 pt-0">
              <Link
                to="/bespoke"
                className="w-full py-3 bg-gold-500/10 border border-gold-400/40 text-gold-300 text-xs font-cinzel font-semibold tracking-wider uppercase hover:bg-gold-metallic hover:text-obsidian-950 transition-all flex items-center justify-center gap-2 rounded-sm"
              >
                <Calendar className="w-3.5 h-3.5" /> Book Private Appointment
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
