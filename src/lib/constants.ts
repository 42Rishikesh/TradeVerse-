/* ============================================
   TradeVerse — Constants
   ============================================ */

export const SITE_NAME = "TradeVerse";
export const SITE_DESCRIPTION = "World's Leading B2B Import-Export Marketplace — Connect with verified suppliers, source quality products, and grow your global trade business.";
export const SITE_URL = "https://tradeverse.com";

// ---- Navigation ----
export const NAV_LINKS = [
  { label: "Products", href: "/products" },
  { label: "Suppliers", href: "/suppliers" },
  { label: "Categories", href: "/categories" },
  { label: "RFQ Marketplace", href: "/rfq-marketplace" },
  {
    label: "Trade Services",
    href: "/trade-services",
    children: [
      { label: "Inspection", href: "/trade-services#inspection", icon: "ClipboardCheck" },
      { label: "Certification", href: "/trade-services#certification", icon: "Award" },
      { label: "Logistics", href: "/logistics", icon: "Truck" },
      { label: "Warehousing", href: "/trade-services#warehousing", icon: "Warehouse" },
      { label: "Custom Clearance", href: "/trade-services#customs", icon: "FileCheck" },
      { label: "Insurance", href: "/trade-services#insurance", icon: "Shield" },
    ],
  },
  // Temporarily hidden while user works on Trade Intelligence later
  // { label: "Trade Intelligence", href: "/trade-intelligence" },
  { label: "Blog", href: "/blog" },
] as const;

export const FOOTER_LINKS = {
  platform: [
    { label: "Products", href: "/products" },
    { label: "Suppliers", href: "/suppliers" },
    { label: "Categories", href: "/categories" },
    { label: "RFQ Marketplace", href: "/rfq-marketplace" },
    // Temporarily hidden while user works on Trade Intelligence later
    // { label: "Trade Intelligence", href: "/trade-intelligence" },
  ],
  services: [
    { label: "Trade Services", href: "/trade-services" },
    { label: "Logistics", href: "/logistics" },
    { label: "Inspection", href: "/trade-services#inspection" },
    { label: "Certification", href: "/trade-services#certification" },
    { label: "Insurance", href: "/trade-services#insurance" },
  ],
  company: [
    { label: "About Us", href: "/about" },
    { label: "Blog", href: "/blog" },
    { label: "Pricing", href: "/pricing" },
    { label: "Contact Us", href: "/contact" },
    { label: "Help Center", href: "/help-center" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "FAQ", href: "/faq" },
    { label: "Cookie Policy", href: "/privacy#cookies" },
  ],
};

// ---- Categories ----
export const CATEGORIES = [
  { id: "1", name: "Electronics & Electrical", slug: "electronics", icon: "Cpu", imageUrl: "/images/categories/electronics.jpg", productCount: 125400 },
  { id: "2", name: "Machinery & Equipment", slug: "machinery", icon: "Cog", imageUrl: "/images/categories/machinery.jpg", productCount: 98200 },
  { id: "3", name: "Textiles & Apparel", slug: "textiles", icon: "Shirt", imageUrl: "/images/categories/textiles.jpg", productCount: 156800 },
  { id: "4", name: "Chemicals & Materials", slug: "chemicals", icon: "FlaskConical", imageUrl: "/images/categories/chemicals.jpg", productCount: 67300 },
  { id: "5", name: "Agriculture & Food", slug: "agriculture", icon: "Wheat", imageUrl: "/images/categories/agriculture.jpg", productCount: 89600 },
  { id: "6", name: "Automotive & Parts", slug: "automotive", icon: "Car", imageUrl: "/images/categories/automotive.jpg", productCount: 78400 },
  { id: "7", name: "Construction & Real Estate", slug: "construction", icon: "Building2", imageUrl: "/images/categories/construction.jpg", productCount: 54200 },
  { id: "8", name: "Healthcare & Medical", slug: "healthcare", icon: "HeartPulse", imageUrl: "/images/categories/healthcare.jpg", productCount: 43800 },
  { id: "9", name: "Packaging & Printing", slug: "packaging", icon: "Package", imageUrl: "/images/categories/packaging.jpg", productCount: 38900 },
  { id: "10", name: "Energy & Environment", slug: "energy", icon: "Zap", imageUrl: "/images/categories/energy.jpg", productCount: 29500 },
  { id: "11", name: "Home & Garden", slug: "home-garden", icon: "Home", imageUrl: "/images/categories/home.jpg", productCount: 112300 },
  { id: "12", name: "Sports & Entertainment", slug: "sports", icon: "Dumbbell", imageUrl: "/images/categories/sports.jpg", productCount: 64700 },
] as const;

