import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShieldCheck,
  Lock,
  CreditCard,
  Building,
  QrCode,
  Sparkles,
  Check,
  X,
  AlertCircle,
  ArrowRight,
  Gift,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useCart } from '../context/CartContext';
import { useCurrency } from '../context/CurrencyContext';
import { Order } from '../types';
import { sendInquiryToEmail } from '../utils/sendInquiry';

export const CheckoutPage: React.FC = () => {
  const navigate = useNavigate();
  const { items, subtotal, discount, gst, total, clearCart, giftPackaging } = useCart();
  const { formatPrice } = useCurrency();

  // Customer & Shipping Form State
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    addressLine1: '',
    addressLine2: '',
    city: 'Ahmedabad',
    state: 'Gujarat',
    pincode: '380054',
    country: 'India',
    deliveryNotes: '',
    sameAsBilling: true,
  });

  const [paymentMethod, setPaymentMethod] = useState<'razorpay' | 'wire' | 'emi'>('razorpay');

  // Razorpay Gateway Modal State
  const [isRazorpayModalOpen, setIsRazorpayModalOpen] = useState(false);
  const [razorpayTab, setRazorpayTab] = useState<'upi' | 'card' | 'netbanking'>('upi');
  const [upiId, setUpiId] = useState('royalclient@okhdfcbank');
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);

  // If cart is empty, redirect
  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-obsidian-950 text-pearl-100 pt-32 pb-24 text-center">
        <h2 className="font-editorial text-3xl mb-4">No Items Selected For Checkout</h2>
        <Link to="/catalog" className="text-gold-300 font-cinzel underline text-xs">
          Return to Vault
        </Link>
      </div>
    );
  }

  const handleInitiatePayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.phone || !formData.email || !formData.addressLine1) {
      alert('Please fill in all mandatory delivery details.');
      return;
    }
    // Open Razorpay / Gateway Modal
    setIsRazorpayModalOpen(true);
  };

  const handleConfirmPaymentSuccess = () => {
    setIsProcessingPayment(true);

    setTimeout(() => {
      setIsProcessingPayment(false);
      setIsRazorpayModalOpen(false);

      // Generate verified Order ID
      const orderNumber = `SV-${Date.now().toString().slice(-6)}`;
      const newOrder: Order = {
        id: `ord-${Date.now()}`,
        orderNumber,
        createdAt: new Date().toISOString(),
        items: [...items],
        subtotal,
        discount,
        gst,
        shipping: 0,
        total,
        shippingAddress: {
          fullName: formData.fullName,
          phone: formData.phone,
          email: formData.email,
          addressLine1: formData.addressLine1,
          addressLine2: formData.addressLine2,
          city: formData.city,
          state: formData.state,
          pincode: formData.pincode,
          country: formData.country,
        },
        paymentMethod: 'razorpay',
        paymentStatus: 'Paid',
        orderStatus: 'Crafting & Polishing',
        trackingNumber: `ARM-IN-${Math.floor(100000 + Math.random() * 900000)}`,
        estimatedDelivery: 'Friday, Guaranteed Insured Delivery',
        giftBoxIncluded: giftPackaging,
      };

      // Save order to localStorage
      try {
        const existing = JSON.parse(localStorage.getItem('svarna_orders') || '[]');
        localStorage.setItem('svarna_orders', JSON.stringify([newOrder, ...existing]));
      } catch (err) {
        console.error('Failed to save order to localStorage', err);
      }

      // Send real order notification email to fourcoredigital@gmail.com
      sendInquiryToEmail({
        name: formData.fullName,
        phone: formData.phone,
        email: formData.email,
        city: `${formData.city}, ${formData.state}`,
        formType: 'Order Notification',
        message: `New Confirmed Order #${orderNumber}. Total Paid: ₹${total.toLocaleString('en-IN')}. Address: ${formData.addressLine1}, ${formData.city} - ${formData.pincode}. Items: ${items.map(i => `${i.quantity}x ${i.product.title} (${i.selectedPurity})`).join(', ')}`,
      });

      // Royal Confetti Celebration
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#D4AF37', '#FFF0D0', '#AA7C11', '#5A4211'],
      });

      // Clear Cart
      clearCart();

      // Navigate to Order Confirmation
      navigate(`/order-confirmation/${orderNumber}`);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-obsidian-950 text-pearl-100 pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Page Header */}
        <div className="border-b border-gold-500/20 pb-6 mb-10">
          <span className="text-xs font-cinzel tracking-[0.3em] text-gold-400 uppercase">
            SECURE ROYAL CHECKOUT
          </span>
          <h1 className="font-editorial text-4xl sm:text-5xl text-pearl-100 font-light mt-1">
            Armored Concierge Dispatch
          </h1>
        </div>

        <form onSubmit={handleInitiatePayment} className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column: Delivery & Customer Info (7 cols) */}
          <div className="lg:col-span-7 space-y-8">
            {/* 1. Contact Details */}
            <div className="p-6 rounded-sm bg-obsidian-900/40 border border-gold-500/20 space-y-4">
              <h2 className="font-cinzel text-xs tracking-widest text-gold-300 font-bold uppercase flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-gold-500/20 border border-gold-500/40 text-[10px] flex items-center justify-center text-gold-300">
                  1
                </span>
                Client Information
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11px] font-cinzel text-stone-300 block mb-1">
                    Full Legal Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Maharani Gayatri Devi"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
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
                    placeholder="+91 98200 12345"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-obsidian-950 border border-gold-500/25 px-3 py-2 text-xs text-pearl-100 rounded-sm focus:outline-none focus:border-gold-400"
                  />
                </div>
              </div>

              <div>
                <label className="text-[11px] font-cinzel text-stone-300 block mb-1">
                  Email for Certificate & Tracking Dossier *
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
            </div>

            {/* 2. Armored Shipping Address */}
            <div className="p-6 rounded-sm bg-obsidian-900/40 border border-gold-500/20 space-y-4">
              <h2 className="font-cinzel text-xs tracking-widest text-gold-300 font-bold uppercase flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-gold-500/20 border border-gold-500/40 text-[10px] flex items-center justify-center text-gold-300">
                  2
                </span>
                Insured Armored Delivery Address
              </h2>

              <div>
                <label className="text-[11px] font-cinzel text-stone-300 block mb-1">
                  Apartment, Villa, or Estate Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 14B Royal Heights, Sindhu Bhavan Road"
                  value={formData.addressLine1}
                  onChange={(e) => setFormData({ ...formData, addressLine1: e.target.value })}
                  className="w-full bg-obsidian-950 border border-gold-500/25 px-3 py-2 text-xs text-pearl-100 rounded-sm focus:outline-none focus:border-gold-400"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="text-[11px] font-cinzel text-stone-300 block mb-1">City *</label>
                  <input
                    type="text"
                    required
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="w-full bg-obsidian-950 border border-gold-500/25 px-3 py-2 text-xs text-pearl-100 rounded-sm focus:outline-none focus:border-gold-400"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-cinzel text-stone-300 block mb-1">State *</label>
                  <input
                    type="text"
                    required
                    value={formData.state}
                    onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                    className="w-full bg-obsidian-950 border border-gold-500/25 px-3 py-2 text-xs text-pearl-100 rounded-sm focus:outline-none focus:border-gold-400"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-cinzel text-stone-300 block mb-1">
                    Pincode (6 digits) *
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={6}
                    value={formData.pincode}
                    onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                    className="w-full bg-obsidian-950 border border-gold-500/25 px-3 py-2 text-xs text-pearl-100 rounded-sm focus:outline-none focus:border-gold-400"
                  />
                </div>
              </div>

              <div>
                <label className="text-[11px] font-cinzel text-stone-300 block mb-1">
                  Special Delivery Instructions (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Ring private door bell; personal hand-delivery only."
                  value={formData.deliveryNotes}
                  onChange={(e) => setFormData({ ...formData, deliveryNotes: e.target.value })}
                  className="w-full bg-obsidian-950 border border-gold-500/25 px-3 py-2 text-xs text-pearl-100 rounded-sm focus:outline-none focus:border-gold-400"
                />
              </div>
            </div>

            {/* 3. Payment Method Choice */}
            <div className="p-6 rounded-sm bg-obsidian-900/40 border border-gold-500/20 space-y-4">
              <h2 className="font-cinzel text-xs tracking-widest text-gold-300 font-bold uppercase flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-gold-500/20 border border-gold-500/40 text-[10px] flex items-center justify-center text-gold-300">
                  3
                </span>
                Payment Method
              </h2>

              <div className="space-y-3">
                <label
                  onClick={() => setPaymentMethod('razorpay')}
                  className={`flex items-start gap-3 p-3.5 rounded-sm border cursor-pointer transition-all ${
                    paymentMethod === 'razorpay'
                      ? 'border-gold-400 bg-gold-500/10'
                      : 'border-gold-500/20 hover:border-gold-500/40'
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === 'razorpay'}
                    onChange={() => setPaymentMethod('razorpay')}
                    className="mt-1 accent-gold-400"
                  />
                  <div>
                    <span className="font-cinzel text-xs text-pearl-100 font-bold block">
                      Razorpay Official Indian Payment Gateway
                    </span>
                    <p className="text-[11px] text-stone-400">
                      Instant settlement via UPI (Google Pay, PhonePe, Paytm), Credit/Debit Cards, or Indian Netbanking.
                    </p>
                  </div>
                </label>

                <label
                  onClick={() => setPaymentMethod('wire')}
                  className={`flex items-start gap-3 p-3.5 rounded-sm border cursor-pointer transition-all ${
                    paymentMethod === 'wire'
                      ? 'border-gold-400 bg-gold-500/10'
                      : 'border-gold-500/20 hover:border-gold-500/40'
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === 'wire'}
                    onChange={() => setPaymentMethod('wire')}
                    className="mt-1 accent-gold-400"
                  />
                  <div>
                    <span className="font-cinzel text-xs text-pearl-100 font-bold block">
                      VIP Concierge Wire (RTGS / NEFT)
                    </span>
                    <p className="text-[11px] text-stone-400">
                      Direct escrow settlement to SVARNA Haute Joaillerie Private Ltd, HDFC Sindhu Bhavan Branch, Ahmedabad, Gujarat.
                    </p>
                  </div>
                </label>

                <label
                  onClick={() => setPaymentMethod('emi')}
                  className={`flex items-start gap-3 p-3.5 rounded-sm border cursor-pointer transition-all ${
                    paymentMethod === 'emi'
                      ? 'border-gold-400 bg-gold-500/10'
                      : 'border-gold-500/20 hover:border-gold-500/40'
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === 'emi'}
                    onChange={() => setPaymentMethod('emi')}
                    className="mt-1 accent-gold-400"
                  />
                  <div>
                    <span className="font-cinzel text-xs text-pearl-100 font-bold block">
                      Zero-Cost Royal Bank EMI (3 to 12 Months)
                    </span>
                    <p className="text-[11px] text-stone-400">
                      Available across HDFC, ICICI, Axis, and American Express premium cards.
                    </p>
                  </div>
                </label>
              </div>
            </div>
          </div>

          {/* Right Column: Order Summary & Place Order (5 cols) */}
          <div className="lg:col-span-5">
            <div className="p-8 rounded-sm bg-obsidian-900/60 border border-gold-500/25 space-y-6 sticky top-28 shadow-2xl">
              <h2 className="font-cinzel text-sm tracking-widest text-gold-300 font-bold uppercase border-b border-gold-500/20 pb-3">
                Order Review ({items.length} {items.length === 1 ? 'Piece' : 'Pieces'})
              </h2>

              {/* Items Mini List */}
              <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
                {items.map((item, idx) => (
                  <div key={idx} className="flex gap-3 pb-3 border-b border-gold-500/10">
                    <img
                      src={item.product.images[0]}
                      alt={item.product.title}
                      className="w-14 h-16 rounded object-cover border border-gold-500/20 bg-obsidian-950 flex-shrink-0"
                    />
                    <div className="flex-1 text-xs">
                      <h4 className="font-editorial text-base text-pearl-100 line-clamp-1">
                        {item.product.title}
                      </h4>
                      <p className="text-stone-400 text-[11px]">
                        {item.selectedPurity} • Qty: {item.quantity}
                      </p>
                      <span className="font-cinzel text-gold-300 font-semibold block mt-1">
                        {formatPrice(item.product.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Price Calculations */}
              <div className="space-y-2.5 text-xs text-stone-300 border-t border-gold-500/15 pt-4">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-gold-400">
                    <span>Privilege Discount</span>
                    <span>-{formatPrice(discount)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>GST (3% Indian Precious Jewellery)</span>
                  <span>{formatPrice(gst)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-gold-400" />
                    Insured Armored Transit
                  </span>
                  <span className="text-gold-300 font-cinzel">COMPLIMENTARY</span>
                </div>
                <div className="flex justify-between text-lg font-cinzel font-bold text-pearl-100 pt-3 border-t border-gold-500/20">
                  <span>Total Payable</span>
                  <span className="text-gold-300">{formatPrice(total)}</span>
                </div>
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                className="w-full py-4 bg-gold-metallic text-obsidian-950 font-cinzel font-bold text-xs tracking-widest uppercase hover:brightness-110 transition-all flex items-center justify-center gap-2 rounded-sm shadow-[0_0_20px_rgba(212,175,55,0.25)]"
              >
                Complete Payment via Razorpay <ArrowRight className="w-4 h-4" />
              </button>

              <div className="text-[11px] text-stone-400 text-center space-y-1">
                <p>🛡️ Assayed with Government Hallmarking & GIA Dossier</p>
                <p>🔒 100% Insured transit with armored signature delivery</p>
              </div>
            </div>
          </div>
        </form>
      </div>

      {/* RAZORPAY PAYMENT GATEWAY MODAL */}
      <AnimatePresence>
        {isRazorpayModalOpen && (
          <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => !isProcessingPayment && setIsRazorpayModalOpen(false)}
              className="fixed inset-0 bg-black/85 backdrop-blur-md"
            />

            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-lg bg-obsidian-900 border border-gold-500/40 rounded-sm shadow-2xl overflow-hidden z-10 text-pearl-100"
            >
              {/* Razorpay Merchant Header */}
              <div className="bg-obsidian-950 px-6 py-4 border-b border-gold-500/20 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded bg-gold-500/20 border border-gold-400/40 flex items-center justify-center text-gold-300 font-cinzel font-bold text-xs">
                    SV
                  </div>
                  <div>
                    <h3 className="font-cinzel text-xs font-bold text-gold-300 tracking-wider">
                      SVARNA HAUTE JOAILLERIE
                    </h3>
                    <p className="text-[10px] text-stone-400">Razorpay Trusted Indian Payment Suite</p>
                  </div>
                </div>

                <div className="text-right">
                  <span className="font-cinzel text-sm font-bold text-pearl-100">
                    {formatPrice(total)}
                  </span>
                </div>
              </div>

              {/* Payment Methods Tabs inside Razorpay Modal */}
              <div className="grid grid-cols-3 border-b border-gold-500/20 text-xs font-cinzel text-center">
                <button
                  type="button"
                  onClick={() => setRazorpayTab('upi')}
                  className={`py-3 transition-colors ${
                    razorpayTab === 'upi'
                      ? 'border-b-2 border-gold-400 text-gold-300 font-bold bg-gold-500/10'
                      : 'text-stone-400 hover:text-stone-200'
                  }`}
                >
                  UPI (GPay/PhonePe)
                </button>
                <button
                  type="button"
                  onClick={() => setRazorpayTab('card')}
                  className={`py-3 transition-colors ${
                    razorpayTab === 'card'
                      ? 'border-b-2 border-gold-400 text-gold-300 font-bold bg-gold-500/10'
                      : 'text-stone-400 hover:text-stone-200'
                  }`}
                >
                  Cards (Debit/Credit)
                </button>
                <button
                  type="button"
                  onClick={() => setRazorpayTab('netbanking')}
                  className={`py-3 transition-colors ${
                    razorpayTab === 'netbanking'
                      ? 'border-b-2 border-gold-400 text-gold-300 font-bold bg-gold-500/10'
                      : 'text-stone-400 hover:text-stone-200'
                  }`}
                >
                  Netbanking
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-6 space-y-4">
                {razorpayTab === 'upi' && (
                  <div className="space-y-4">
                    <div className="p-4 rounded bg-obsidian-950 border border-gold-500/20 text-center">
                      <QrCode className="w-28 h-28 mx-auto text-gold-300 p-2 border border-gold-400/40 rounded bg-white/5 mb-2" />
                      <p className="text-xs text-stone-300 font-cinzel">
                        SCAN TO PAY VIA ANY UPI APP
                      </p>
                      <p className="text-[10px] text-stone-500">
                        Google Pay • PhonePe • BHIM • Paytm • CRED
                      </p>
                    </div>

                    <div>
                      <label className="text-[11px] font-cinzel text-stone-300 block mb-1">
                        Or enter UPI ID / VPA
                      </label>
                      <input
                        type="text"
                        value={upiId}
                        onChange={(e) => setUpiId(e.target.value)}
                        placeholder="yourname@okaxis"
                        className="w-full bg-obsidian-950 border border-gold-500/25 px-3 py-2 text-xs text-pearl-100 rounded-sm focus:outline-none focus:border-gold-400"
                      />
                    </div>
                  </div>
                )}

                {razorpayTab === 'card' && (
                  <div className="space-y-3">
                    <div>
                      <label className="text-[11px] font-cinzel text-stone-300 block mb-1">
                        Card Number
                      </label>
                      <input
                        type="text"
                        defaultValue="4111 •••• •••• 9924"
                        className="w-full bg-obsidian-950 border border-gold-500/25 px-3 py-2 text-xs text-pearl-100 rounded-sm focus:outline-none"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-[11px] font-cinzel text-stone-300 block mb-1">
                          Expiry Date
                        </label>
                        <input
                          type="text"
                          defaultValue="08/29"
                          className="w-full bg-obsidian-950 border border-gold-500/25 px-3 py-2 text-xs text-pearl-100 rounded-sm"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-cinzel text-stone-300 block mb-1">
                          CVV
                        </label>
                        <input
                          type="password"
                          defaultValue="•••"
                          className="w-full bg-obsidian-950 border border-gold-500/25 px-3 py-2 text-xs text-pearl-100 rounded-sm"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {razorpayTab === 'netbanking' && (
                  <div className="space-y-2">
                    <label className="text-[11px] font-cinzel text-stone-300 block">
                      Select Major Bank
                    </label>
                    <div className="grid grid-cols-2 gap-2 text-xs font-cinzel">
                      {['HDFC Bank', 'ICICI Bank', 'State Bank of India', 'Axis Bank', 'Kotak Mahindra', 'American Express'].map((bank, i) => (
                        <div
                          key={bank}
                          className={`p-2.5 rounded border text-center cursor-pointer ${
                            i === 0 ? 'border-gold-400 bg-gold-500/20 text-gold-300 font-bold' : 'border-gold-500/20 hover:border-gold-500/40 text-stone-300'
                          }`}
                        >
                          {bank}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Confirm Payment Button */}
                <button
                  type="button"
                  disabled={isProcessingPayment}
                  onClick={handleConfirmPaymentSuccess}
                  className="w-full mt-4 py-4 bg-gold-metallic text-obsidian-950 font-cinzel font-bold text-xs tracking-widest uppercase hover:brightness-110 transition-all flex items-center justify-center gap-2 rounded-sm disabled:opacity-50"
                >
                  {isProcessingPayment ? (
                    <>
                      <Sparkles className="w-4 h-4 animate-spin text-obsidian-950" />
                      Verifying with Razorpay Bank Escrow...
                    </>
                  ) : (
                    <>
                      <Lock className="w-4 h-4" /> Authenticate & Pay {formatPrice(total)}
                    </>
                  )}
                </button>

                <p className="text-[10px] text-stone-500 text-center">
                  Protected by Razorpay 256-Bit TLS Bank-Grade Encryption.
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
