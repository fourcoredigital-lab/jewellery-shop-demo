export type GoldPurity = '18K' | '22K' | '24K';
export type MetalColor = 'Yellow Gold' | 'Rose Gold' | 'White Gold' | 'Antique Gold';

export type JewelleryCategory = 
  | 'Necklaces'
  | 'Earrings'
  | 'Rings'
  | 'Bangles'
  | 'Bracelets'
  | 'Mangalsutras'
  | 'Pendants'
  | 'Bridal Sets';

export type CollectionType = 
  | 'Gold Jewellery'
  | 'Diamond Jewellery'
  | 'Bridal Jewellery'
  | 'Temple Jewellery'
  | 'Polki Jewellery'
  | 'Kundan Jewellery';

export interface DiamondSpecification {
  carat: string;
  clarity: 'VVS1' | 'VVS2' | 'VS1' | 'VS2' | 'SI1' | 'IF';
  color: 'D-E' | 'E-F' | 'G-H' | 'Natural Fancy Yellow';
  cut: 'Round Brilliant' | 'Pear' | 'Marquise' | 'Emerald Cut' | 'Princess';
  certification: 'IGI Certified' | 'GIA Certified' | 'SVARNA In-House Certified';
  diamondCount: number;
}

export interface Product {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  price: number;
  originalPrice?: number;
  category: JewelleryCategory;
  collection: CollectionType;
  purity: GoldPurity;
  metalColor: MetalColor;
  grossWeight: string; // e.g. "48.65 grams"
  netWeight: string;   // e.g. "42.20 grams"
  diamondSpecs?: DiamondSpecification;
  gemstones?: string;  // e.g. "Natural Zambian Emeralds & Basra Pearls"
  description: string;
  story: string;
  images: string[];
  angles?: {
    model?: string;
    macro?: string;
    craft?: string;
  };
  tags: string[];
  inStock: boolean;
  stockCount: number;
  isBestSeller?: boolean;
  isNew?: boolean;
  isHeirloom?: boolean;
  rating: number;
  reviewCount: number;
  sku: string;
  hallmarkCert: string; // e.g. "BIS 916 Hallmarked (HM-916-GJ-4421)"
  dimensions?: string;  // e.g. "Choker length 16 inches + adjustable gold dori"
  occasion?: 'Bridal' | 'Festive' | 'Cocktail' | 'Daily Luxury' | 'Royal Heritage';
  availableSizes?: string[]; // for rings / bangles
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedPurity: GoldPurity;
  selectedMetalColor: MetalColor;
  selectedRingSize?: string;
  engravedText?: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  createdAt: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  gst: number; // 3% for gold and diamonds in India
  shipping: number;
  total: number;
  shippingAddress: {
    fullName: string;
    phone: string;
    email: string;
    addressLine1: string;
    addressLine2?: string;
    city: string;
    state: string;
    pincode: string;
    country: string;
  };
  paymentMethod: 'razorpay' | 'card' | 'netbanking' | 'upi' | 'vip_concierge';
  paymentStatus: 'Paid' | 'Processing' | 'Pending Verification';
  orderStatus: 'Crafting & Polishing' | 'Hallmark Verification' | 'Dispatched via Secure Armor Armored' | 'Delivered';
  trackingNumber: string;
  estimatedDelivery: string;
  giftBoxIncluded: boolean;
}

export type CurrencyCode = 'INR' | 'USD' | 'AED' | 'GBP';

export interface CurrencyConfig {
  code: CurrencyCode;
  symbol: string;
  rate: number; // relative to INR (1 INR = rate)
  label: string;
}

export interface FilterState {
  category: JewelleryCategory | 'All';
  collection: CollectionType | 'All';
  purity: GoldPurity | 'All';
  metalColor: MetalColor | 'All';
  minPrice: number;
  maxPrice: number;
  occasion: string | 'All';
  sortBy: 'featured' | 'price-asc' | 'price-desc' | 'newest' | 'rating';
  inStockOnly: boolean;
  searchQuery: string;
}

export interface BespokeInquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  city: string;
  preferredConsultation: 'In-Boutique (Private Salon)' | 'Virtual Video Concierge' | 'At Residence';
  jewelleryType: string;
  goldPurity: string;
  estimatedBudget: string;
  timeline: string;
  notes: string;
  date: string;
  status: 'New' | 'Assigned to Master Gemologist' | 'Consultation Scheduled' | 'Completed';
}