// ---- Countries ----
export const COUNTRIES = [
  { code: "CN", name: "China", flag: "🇨🇳", supplierCount: 45200, productCount: 892000 },
  { code: "IN", name: "India", flag: "🇮🇳", supplierCount: 28400, productCount: 543000 },
  { code: "US", name: "United States", flag: "🇺🇸", supplierCount: 15800, productCount: 234000 },
  { code: "DE", name: "Germany", flag: "🇩🇪", supplierCount: 8900, productCount: 167000 },
  { code: "TR", name: "Turkey", flag: "🇹🇷", supplierCount: 7200, productCount: 134000 },
  { code: "AE", name: "United Arab Emirates", flag: "🇦🇪", supplierCount: 5600, productCount: 98000 },
  { code: "VN", name: "Vietnam", flag: "🇻🇳", supplierCount: 4800, productCount: 87000 },
  { code: "JP", name: "Japan", flag: "🇯🇵", supplierCount: 4200, productCount: 76000 },
  { code: "KR", name: "South Korea", flag: "🇰🇷", supplierCount: 3800, productCount: 65000 },
  { code: "GB", name: "United Kingdom", flag: "🇬🇧", supplierCount: 3200, productCount: 54000 },
  { code: "IT", name: "Italy", flag: "🇮🇹", supplierCount: 2800, productCount: 48000 },
  { code: "BR", name: "Brazil", flag: "🇧🇷", supplierCount: 2400, productCount: 42000 },
] as const;

// ---- Currencies ----
export const CURRENCIES = [
  { code: "USD", symbol: "$", name: "US Dollar" },
  { code: "EUR", symbol: "€", name: "Euro" },
  { code: "GBP", symbol: "£", name: "British Pound" },
  { code: "INR", symbol: "₹", name: "Indian Rupee" },
  { code: "AED", symbol: "د.إ", name: "UAE Dirham" },
] as const;

// ---- Languages ----
export const LANGUAGES = [
  { code: "en", name: "English", flag: "🇺🇸" },
  { code: "zh", name: "中文", flag: "🇨🇳" },
  { code: "es", name: "Español", flag: "🇪🇸" },
  { code: "fr", name: "Français", flag: "🇫🇷" },
  { code: "ar", name: "العربية", flag: "🇸🇦" },
  { code: "hi", name: "हिन्दी", flag: "🇮🇳" },
] as const;

// ---- Platform Stats ----
export const PLATFORM_STATS = [
  { label: "Products Listed", value: 2500000, suffix: "+" },
  { label: "Verified Suppliers", value: 150000, suffix: "+" },
  { label: "Countries Served", value: 190, suffix: "" },
  { label: "Trade Transactions", value: 850000, suffix: "+" },
] as const;

