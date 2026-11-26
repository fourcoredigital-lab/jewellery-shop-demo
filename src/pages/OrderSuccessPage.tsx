import React from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  CheckCircle,
  ShieldCheck,
  Package,
  Truck,
  Printer,
  Sparkles,
  Download,
  Calendar,
  MapPin,
  Clock,
  ArrowRight,
} from 'lucide-react';
import { useCurrency } from '../context/CurrencyContext';
import { Order } from '../types';

export const OrderSuccessPage: React.FC = () => {
  const { orderId } = useParams<{ orderId: string }>();
  const { formatPrice } = useCurrency();

  // Retrieve order from localStorage or create fallback
  let order: Order | null = null;
  try {
    const orders: Order[] = JSON.parse(localStorage.getItem('svarna_orders') || '[]');
    order = orders.find((o) => o.orderNumber === orderId || o.id === orderId) || null;
  } catch {
    // fallback
  }

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-obsidian-950 text-pearl-100 pt-32 pb-24">
      <div className="max-w-4xl mx-auto px-6">
        {/* Top Success Banner */}
        <div className="text-center space-y-4 mb-12">
          <div className="w-20 h-20 mx-auto rounded-full bg-gold-500/10 border-2 border-gold-400 flex items-center justify-center text-gold-400 shadow-[0_0_30px_rgba(212,175,55,0.3)]">
            <CheckCircle className="w-10 h-10" />
          </div>

          <span className="text-xs font-cinzel tracking-[0.3em] text-gold-400 uppercase block">
            PAYMENT CONFIRMED • ATELIER COMMISSION ENGAGED
          </span>

          <h1 className="font-editorial text-4xl sm:text-5xl text-pearl-100">
            A Royal Acquisition Confirmed
          </h1>

          <p className="text-xs sm:text-sm text-stone-300 max-w-lg mx-auto font-light leading-relaxed">
            Order Dossier <strong className="text-gold-300 font-cinzel">#{orderId}</strong> has been logged with our Master Gemologist. Your certificate of authenticity and hallmarking documentation are being prepared.
          </p>

          <div className="flex items-center justify-center gap-4 pt-2">
            <button
              onClick={handlePrint}
              className="px-5 py-2 border border-gold-500/30 text-stone-300 hover:text-gold-300 hover:border-gold-400 text-xs font-cinzel tracking-wider uppercase rounded-sm flex items-center gap-2 transition-colors"
            >
              <Printer className="w-3.5 h-3.5" /> Print Receipt
            </button>
            <Link
              to="/catalog"
              className="px-5 py-2 bg-gold-metallic text-obsidian-950 text-xs font-cinzel font-bold tracking-wider uppercase rounded-sm hover:brightness-110 transition-all flex items-center gap-1.5"
            >
              Return to Vault <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Armored Courier Tracking Timeline */}
        <div className="p-8 rounded-sm bg-obsidian-900/40 border border-gold-500/20 mb-10 shadow-2xl">
          <div className="flex items-center justify-between border-b border-gold-500/15 pb-4 mb-8">
            <div>
              <span className="text-[10px] font-cinzel text-gold-400 uppercase tracking-widest">
                INSURED TRANSIT STATUS
              </span>
              <h3 className="font-cinzel text-base text-pearl-100 font-bold tracking-wide">
                Tracking: {order?.trackingNumber || 'ARM-IN-884210'}
              </h3>
            </div>
            <div className="text-right">
              <span className="text-[10px] font-cinzel text-stone-400 block">ESTIMATED DELIVERY</span>
              <span className="font-cinzel text-xs text-gold-300 font-semibold">
                Within 3-5 Business Days
              </span>
            </div>
          </div>

          {/* Timeline Steps */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
            <div className="space-y-2">
              <div className="w-8 h-8 rounded-full bg-gold-400 text-obsidian-950 font-cinzel font-bold text-xs flex items-center justify-center shadow-[0_0_12px_#D4AF37]">
                ✓
              </div>
              <h4 className="font-cinzel text-xs text-gold-300 font-semibold">Order Placed</h4>
              <p className="text-[11px] text-stone-400">Escrow payment verified via Razorpay.</p>
            </div>

            <div className="space-y-2">
              <div className="w-8 h-8 rounded-full bg-gold-500/20 border border-gold-400 text-gold-300 font-cinzel font-bold text-xs flex items-center justify-center">
                2
              </div>
              <h4 className="font-cinzel text-xs text-pearl-100 font-semibold">Atelier Inspection</h4>
              <p className="text-[11px] text-stone-400">Ultrasonic cleaning & claw check.</p>
            </div>

            <div className="space-y-2">
              <div className="w-8 h-8 rounded-full bg-obsidian-950 border border-gold-500/30 text-stone-500 font-cinzel font-bold text-xs flex items-center justify-center">
                3
              </div>
              <h4 className="font-cinzel text-xs text-stone-400 font-semibold">BIS Hallmarking</h4>
              <p className="text-[11px] text-stone-500">Government laser HUID authentication.</p>
            </div>

            <div className="space-y-2">
              <div className="w-8 h-8 rounded-full bg-obsidian-950 border border-gold-500/30 text-stone-500 font-cinzel font-bold text-xs flex items-center justify-center">
                4
              </div>
              <h4 className="font-cinzel text-xs text-stone-400 font-semibold">Armored Hand Delivery</h4>
              <p className="text-[11px] text-stone-500">Signature armed escort transit.</p>
            </div>
          </div>
        </div>

        {/* Itemized Order Receipt */}
        {order && (
          <div className="p-8 rounded-sm bg-obsidian-900/60 border border-gold-500/20 shadow-2xl space-y-6">
            <h3 className="font-cinzel text-sm tracking-widest text-gold-300 font-bold uppercase border-b border-gold-500/15 pb-3">
              Itemized Heirlooms Dossier
            </h3>

            <div className="space-y-4">
              {order.items.map((item, idx) => (
                <div key={idx} className="flex gap-4 items-center justify-between pb-4 border-b border-gold-500/10">
                  <div className="flex gap-4 items-center">
                    <img
                      src={item.product.images[0]}
                      alt={item.product.title}
                      className="w-16 h-16 rounded object-cover border border-gold-500/20 bg-obsidian-950"
                    />
                    <div>
                      <h4 className="font-editorial text-lg text-pearl-100">{item.product.title}</h4>
                      <p className="text-[11px] text-stone-400">
                        {item.selectedPurity} Gold • Qty: {item.quantity} • Weight: {item.product.grossWeight}
                      </p>
                      {item.engravedText && (
                        <p className="text-[10px] text-amber-300/80 italic">
                          Inscription: "{item.engravedText}"
                        </p>
                      )}
                    </div>
                  </div>

                  <span className="font-cinzel text-sm text-gold-300 font-bold">
                    {formatPrice(item.product.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            {/* Financial Summary */}
            <div className="pt-2 space-y-2 text-xs text-stone-300 border-t border-gold-500/15">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>{formatPrice(order.subtotal)}</span>
              </div>
              {order.discount > 0 && (
                <div className="flex justify-between text-gold-400">
                  <span>Privilege Discount</span>
                  <span>-{formatPrice(order.discount)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Precious Metal Tax (3% GST)</span>
                <span>{formatPrice(order.gst)}</span>
              </div>
              <div className="flex justify-between">
                <span>Insured White-Glove Courier</span>
                <span className="text-gold-300 font-cinzel">COMPLIMENTARY</span>
              </div>
              <div className="flex justify-between text-base font-cinzel font-bold text-pearl-100 pt-3 border-t border-gold-500/20">
                <span>Total Paid</span>
                <span className="text-gold-300">{formatPrice(order.total)}</span>
              </div>
            </div>

            {/* Shipping Details */}
            <div className="pt-4 border-t border-gold-500/15 text-xs text-stone-400 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <span className="font-cinzel text-pearl-200 block mb-1">DISPATCH RECIPIENT</span>
                <p className="text-pearl-100">{order.shippingAddress.fullName}</p>
                <p>{order.shippingAddress.phone}</p>
                <p>{order.shippingAddress.email}</p>
              </div>
              <div>
                <span className="font-cinzel text-pearl-200 block mb-1">ARMORED DESTINATION</span>
                <p>{order.shippingAddress.addressLine1}</p>
                <p>
                  {order.shippingAddress.city}, {order.shippingAddress.state} - {order.shippingAddress.pincode}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
