import React, { useState, useEffect } from 'react';
import {
  Layers,
  TrendingUp,
  Package,
  Users,
  Plus,
  Trash2,
  Edit2,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Search,
  Lock,
  ArrowRight,
  Eye,
  Calendar,
} from 'lucide-react';
import { INITIAL_PRODUCTS } from '../data/products';
import { Product, Order, BespokeInquiry, JewelleryCategory, CollectionType, GoldPurity, MetalColor } from '../types';
import { useCurrency } from '../context/CurrencyContext';

export const AdminDashboardPage: React.FC = () => {
  const { formatPrice } = useCurrency();

  // Authentication gate
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return localStorage.getItem('svarna_admin_auth') === 'true';
  });
  const [passcode, setPasscode] = useState('');
  const [authError, setAuthError] = useState(false);

  // Tab State
  const [activeTab, setActiveTab] = useState<'overview' | 'products' | 'orders' | 'inquiries'>('overview');

  // Products State (Merged with localStorage)
  const [products, setProducts] = useState<Product[]>(() => {
    try {
      const stored = localStorage.getItem('svarna_custom_products');
      return stored ? JSON.parse(stored) : INITIAL_PRODUCTS;
    } catch {
      return INITIAL_PRODUCTS;
    }
  });

  // Orders State
  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const stored = localStorage.getItem('svarna_orders');
      if (stored) return JSON.parse(stored);
      // Demo initial order
      return [
        {
          id: 'ord-demo-01',
          orderNumber: 'SV-782190',
          createdAt: new Date().toISOString(),
          items: [
            {
              product: INITIAL_PRODUCTS[0],
              quantity: 1,
              selectedPurity: '22K',
              selectedMetalColor: 'Antique Gold',
            },
          ],
          subtotal: 845000,
          discount: 0,
          gst: 25350,
          shipping: 0,
          total: 870350,
          shippingAddress: {
            fullName: 'Maharani Alisha Singhania',
            phone: '+91 98200 88210',
            email: 'alisha@singhania.com',
            addressLine1: 'Villa 12, Carmichael Road',
            city: 'Mumbai',
            state: 'Maharashtra',
            pincode: '400026',
            country: 'India',
          },
          paymentMethod: 'razorpay',
          paymentStatus: 'Paid',
          orderStatus: 'Hallmark Verification',
          trackingNumber: 'ARM-IN-889124',
          estimatedDelivery: 'Friday Insured Signature Courier',
          giftBoxIncluded: true,
        },
      ];
    } catch {
      return [];
    }
  });

  // Inquiries State
  const [inquiries, setInquiries] = useState<BespokeInquiry[]>(() => {
    try {
      const stored = localStorage.getItem('svarna_inquiries');
      if (stored) return JSON.parse(stored);
      return [
        {
          id: 'inq-demo-01',
          name: 'Princess Radhika Rao',
          phone: '+91 98110 44221',
          email: 'radhika@royals.in',
          city: 'New Delhi',
          preferredConsultation: 'In-Boutique (Private Salon)',
          jewelleryType: 'Royal Bridal Trousseau Suite',
          goldPurity: '22K Royal Gold',
          estimatedBudget: '₹25,00,000+ (High Joaillerie Vault)',
          timeline: '4 Weeks',
          notes: 'Seeking an imperial uncut Polki and Zambian emerald necklace with custom matching chandelier earrings.',
          date: new Date().toISOString(),
          status: 'Assigned to Master Gemologist',
        },
      ];
    } catch {
      return [];
    }
  });

  // New Product Modal State
  const [isAddProductOpen, setIsAddProductOpen] = useState(false);
  const [newProductForm, setNewProductForm] = useState({
    title: '',
    subtitle: '',
    price: 350000,
    category: 'Necklaces' as JewelleryCategory,
    collection: 'Gold Jewellery' as CollectionType,
    purity: '22K' as GoldPurity,
    metalColor: 'Antique Gold' as MetalColor,
    grossWeight: '42.50g',
    netWeight: '38.20g',
    description: '',
    imageUrl: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=1200&auto=format&fit=crop',
    stockCount: 3,
  });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcode.trim() === 'svarna1968' || passcode.trim() === 'admin' || passcode.trim() === '1234') {
      setIsAuthenticated(true);
      localStorage.setItem('svarna_admin_auth', 'true');
      setAuthError(false);
    } else {
      setAuthError(true);
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('svarna_admin_auth');
  };

  // Add Product
  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProductForm.title || !newProductForm.price) return;

    const newProd: Product = {
      id: `sv-${Date.now().toString().slice(-4)}`,
      slug: newProductForm.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      title: newProductForm.title,
      subtitle: newProductForm.subtitle || `${newProductForm.purity} Handcrafted Fine Jewellery`,
      price: Number(newProductForm.price),
      category: newProductForm.category,
      collection: newProductForm.collection,
      purity: newProductForm.purity,
      metalColor: newProductForm.metalColor,
      grossWeight: newProductForm.grossWeight,
      netWeight: newProductForm.netWeight,
      description: newProductForm.description || 'Exclusive creation from the SVARNA atelier vault.',
      story: 'Handcrafted with ancestral goldsmithing techniques by royal patronized master karigars.',
      images: [newProductForm.imageUrl],
      tags: ['New Addition', newProductForm.category],
      inStock: true,
      stockCount: Number(newProductForm.stockCount),
      rating: 5.0,
      reviewCount: 1,
      sku: `SV-NEW-${Date.now().toString().slice(-4)}`,
      hallmarkCert: `BIS ${newProductForm.purity === '24K' ? '999' : newProductForm.purity === '22K' ? '916' : '750'} Hallmarked`,
    };

    const updated = [newProd, ...products];
    setProducts(updated);
    localStorage.setItem('svarna_custom_products', JSON.stringify(updated));
    setIsAddProductOpen(false);
  };

  // Delete Product
  const handleDeleteProduct = (id: string) => {
    if (window.confirm('Are you sure you wish to decommission this heirloom from the vault?')) {
      const updated = products.filter((p) => p.id !== id);
      setProducts(updated);
      localStorage.setItem('svarna_custom_products', JSON.stringify(updated));
    }
  };

  // Update Order Status
  const handleUpdateOrderStatus = (orderId: string, newStatus: Order['orderStatus']) => {
    const updated = orders.map((o) => (o.id === orderId ? { ...o, orderStatus: newStatus } : o));
    setOrders(updated);
    localStorage.setItem('svarna_orders', JSON.stringify(updated));
  };

  // Update Inquiry Status
  const handleUpdateInquiryStatus = (inqId: string, newStatus: any) => {
    const updated = inquiries.map((inq) => (inq.id === inqId ? { ...inq, status: newStatus } : inq));
    setInquiries(updated);
    localStorage.setItem('svarna_inquiries', JSON.stringify(updated));
  };

  // Metrics
  const totalVaultRevenue = orders.reduce((acc, o) => acc + o.total, 0) + 14850000; // includes atelier historical volume
  const totalStockCount = products.reduce((acc, p) => acc + p.stockCount, 0);

  // Authentication Login Gate
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-obsidian-950 text-pearl-100 pt-32 pb-24 flex items-center justify-center">
        <div className="w-full max-w-md p-8 rounded-sm bg-obsidian-900 border border-gold-500/30 shadow-2xl space-y-6">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 mx-auto rounded-full bg-gold-500/10 border border-gold-400 flex items-center justify-center text-gold-300">
              <Lock className="w-6 h-6" />
            </div>
            <h1 className="font-cinzel text-lg tracking-widest text-gold-300 font-bold">
              SVARNA ATELIER MANAGEMENT
            </h1>
            <p className="text-xs text-stone-400 font-light">
              Restricted to authorized salon directors & master gemologists.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="text-[11px] font-cinzel text-stone-300 block mb-1">
                Atelier Access Passcode
              </label>
              <input
                type="password"
                required
                placeholder="Enter passcode (e.g. svarna1968)"
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                className="w-full bg-obsidian-950 border border-gold-500/30 px-3 py-2.5 text-xs text-pearl-100 rounded-sm focus:outline-none focus:border-gold-400"
              />
              {authError && (
                <p className="text-xs text-red-400 mt-1">
                  Invalid passcode. Use <strong>svarna1968</strong> or <strong>admin</strong>.
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-gold-metallic text-obsidian-950 font-cinzel font-bold text-xs tracking-widest uppercase rounded-sm hover:brightness-110 transition-all"
            >
              Unlock Salon Portal
            </button>
          </form>

          <p className="text-[10px] text-stone-500 text-center">
            Default concierge key: <code className="text-gold-400">svarna1968</code>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-obsidian-950 text-pearl-100 pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-gold-500/20 pb-6 mb-8 gap-4">
          <div>
            <span className="text-xs font-cinzel tracking-[0.3em] text-gold-400 uppercase">
              SALON EXECUTIVE DESK
            </span>
            <h1 className="font-editorial text-4xl text-pearl-100 font-light mt-1">
              Atelier Command Center
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsAddProductOpen(true)}
              className="px-4 py-2 bg-gold-metallic text-obsidian-950 font-cinzel font-bold text-xs tracking-wider uppercase rounded-sm flex items-center gap-1.5 hover:brightness-110"
            >
              <Plus className="w-4 h-4" /> Commission New Piece
            </button>
            <button
              onClick={handleLogout}
              className="px-3 py-2 border border-stone-700 text-stone-400 hover:text-white text-xs font-cinzel rounded-sm"
            >
              Exit Portal
            </button>
          </div>
        </div>

        {/* Executive Metrics Overview */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <div className="p-6 rounded-sm bg-obsidian-900/50 border border-gold-500/20">
            <span className="text-[10px] font-cinzel text-stone-400 uppercase tracking-widest block mb-1">
              TOTAL COMMISSIONS REVENUE
            </span>
            <span className="font-cinzel text-2xl font-bold text-gold-300">
              {formatPrice(totalVaultRevenue)}
            </span>
            <span className="text-[10px] text-emerald-400 block mt-2">
              ↑ 18.4% vs previous fiscal quarter
            </span>
          </div>

          <div className="p-6 rounded-sm bg-obsidian-900/50 border border-gold-500/20">
            <span className="text-[10px] font-cinzel text-stone-400 uppercase tracking-widest block mb-1">
              ACTIVE ESCROW ORDERS
            </span>
            <span className="font-cinzel text-2xl font-bold text-pearl-100">
              {orders.length} Orders
            </span>
            <span className="text-[10px] text-gold-400 block mt-2">
              All insured under Armored Logistics
            </span>
          </div>

          <div className="p-6 rounded-sm bg-obsidian-900/50 border border-gold-500/20">
            <span className="text-[10px] font-cinzel text-stone-400 uppercase tracking-widest block mb-1">
              VAULT HEIRLOOMS CATALOGUED
            </span>
            <span className="font-cinzel text-2xl font-bold text-pearl-100">
              {products.length} Designs ({totalStockCount} units)
            </span>
            <span className="text-[10px] text-stone-400 block mt-2">
              100% BIS Government Hallmarked
            </span>
          </div>

          <div className="p-6 rounded-sm bg-obsidian-900/50 border border-gold-500/20">
            <span className="text-[10px] font-cinzel text-stone-400 uppercase tracking-widest block mb-1">
              BESPOKE APPOINTMENTS
            </span>
            <span className="font-cinzel text-2xl font-bold text-gold-400">
              {inquiries.length} Inquiries
            </span>
            <span className="text-[10px] text-cyan-300 block mt-2">
              Assigned to Master Gemologists
            </span>
          </div>
        </div>

        {/* Tab Controls */}
        <div className="flex border-b border-gold-500/20 mb-8 gap-6 text-xs font-cinzel">
          <button
            onClick={() => setActiveTab('overview')}
            className={`pb-3 uppercase tracking-wider transition-colors ${
              activeTab === 'overview'
                ? 'border-b-2 border-gold-400 text-gold-300 font-bold'
                : 'text-stone-400 hover:text-stone-200'
            }`}
          >
            Vault Heirlooms ({products.length})
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            className={`pb-3 uppercase tracking-wider transition-colors ${
              activeTab === 'orders'
                ? 'border-b-2 border-gold-400 text-gold-300 font-bold'
                : 'text-stone-400 hover:text-stone-200'
            }`}
          >
            Orders & Escrow ({orders.length})
          </button>
          <button
            onClick={() => setActiveTab('inquiries')}
            className={`pb-3 uppercase tracking-wider transition-colors ${
              activeTab === 'inquiries'
                ? 'border-b-2 border-gold-400 text-gold-300 font-bold'
                : 'text-stone-400 hover:text-stone-200'
            }`}
          >
            Bespoke Client Inquiries ({inquiries.length})
          </button>
        </div>

        {/* Tab 1: Products Management */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="overflow-x-auto rounded-sm border border-gold-500/20 bg-obsidian-900/40">
              <table className="w-full text-xs text-left">
                <thead>
                  <tr className="border-b border-gold-500/20 text-gold-300 font-cinzel bg-obsidian-950">
                    <th className="py-3 px-4">Heirloom Piece</th>
                    <th className="py-3 px-4">Collection</th>
                    <th className="py-3 px-4">Purity & Metal</th>
                    <th className="py-3 px-4">Gross Weight</th>
                    <th className="py-3 px-4">Value</th>
                    <th className="py-3 px-4">Vault Units</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gold-500/10 text-stone-300">
                  {products.map((p) => (
                    <tr key={p.id} className="hover:bg-gold-500/5">
                      <td className="py-3 px-4 flex items-center gap-3">
                        <img
                          src={p.images[0]}
                          alt=""
                          className="w-10 h-10 rounded object-cover border border-gold-500/20 bg-obsidian-950 flex-shrink-0"
                        />
                        <div>
                          <p className="font-editorial text-sm text-pearl-100 font-semibold">{p.title}</p>
                          <span className="text-[10px] text-stone-500 font-cinzel">{p.sku}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4 font-cinzel text-stone-300">{p.collection}</td>
                      <td className="py-3 px-4">
                        <span className="text-gold-300 font-cinzel font-semibold">{p.purity}</span> • {p.metalColor}
                      </td>
                      <td className="py-3 px-4">{p.grossWeight}</td>
                      <td className="py-3 px-4 font-cinzel text-gold-300 font-bold">
                        {formatPrice(p.price)}
                      </td>
                      <td className="py-3 px-4">
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-cinzel ${
                            p.stockCount > 0 ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'
                          }`}
                        >
                          {p.stockCount} in Vault
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <button
                          onClick={() => handleDeleteProduct(p.id)}
                          className="p-1.5 text-stone-500 hover:text-red-400 transition-colors"
                          title="Decommission piece"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 2: Orders Management */}
        {activeTab === 'orders' && (
          <div className="space-y-6">
            {orders.length === 0 ? (
              <p className="text-center py-12 text-stone-400 text-xs">No orders logged yet.</p>
            ) : (
              orders.map((ord) => (
                <div
                  key={ord.id}
                  className="p-6 rounded-sm bg-obsidian-900/50 border border-gold-500/20 space-y-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-gold-500/15 pb-4 gap-2">
                    <div>
                      <span className="text-[10px] font-cinzel text-gold-400 uppercase tracking-widest">
                        ORDER #{ord.orderNumber}
                      </span>
                      <h3 className="font-editorial text-2xl text-pearl-100">
                        {ord.shippingAddress.fullName}
                      </h3>
                      <p className="text-[11px] text-stone-400">
                        {ord.shippingAddress.city}, {ord.shippingAddress.state} • {ord.shippingAddress.phone}
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <div>
                        <span className="text-[10px] font-cinzel text-stone-500 block">TOTAL PAID</span>
                        <span className="font-cinzel text-lg font-bold text-gold-300">
                          {formatPrice(ord.total)}
                        </span>
                      </div>
                      <select
                        value={ord.orderStatus}
                        onChange={(e) => handleUpdateOrderStatus(ord.id, e.target.value as any)}
                        className="bg-obsidian-950 border border-gold-500/30 px-3 py-1.5 text-xs text-pearl-100 rounded-sm font-cinzel focus:outline-none"
                      >
                        <option>Crafting & Polishing</option>
                        <option>Hallmark Verification</option>
                        <option>Dispatched via Secure Armor Armored</option>
                        <option>Delivered</option>
                      </select>
                    </div>
                  </div>

                  {/* Items */}
                  <div className="space-y-2">
                    {ord.items.map((it, i) => (
                      <div key={i} className="flex items-center justify-between text-xs text-stone-300">
                        <span>
                          {it.quantity}x {it.product.title} ({it.selectedPurity})
                        </span>
                        <span className="font-cinzel text-gold-300">
                          {formatPrice(it.product.price * it.quantity)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* Tab 3: Bespoke Client Inquiries */}
        {activeTab === 'inquiries' && (
          <div className="space-y-6">
            {inquiries.map((inq) => (
              <div
                key={inq.id}
                className="p-6 rounded-sm bg-obsidian-900/50 border border-gold-500/20 space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between border-b border-gold-500/15 pb-4 gap-4">
                  <div>
                    <span className="text-[10px] font-cinzel text-gold-400 uppercase tracking-widest">
                      COMMISSION BRIEF
                    </span>
                    <h3 className="font-editorial text-2xl text-pearl-100">{inq.name}</h3>
                    <p className="text-xs text-stone-400">
                      {inq.phone} • {inq.email} • {inq.city}
                    </p>
                  </div>

                  <select
                    value={inq.status}
                    onChange={(e) => handleUpdateInquiryStatus(inq.id, e.target.value)}
                    className="bg-obsidian-950 border border-gold-500/30 px-3 py-1.5 text-xs text-pearl-100 rounded-sm font-cinzel focus:outline-none"
                  >
                    <option>New</option>
                    <option>Assigned to Master Gemologist</option>
                    <option>Consultation Scheduled</option>
                    <option>Completed</option>
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-stone-300">
                  <div>
                    <span className="text-[10px] text-stone-500 block font-cinzel">TYPE</span>
                    <span className="font-semibold text-pearl-100">{inq.jewelleryType}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-stone-500 block font-cinzel">BUDGET</span>
                    <span className="font-semibold text-gold-300">{inq.estimatedBudget}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-stone-500 block font-cinzel">SALON PREFERENCE</span>
                    <span className="font-semibold text-pearl-100">{inq.preferredConsultation}</span>
                  </div>
                </div>

                {inq.notes && (
                  <p className="text-xs text-stone-400 bg-obsidian-950 p-3 rounded border border-gold-500/10 italic">
                    "{inq.notes}"
                  </p>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Modal: Commission New Piece */}
        {isAddProductOpen && (
          <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
            <div
              onClick={() => setIsAddProductOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm"
            />
            <div className="relative w-full max-w-2xl bg-obsidian-900 border border-gold-500/30 rounded-sm p-6 sm:p-8 z-10 space-y-5">
              <h3 className="font-editorial text-3xl text-pearl-100 border-b border-gold-500/20 pb-3">
                Commission New Vault Piece
              </h3>

              <form onSubmit={handleAddProduct} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[11px] font-cinzel text-stone-300 block mb-1">
                      Heirloom Title *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. The Jodha Royal Choker"
                      value={newProductForm.title}
                      onChange={(e) => setNewProductForm({ ...newProductForm, title: e.target.value })}
                      className="w-full bg-obsidian-950 border border-gold-500/25 px-3 py-2 text-xs text-pearl-100 rounded-sm"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-cinzel text-stone-300 block mb-1">
                      Price in INR (₹) *
                    </label>
                    <input
                      type="number"
                      required
                      value={newProductForm.price}
                      onChange={(e) => setNewProductForm({ ...newProductForm, price: Number(e.target.value) })}
                      className="w-full bg-obsidian-950 border border-gold-500/25 px-3 py-2 text-xs text-pearl-100 rounded-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="text-[11px] font-cinzel text-stone-300 block mb-1">Category</label>
                    <select
                      value={newProductForm.category}
                      onChange={(e) => setNewProductForm({ ...newProductForm, category: e.target.value as any })}
                      className="w-full bg-obsidian-950 border border-gold-500/25 px-3 py-2 text-xs text-pearl-100 rounded-sm"
                    >
                      <option>Necklaces</option>
                      <option>Earrings</option>
                      <option>Rings</option>
                      <option>Bangles</option>
                      <option>Bracelets</option>
                      <option>Mangalsutras</option>
                      <option>Pendants</option>
                      <option>Bridal Sets</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[11px] font-cinzel text-stone-300 block mb-1">Collection</label>
                    <select
                      value={newProductForm.collection}
                      onChange={(e) => setNewProductForm({ ...newProductForm, collection: e.target.value as any })}
                      className="w-full bg-obsidian-950 border border-gold-500/25 px-3 py-2 text-xs text-pearl-100 rounded-sm"
                    >
                      <option>Gold Jewellery</option>
                      <option>Diamond Jewellery</option>
                      <option>Bridal Jewellery</option>
                      <option>Temple Jewellery</option>
                      <option>Polki Jewellery</option>
                      <option>Kundan Jewellery</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[11px] font-cinzel text-stone-300 block mb-1">Gold Purity</label>
                    <select
                      value={newProductForm.purity}
                      onChange={(e) => setNewProductForm({ ...newProductForm, purity: e.target.value as any })}
                      className="w-full bg-obsidian-950 border border-gold-500/25 px-3 py-2 text-xs text-pearl-100 rounded-sm"
                    >
                      <option>22K</option>
                      <option>24K</option>
                      <option>18K</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-cinzel text-stone-300 block mb-1">
                    Image URL (High-Res WebP / JPG)
                  </label>
                  <input
                    type="url"
                    required
                    value={newProductForm.imageUrl}
                    onChange={(e) => setNewProductForm({ ...newProductForm, imageUrl: e.target.value })}
                    className="w-full bg-obsidian-950 border border-gold-500/25 px-3 py-2 text-xs text-pearl-100 rounded-sm"
                  />
                </div>

                <div className="flex justify-end gap-3 pt-3">
                  <button
                    type="button"
                    onClick={() => setIsAddProductOpen(false)}
                    className="px-4 py-2 border border-gold-500/20 text-xs font-cinzel text-stone-400"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2 bg-gold-metallic text-obsidian-950 font-cinzel font-bold text-xs tracking-wider uppercase rounded-sm"
                  >
                    Commission Heirloom
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