// ---- Membership Plans ----
export const MEMBERSHIP_PLANS = [
  {
    id: "free",
    name: "Free",
    slug: "free",
    description: "Get started with basic features",
    monthlyPrice: 0,
    yearlyPrice: 0,
    currency: "USD",
    productLimit: 5,
    inquiryLimit: 10,
    isPopular: false,
    features: [
      { name: "List up to 5 products", included: true },
      { name: "Basic company profile", included: true },
      { name: "Receive inquiries", included: true, limit: "10/month" },
      { name: "Basic analytics", included: true },
      { name: "Priority listing", included: false },
      { name: "Verified badge", included: false },
      { name: "Dedicated account manager", included: false },
      { name: "API access", included: false },
    ],
  },
  {
    id: "silver",
    name: "Silver",
    slug: "silver",
    description: "For growing businesses",
    monthlyPrice: 99,
    yearlyPrice: 990,
    currency: "USD",
    productLimit: 50,
    inquiryLimit: 100,
    isPopular: false,
    features: [
      { name: "List up to 50 products", included: true },
      { name: "Enhanced company profile", included: true },
      { name: "Unlimited inquiries", included: true },
      { name: "Advanced analytics", included: true },
      { name: "Priority listing", included: true },
      { name: "Verified badge", included: false },
      { name: "Dedicated account manager", included: false },
      { name: "API access", included: false },
    ],
  },
  {
    id: "gold",
    name: "Gold",
    slug: "gold",
    description: "Best for established exporters",
    monthlyPrice: 249,
    yearlyPrice: 2490,
    currency: "USD",
    productLimit: 500,
    inquiryLimit: -1,
    isPopular: true,
    features: [
      { name: "List up to 500 products", included: true },
      { name: "Premium company profile", included: true },
      { name: "Unlimited inquiries", included: true },
      { name: "Full analytics suite", included: true },
      { name: "Priority listing", included: true },
      { name: "Verified badge", included: true },
      { name: "Dedicated account manager", included: true },
      { name: "API access", included: false },
    ],
  },
  {
    id: "premium",
    name: "Premium",
    slug: "premium",
    description: "Enterprise-grade for maximum reach",
    monthlyPrice: 499,
    yearlyPrice: 4990,
    currency: "USD",
    productLimit: -1,
    inquiryLimit: -1,
    isPopular: false,
    features: [
      { name: "Unlimited products", included: true },
      { name: "Premium company profile + banner", included: true },
      { name: "Unlimited inquiries", included: true },
      { name: "Full analytics + AI insights", included: true },
      { name: "Top priority listing", included: true },
      { name: "Gold supplier badge", included: true },
      { name: "Dedicated account manager", included: true },
      { name: "Full API access", included: true },
    ],
  },
] as const;

// ---- Trade Services ----
export const TRADE_SERVICES = [
  {
    id: "inspection",
    title: "Inspection Services",
    slug: "inspection",
    description: "Professional quality inspection and factory audits to ensure product quality before shipment.",
    icon: "ClipboardCheck",
    features: ["Pre-shipment inspection", "Factory audit", "Product testing", "Quality certification"],
    image: "/images/services/inspection.jpg",
  },
  {
    id: "certification",
    title: "Certification",
    slug: "certification",
    description: "Get your products certified for international standards including CE, FDA, ISO, and more.",
    icon: "Award",
    features: ["CE marking", "FDA compliance", "ISO certification", "Product testing labs"],
    image: "/images/services/certification.jpg",
  },
  {
    id: "logistics",
    title: "Logistics & Shipping",
    slug: "logistics",
    description: "End-to-end logistics solutions including freight forwarding, warehousing, and last-mile delivery.",
    icon: "Truck",
    features: ["Sea freight", "Air freight", "Door-to-door delivery", "Real-time tracking"],
    image: "/images/services/logistics.jpg",
  },
  {
    id: "warehousing",
    title: "Warehousing",
    slug: "warehousing",
    description: "Secure warehousing facilities across major trade hubs for efficient inventory management.",
    icon: "Warehouse",
    features: ["Bonded warehouses", "FTZ facilities", "Inventory management", "Cross-docking"],
    image: "/images/services/warehousing.jpg",
  },
  {
    id: "customs",
    title: "Custom Clearance",
    slug: "customs",
    description: "Expert customs brokerage services for smooth import/export clearance worldwide.",
    icon: "FileCheck",
    features: ["HS code classification", "Duty optimization", "Documentation", "Regulatory compliance"],
    image: "/images/services/customs.jpg",
  },
  {
    id: "insurance",
    title: "Trade Insurance",
    slug: "insurance",
    description: "Comprehensive insurance coverage for your international trade shipments and transactions.",
    icon: "Shield",
    features: ["Cargo insurance", "Credit insurance", "Product liability", "Transit coverage"],
    image: "/images/services/insurance.jpg",
  },
] as const;

// ---- Blog Categories ----
export const BLOG_CATEGORIES = [
  "Export Guides",
  "Import Guides",
  "Shipping",
  "Customs",
  "Trade Finance",
  "Market Trends",
] as const;
