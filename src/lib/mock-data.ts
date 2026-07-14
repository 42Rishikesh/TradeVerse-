/* ============================================
   TradeVerse — Mock / Seed Data
   ============================================ */

import type {
  Product, Company, RFQ, BlogPost, Review, Testimonial, SuccessStory,
  Conversation, Message, Order, Notification, CompanyBrief
} from "./types";

// ---- Supplier Briefs (reusable) ----
const suppliers: CompanyBrief[] = [
  { id: "s1", name: "Shenzhen TechPro Electronics Co.", slug: "shenzhen-techpro", logoUrl: "/images/suppliers/techpro.png", country: "China", countryFlag: "🇨🇳", isVerified: true, isPremium: true, verificationLevel: "gold", responseRate: 98, rating: 4.9 },
  { id: "s2", name: "Mumbai Global Textiles Ltd.", slug: "mumbai-global-textiles", logoUrl: "/images/suppliers/mgt.png", country: "India", countryFlag: "🇮🇳", isVerified: true, isPremium: false, verificationLevel: "verified", responseRate: 95, rating: 4.7 },
  { id: "s3", name: "Deutsche Maschinenbau GmbH", slug: "deutsche-maschinenbau", logoUrl: "/images/suppliers/dmb.png", country: "Germany", countryFlag: "🇩🇪", isVerified: true, isPremium: true, verificationLevel: "premium", responseRate: 97, rating: 4.8 },
  { id: "s4", name: "Istanbul Marble & Stone Inc.", slug: "istanbul-marble", logoUrl: "/images/suppliers/ims.png", country: "Turkey", countryFlag: "🇹🇷", isVerified: true, isPremium: false, verificationLevel: "verified", responseRate: 92, rating: 4.6 },
  { id: "s5", name: "American Industrial Supply Corp.", slug: "american-industrial", logoUrl: "/images/suppliers/ais.png", country: "United States", countryFlag: "🇺🇸", isVerified: true, isPremium: true, verificationLevel: "gold", responseRate: 99, rating: 4.9 },
  { id: "s6", name: "Dubai Trading Group LLC", slug: "dubai-trading", logoUrl: "/images/suppliers/dtg.png", country: "United Arab Emirates", countryFlag: "🇦🇪", isVerified: true, isPremium: true, verificationLevel: "premium", responseRate: 96, rating: 4.8 },
  { id: "s7", name: "Vietnam Agricultural Co.", slug: "vietnam-agri", logoUrl: "/images/suppliers/vac.png", country: "Vietnam", countryFlag: "🇻🇳", isVerified: true, isPremium: false, verificationLevel: "verified", responseRate: 91, rating: 4.5 },
  { id: "s8", name: "Tokyo Electronics Corp.", slug: "tokyo-electronics", logoUrl: "/images/suppliers/tec.png", country: "Japan", countryFlag: "🇯🇵", isVerified: true, isPremium: true, verificationLevel: "gold", responseRate: 99, rating: 4.9 },
];

// ---- Featured Products ----
export const MOCK_PRODUCTS: Product[] = [
  {
    id: "p1", companyId: "s1", company: suppliers[0], categoryId: "1", category: { id: "1", name: "Electronics & Electrical", slug: "electronics" },
    title: "Industrial IoT Gateway Module — WiFi 6 & 5G Support", slug: "industrial-iot-gateway-module",
    description: "High-performance IoT gateway with dual WiFi 6 and 5G connectivity, designed for industrial automation and smart manufacturing applications.",
    specifications: { "Connectivity": "WiFi 6 + 5G", "Processor": "ARM Cortex-A53", "Memory": "4GB DDR4", "Storage": "32GB eMMC", "Operating Temp": "-40°C to 85°C", "Certifications": "CE, FCC, RoHS" },
    priceMin: 45, priceMax: 89, currency: "USD", moq: 100, moqUnit: "pieces", leadTime: "15-20 days",
    countryOfOrigin: "China", countryFlag: "🇨🇳",
    images: ["/images/products/iot-gateway-1.jpg", "/images/products/iot-gateway-2.jpg", "/images/products/iot-gateway-3.jpg"],
    isActive: true, viewCount: 15420, inquiryCount: 342, rating: 4.8, reviewCount: 89,
    isFeatured: true, isTrending: true, tags: ["IoT", "5G", "WiFi 6", "Industrial"], createdAt: "2025-12-15", updatedAt: "2026-01-10"
  },
  {
    id: "p2", companyId: "s2", company: suppliers[1], categoryId: "3", category: { id: "3", name: "Textiles & Apparel", slug: "textiles" },
    title: "Premium Organic Cotton Fabric — GOTS Certified", slug: "premium-organic-cotton-fabric",
    description: "100% certified organic cotton fabric, GOTS certified, available in 40+ colors. Perfect for sustainable fashion brands.",
    specifications: { "Material": "100% Organic Cotton", "Weight": "180 GSM", "Width": "58 inches", "Certification": "GOTS, OEKO-TEX" },
    priceMin: 3.5, priceMax: 8.2, currency: "USD", moq: 500, moqUnit: "meters", leadTime: "10-15 days",
    countryOfOrigin: "India", countryFlag: "🇮🇳",
    images: ["/images/products/cotton-fabric-1.jpg", "/images/products/cotton-fabric-2.jpg"],
    isActive: true, viewCount: 12800, inquiryCount: 256, rating: 4.7, reviewCount: 67,
    isFeatured: true, isTrending: false, tags: ["Organic", "Cotton", "GOTS", "Sustainable"], createdAt: "2025-11-20", updatedAt: "2026-01-05"
  },
  {
    id: "p3", companyId: "s3", company: suppliers[2], categoryId: "2", category: { id: "2", name: "Machinery & Equipment", slug: "machinery" },
    title: "CNC Precision Milling Machine — 5-Axis", slug: "cnc-precision-milling-machine",
    description: "High-precision 5-axis CNC milling machine for aerospace, automotive, and medical parts manufacturing.",
    specifications: { "Axes": "5-Axis", "Spindle Speed": "24,000 RPM", "Table Size": "800x500mm", "Accuracy": "±0.003mm", "Control": "Siemens 840D" },
    priceMin: 85000, priceMax: 145000, currency: "USD", moq: 1, moqUnit: "unit", leadTime: "45-60 days",
    countryOfOrigin: "Germany", countryFlag: "🇩🇪",
    images: ["/images/products/cnc-machine-1.jpg", "/images/products/cnc-machine-2.jpg"],
    isActive: true, viewCount: 8900, inquiryCount: 45, rating: 4.9, reviewCount: 23,
    isFeatured: true, isTrending: true, tags: ["CNC", "5-Axis", "Precision", "Manufacturing"], createdAt: "2025-10-05", updatedAt: "2025-12-20"
  },
  {
    id: "p4", companyId: "s4", company: suppliers[3], categoryId: "7", category: { id: "7", name: "Construction & Real Estate", slug: "construction" },
    title: "Natural Marble Slabs — Premium Calacatta Gold", slug: "natural-marble-slabs-calacatta",
    description: "Premium Calacatta Gold marble slabs, polished finish, for luxury interior and exterior applications.",
    specifications: { "Material": "Natural Marble", "Finish": "Polished", "Thickness": "20mm / 30mm", "Size": "2400x1200mm", "Water Absorption": "<0.2%" },
    priceMin: 65, priceMax: 120, currency: "USD", moq: 50, moqUnit: "sqm", leadTime: "20-30 days",
    countryOfOrigin: "Turkey", countryFlag: "🇹🇷",
    images: ["/images/products/marble-1.jpg", "/images/products/marble-2.jpg"],
    isActive: true, viewCount: 6700, inquiryCount: 189, rating: 4.6, reviewCount: 45,
    isFeatured: true, isTrending: false, tags: ["Marble", "Calacatta", "Natural Stone", "Luxury"], createdAt: "2025-09-18", updatedAt: "2025-11-30"
  },
  {
    id: "p5", companyId: "s5", company: suppliers[4], categoryId: "6", category: { id: "6", name: "Automotive & Parts", slug: "automotive" },
    title: "EV Battery Module — 72V 100Ah LFP", slug: "ev-battery-module-72v",
    description: "High-capacity LiFePO4 battery module for electric vehicles, with integrated BMS and CAN communication.",
    specifications: { "Chemistry": "LiFePO4 (LFP)", "Voltage": "72V", "Capacity": "100Ah", "Cycle Life": ">3000 cycles", "BMS": "Integrated" },
    priceMin: 1200, priceMax: 2800, currency: "USD", moq: 10, moqUnit: "modules", leadTime: "25-35 days",
    countryOfOrigin: "United States", countryFlag: "🇺🇸",
    images: ["/images/products/ev-battery-1.jpg", "/images/products/ev-battery-2.jpg"],
    isActive: true, viewCount: 18200, inquiryCount: 567, rating: 4.9, reviewCount: 134,
    isFeatured: true, isTrending: true, tags: ["EV", "Battery", "LFP", "Electric Vehicle"], createdAt: "2025-08-22", updatedAt: "2026-01-15"
  },
  {
    id: "p6", companyId: "s6", company: suppliers[5], categoryId: "5", category: { id: "5", name: "Agriculture & Food", slug: "agriculture" },
    title: "Premium Medjool Dates — Grade A Export Quality", slug: "premium-medjool-dates",
    description: "Premium grade Medjool dates, hand-selected, ideal for retail and wholesale distribution worldwide.",
    specifications: { "Grade": "A (Premium)", "Moisture": "20-22%", "Packaging": "5kg cartons", "Shelf Life": "12 months", "Certification": "HACCP, ISO 22000" },
    priceMin: 8, priceMax: 15, currency: "USD", moq: 1000, moqUnit: "kg", leadTime: "7-14 days",
    countryOfOrigin: "United Arab Emirates", countryFlag: "🇦🇪",
    images: ["/images/products/dates-1.jpg", "/images/products/dates-2.jpg"],
    isActive: true, viewCount: 9400, inquiryCount: 234, rating: 4.8, reviewCount: 78,
    isFeatured: true, isTrending: false, tags: ["Dates", "Medjool", "Organic", "Food"], createdAt: "2025-07-10", updatedAt: "2025-12-01"
  },
  {
    id: "p7", companyId: "s7", company: suppliers[6], categoryId: "5", category: { id: "5", name: "Agriculture & Food", slug: "agriculture" },
    title: "Robusta Green Coffee Beans — Grade 1", slug: "robusta-green-coffee-beans",
    description: "Premium Grade 1 Robusta green coffee beans, screen 18, ideal for roasters and instant coffee manufacturers.",
    specifications: { "Grade": "1", "Screen": "18", "Moisture": "12.5%", "Defect": "<5%", "Origin": "Central Highlands" },
    priceMin: 1.8, priceMax: 3.2, currency: "USD", moq: 5000, moqUnit: "kg", leadTime: "14-21 days",
    countryOfOrigin: "Vietnam", countryFlag: "🇻🇳",
    images: ["/images/products/coffee-1.jpg", "/images/products/coffee-2.jpg"],
    isActive: true, viewCount: 7600, inquiryCount: 198, rating: 4.5, reviewCount: 56,
    isFeatured: false, isTrending: true, tags: ["Coffee", "Robusta", "Green Beans"], createdAt: "2025-06-15", updatedAt: "2025-11-20"
  },
  {
    id: "p8", companyId: "s8", company: suppliers[7], categoryId: "1", category: { id: "1", name: "Electronics & Electrical", slug: "electronics" },
    title: "OLED Display Module — 4K 15.6\" Flexible", slug: "oled-display-module-4k",
    description: "Ultra-thin flexible 4K OLED display module, 15.6 inch, for consumer electronics and industrial HMI applications.",
    specifications: { "Size": "15.6 inch", "Resolution": "3840x2160 (4K)", "Type": "AMOLED Flexible", "Thickness": "0.8mm", "Color Gamut": "100% DCI-P3" },
    priceMin: 180, priceMax: 420, currency: "USD", moq: 50, moqUnit: "pieces", leadTime: "20-30 days",
    countryOfOrigin: "Japan", countryFlag: "🇯🇵",
    images: ["/images/products/oled-display-1.jpg", "/images/products/oled-display-2.jpg"],
    isActive: true, viewCount: 21300, inquiryCount: 456, rating: 4.9, reviewCount: 112,
    isFeatured: true, isTrending: true, tags: ["OLED", "4K", "Display", "Flexible"], createdAt: "2025-05-08", updatedAt: "2026-01-12"
  },
];

// ---- Full Supplier Profiles ----
export const MOCK_COMPANIES: Company[] = [
  {
    id: "s1", userId: "u1", name: "Shenzhen TechPro Electronics Co.", slug: "shenzhen-techpro",
    logoUrl: "/images/suppliers/techpro.png", bannerUrl: "/images/suppliers/techpro-banner.jpg",
    description: "Leading manufacturer of IoT devices, smart modules, and electronic components. With over 15 years of experience, we serve clients in 80+ countries.",
    country: "China", countryFlag: "🇨🇳", city: "Shenzhen", yearEstablished: 2009, employeeCount: "500-1000",
    annualRevenue: "$50M - $100M", mainMarkets: ["North America", "Europe", "Southeast Asia", "Middle East"],
    certifications: ["ISO 9001:2015", "ISO 14001", "CE", "FCC", "RoHS"],
    website: "https://techpro-electronics.com", responseRate: 98, responseTime: "Within 2 hours",
    isVerified: true, isPremium: true, verificationLevel: "gold",
    rating: 4.9, reviewCount: 342, productCount: 256,
    mainProducts: ["IoT Modules", "Smart Sensors", "PCB Assembly", "LED Drivers"],
    factoryPhotos: ["/images/factory/techpro-1.jpg", "/images/factory/techpro-2.jpg"],
    videos: ["/videos/techpro-factory.mp4"], createdAt: "2020-03-15"
  },
  {
    id: "s2", userId: "u2", name: "Mumbai Global Textiles Ltd.", slug: "mumbai-global-textiles",
    logoUrl: "/images/suppliers/mgt.png", bannerUrl: "/images/suppliers/mgt-banner.jpg",
    description: "Premier Indian textile manufacturer specializing in organic cotton, sustainable fabrics, and custom textile solutions for global fashion brands.",
    country: "India", countryFlag: "🇮🇳", city: "Mumbai", yearEstablished: 2005, employeeCount: "1000-5000",
    annualRevenue: "$25M - $50M", mainMarkets: ["Europe", "North America", "Australia", "Japan"],
    certifications: ["GOTS", "OEKO-TEX", "ISO 9001", "Fair Trade"],
    website: "https://mumbaitextiles.com", responseRate: 95, responseTime: "Within 4 hours",
    isVerified: true, isPremium: false, verificationLevel: "verified",
    rating: 4.7, reviewCount: 198, productCount: 180,
    mainProducts: ["Organic Cotton Fabric", "Denim", "Linen", "Knitted Fabrics"],
    factoryPhotos: ["/images/factory/mgt-1.jpg", "/images/factory/mgt-2.jpg"],
    videos: [], createdAt: "2019-06-20"
  },
  {
    id: "s3", userId: "u3", name: "Deutsche Maschinenbau GmbH", slug: "deutsche-maschinenbau",
    logoUrl: "/images/suppliers/dmb.png", bannerUrl: "/images/suppliers/dmb-banner.jpg",
    description: "German precision engineering company manufacturing CNC machines, industrial robots, and automation solutions for global manufacturers.",
    country: "Germany", countryFlag: "🇩🇪", city: "Stuttgart", yearEstablished: 1998, employeeCount: "200-500",
    annualRevenue: "$100M+", mainMarkets: ["Worldwide"],
    certifications: ["ISO 9001:2015", "ISO 14001", "CE", "TÜV"],
    website: "https://deutsche-maschinenbau.de", responseRate: 97, responseTime: "Within 1 hour",
    isVerified: true, isPremium: true, verificationLevel: "premium",
    rating: 4.8, reviewCount: 89, productCount: 45,
    mainProducts: ["CNC Machines", "Industrial Robots", "Automation Systems"],
    factoryPhotos: ["/images/factory/dmb-1.jpg", "/images/factory/dmb-2.jpg"],
    videos: ["/videos/dmb-factory.mp4"], createdAt: "2018-01-10"
  },
  {
    id: "s5", userId: "u5", name: "American Industrial Supply Corp.", slug: "american-industrial",
    logoUrl: "/images/suppliers/ais.png", bannerUrl: "/images/suppliers/ais-banner.jpg",
    description: "Leading American supplier of EV components, industrial batteries, and clean energy solutions for the automotive and energy sectors.",
    country: "United States", countryFlag: "🇺🇸", city: "Detroit", yearEstablished: 2012, employeeCount: "200-500",
    annualRevenue: "$50M - $100M", mainMarkets: ["North America", "Europe", "Asia Pacific"],
    certifications: ["ISO 9001", "UL", "SAE", "IEC 62619"],
    website: "https://americanindustrial.com", responseRate: 99, responseTime: "Within 1 hour",
    isVerified: true, isPremium: true, verificationLevel: "gold",
    rating: 4.9, reviewCount: 267, productCount: 89,
    mainProducts: ["EV Batteries", "Charging Stations", "Power Electronics", "BMS Systems"],
    factoryPhotos: ["/images/factory/ais-1.jpg", "/images/factory/ais-2.jpg"],
    videos: ["/videos/ais-factory.mp4"], createdAt: "2019-09-05"
  },
  {
    id: "s6", userId: "u6", name: "Dubai Trading Group LLC", slug: "dubai-trading",
    logoUrl: "/images/suppliers/dtg.png", bannerUrl: "/images/suppliers/dtg-banner.jpg",
    description: "Premier trading company based in Dubai specializing in premium agricultural products, dates, and food commodities for worldwide export.",
    country: "United Arab Emirates", countryFlag: "🇦🇪", city: "Dubai", yearEstablished: 2010, employeeCount: "100-200",
    annualRevenue: "$25M - $50M", mainMarkets: ["Europe", "Asia", "Africa", "Americas"],
    certifications: ["HACCP", "ISO 22000", "Halal", "FDA Registered"],
    website: "https://dubaitrading.ae", responseRate: 96, responseTime: "Within 3 hours",
    isVerified: true, isPremium: true, verificationLevel: "premium",
    rating: 4.8, reviewCount: 156, productCount: 67,
    mainProducts: ["Dates", "Spices", "Dried Fruits", "Coffee"],
    factoryPhotos: ["/images/factory/dtg-1.jpg", "/images/factory/dtg-2.jpg"],
    videos: [], createdAt: "2020-02-14"
  },
];

// ---- RFQs ----
export const MOCK_RFQS: RFQ[] = [
  {
    id: "rfq1", buyerId: "b1", buyer: { name: "John Mitchell", avatarUrl: "/images/avatars/john.jpg", country: "United States", countryFlag: "🇺🇸" },
    productName: "Custom PCB Assembly — SMT & Through-Hole", description: "Looking for a reliable manufacturer for custom PCB assembly. Need SMT and through-hole components. Quantity: 5000 boards per month.",
    quantity: 5000, unit: "pieces", destinationCountry: "United States", destinationFlag: "🇺🇸",
    targetPrice: 12, currency: "USD", attachments: [], status: "open", quotationCount: 8,
    deadline: "2026-02-15", createdAt: "2026-01-10"
  },
  {
    id: "rfq2", buyerId: "b2", buyer: { name: "Sarah Chen", avatarUrl: "/images/avatars/sarah.jpg", country: "United Kingdom", countryFlag: "🇬🇧" },
    productName: "Organic Cotton T-Shirts — Private Label", description: "Need supplier for organic cotton t-shirts, GOTS certified. Private label with custom printing. 10 colors, sizes S-3XL.",
    quantity: 10000, unit: "pieces", destinationCountry: "United Kingdom", destinationFlag: "🇬🇧",
    targetPrice: 4.5, currency: "USD", attachments: [], status: "open", quotationCount: 15,
    deadline: "2026-03-01", createdAt: "2026-01-08"
  },
  {
    id: "rfq3", buyerId: "b3", buyer: { name: "Ahmed Hassan", avatarUrl: "/images/avatars/ahmed.jpg", country: "United Arab Emirates", countryFlag: "🇦🇪" },
    productName: "Solar Panel Modules — 550W Monocrystalline", description: "Seeking bulk supply of 550W monocrystalline solar panels for a commercial solar farm project. Need Tier 1 manufacturer.",
    quantity: 2000, unit: "panels", destinationCountry: "United Arab Emirates", destinationFlag: "🇦🇪",
    targetPrice: 180, currency: "USD", attachments: [], status: "in_progress", quotationCount: 12,
    deadline: "2026-02-28", createdAt: "2026-01-05"
  },
  {
    id: "rfq4", buyerId: "b4", buyer: { name: "Maria Rodriguez", avatarUrl: "/images/avatars/maria.jpg", country: "Spain", countryFlag: "🇪🇸" },
    productName: "Premium Olive Oil — Extra Virgin Cold Pressed", description: "Looking for premium extra virgin olive oil supplier for European distribution. Need HACCP and organic certification.",
    quantity: 20000, unit: "liters", destinationCountry: "Spain", destinationFlag: "🇪🇸",
    targetPrice: 5.5, currency: "EUR", attachments: [], status: "open", quotationCount: 6,
    deadline: "2026-04-10", createdAt: "2026-01-12"
  },
];

// ---- Blog Posts ----
export const MOCK_BLOGS: BlogPost[] = [
  {
    id: "blog1", authorId: "a1", author: { name: "David Park", avatarUrl: "/images/avatars/david.jpg", role: "Trade Analyst" },
    title: "Top 10 Export Opportunities in 2026 — Markets You Should Not Ignore",
    slug: "top-10-export-opportunities-2026", excerpt: "Discover the most promising export markets and product categories for 2026. From EV components to sustainable textiles, here are the sectors driving global trade growth.",
    content: "", coverImage: "/images/blog/export-opportunities.jpg", category: "Market Trends",
    tags: ["Export", "Market Analysis", "2026 Trends"], status: "published", viewCount: 34500,
    readTime: 8, publishedAt: "2026-01-15", createdAt: "2026-01-10"
  },
  {
    id: "blog2", authorId: "a2", author: { name: "Lisa Wang", avatarUrl: "/images/avatars/lisa.jpg", role: "Logistics Expert" },
    title: "Complete Guide to International Shipping — Sea, Air & Rail Freight Compared",
    slug: "international-shipping-guide", excerpt: "A comprehensive comparison of sea freight, air freight, and rail cargo for international trade. Learn when to use each mode and how to optimize costs.",
    content: "", coverImage: "/images/blog/shipping-guide.jpg", category: "Shipping",
    tags: ["Shipping", "Logistics", "Freight"], status: "published", viewCount: 28900,
    readTime: 12, publishedAt: "2026-01-10", createdAt: "2026-01-05"
  },
  {
    id: "blog3", authorId: "a3", author: { name: "Raj Patel", avatarUrl: "/images/avatars/raj.jpg", role: "Trade Finance Advisor" },
    title: "Understanding Letters of Credit — A Beginner's Guide for Importers",
    slug: "letters-of-credit-guide", excerpt: "Letters of credit are the backbone of international trade finance. Learn how LCs work, types of LCs, and how to use them to secure your import transactions.",
    content: "", coverImage: "/images/blog/trade-finance.jpg", category: "Trade Finance",
    tags: ["Trade Finance", "LC", "Import"], status: "published", viewCount: 19200,
    readTime: 10, publishedAt: "2025-12-28", createdAt: "2025-12-20"
  },
];

// ---- Reviews ----
export const MOCK_REVIEWS: Review[] = [
  { id: "r1", userId: "u10", userName: "Michael Johnson", userAvatar: "/images/avatars/michael.jpg", userCountry: "United States", productId: "p1", rating: 5, comment: "Excellent quality IoT modules. Fast shipping and great communication. Will order again!", isVerified: true, createdAt: "2026-01-05" },
  { id: "r2", userId: "u11", userName: "Emma Schmidt", userAvatar: "/images/avatars/emma.jpg", userCountry: "Germany", productId: "p3", rating: 5, comment: "The CNC machine exceeded our expectations. German engineering at its finest. Installation support was excellent.", isVerified: true, createdAt: "2025-12-20" },
  { id: "r3", userId: "u12", userName: "Yuki Tanaka", userAvatar: "/images/avatars/yuki.jpg", userCountry: "Japan", productId: "p5", rating: 4, comment: "Good battery modules. BMS integration works well. Minor delay in shipping but overall satisfied.", isVerified: true, createdAt: "2025-11-15" },
  { id: "r4", userId: "u13", userName: "Sophie Martin", userAvatar: "/images/avatars/sophie.jpg", userCountry: "France", productId: "p2", rating: 5, comment: "Beautiful organic cotton fabric. Perfect for our sustainable fashion line. GOTS certification verified.", isVerified: true, createdAt: "2025-10-28" },
];

// ---- Testimonials ----
export const MOCK_TESTIMONIALS: Testimonial[] = [
  { id: "t1", name: "Robert Chen", role: "CEO", company: "TechBridge Solutions", country: "United States", countryFlag: "🇺🇸", avatarUrl: "/images/avatars/robert.jpg", quote: "TradeVerse transformed our sourcing process. We found verified suppliers in China and India within days, saving us 40% on procurement costs.", rating: 5 },
  { id: "t2", name: "Priya Sharma", role: "Founder", company: "EcoFashion India", country: "India", countryFlag: "🇮🇳", avatarUrl: "/images/avatars/priya.jpg", quote: "As a supplier, TradeVerse gave us access to buyers worldwide. Our export revenue grew 3x in the first year on the platform.", rating: 5 },
  { id: "t3", name: "Hans Mueller", role: "Procurement Director", company: "AutoTech Europe", country: "Germany", countryFlag: "🇩🇪", avatarUrl: "/images/avatars/hans.jpg", quote: "The supplier verification system gives us confidence in every transaction. TradeVerse is now our primary sourcing platform for industrial components.", rating: 5 },
  { id: "t4", name: "Fatima Al-Rashid", role: "Managing Director", company: "Gulf Imports LLC", country: "United Arab Emirates", countryFlag: "🇦🇪", avatarUrl: "/images/avatars/fatima.jpg", quote: "TradeVerse's RFQ marketplace connected us with competitive suppliers we never knew existed. The trade intelligence tools are invaluable.", rating: 5 },
];

// ---- Success Stories ----
export const MOCK_SUCCESS_STORIES: SuccessStory[] = [
  { id: "ss1", title: "From Local to Global — How TechBridge Scaled International Sourcing", company: "TechBridge Solutions", country: "United States", image: "/images/stories/techbridge.jpg", excerpt: "TechBridge used TradeVerse to source IoT components from verified suppliers, reducing procurement costs by 40%.", stat: "40%", statLabel: "Cost Reduction" },
  { id: "ss2", title: "EcoFashion's Journey to 50+ Export Markets", company: "EcoFashion India", country: "India", image: "/images/stories/ecofashion.jpg", excerpt: "An Indian textile company leveraged TradeVerse to reach international buyers and grow exports by 300%.", stat: "300%", statLabel: "Export Growth" },
  { id: "ss3", title: "Building a $10M Import Business on TradeVerse", company: "Gulf Imports LLC", country: "United Arab Emirates", image: "/images/stories/gulfimports.jpg", excerpt: "A UAE trading company built a multi-million dollar import business using TradeVerse's supplier matching.", stat: "$10M", statLabel: "Annual Trade Volume" },
];

// ---- Notifications ----
export const MOCK_NOTIFICATIONS: Notification[] = [
  { id: "n1", userId: "u1", title: "New Inquiry Received", message: "You have a new inquiry for 'Industrial IoT Gateway Module' from a buyer in the United States.", type: "info", channel: "in_app", isRead: false, createdAt: "2026-01-15T10:30:00Z" },
  { id: "n2", userId: "u1", title: "Quotation Accepted", message: "Your quotation for RFQ #rfq3 has been accepted. Proceed to order confirmation.", type: "success", channel: "in_app", isRead: false, createdAt: "2026-01-14T14:20:00Z" },
  { id: "n3", userId: "u1", title: "Product Approved", message: "Your product 'OLED Display Module — 4K' has been approved and is now live.", type: "success", channel: "in_app", isRead: true, createdAt: "2026-01-13T09:15:00Z" },
  { id: "n4", userId: "u1", title: "Subscription Renewal", message: "Your Gold plan subscription will renew on Feb 15, 2026. Amount: $249/month.", type: "warning", channel: "in_app", isRead: true, createdAt: "2026-01-12T16:00:00Z" },
];

// ---- Conversations ----
export const MOCK_CONVERSATIONS: Conversation[] = [
  {
    id: "conv1",
    participants: [
      { userId: "u1", name: "You", avatarUrl: "/images/avatars/default.jpg", isOnline: true, companyName: "Your Company" },
      { userId: "u10", name: "Michael Johnson", avatarUrl: "/images/avatars/michael.jpg", isOnline: true, companyName: "TechBridge Solutions" },
    ],
    lastMessage: { id: "m1", conversationId: "conv1", senderId: "u10", content: "Hi, I'm interested in your IoT Gateway Module. Can you share the datasheet?", type: "text", isRead: false, createdAt: "2026-01-15T10:30:00Z" },
    unreadCount: 2, createdAt: "2026-01-14T08:00:00Z", updatedAt: "2026-01-15T10:30:00Z"
  },
  {
    id: "conv2",
    participants: [
      { userId: "u1", name: "You", avatarUrl: "/images/avatars/default.jpg", isOnline: true, companyName: "Your Company" },
      { userId: "u11", name: "Emma Schmidt", avatarUrl: "/images/avatars/emma.jpg", isOnline: false, companyName: "AutoTech Europe" },
    ],
    lastMessage: { id: "m2", conversationId: "conv2", senderId: "u1", content: "Sure, I'll send the updated pricing sheet by tomorrow.", type: "text", isRead: true, createdAt: "2026-01-14T16:45:00Z" },
    unreadCount: 0, createdAt: "2026-01-10T12:00:00Z", updatedAt: "2026-01-14T16:45:00Z"
  },
  {
    id: "conv3",
    participants: [
      { userId: "u1", name: "You", avatarUrl: "/images/avatars/default.jpg", isOnline: true, companyName: "Your Company" },
      { userId: "u12", name: "Ahmed Hassan", avatarUrl: "/images/avatars/ahmed.jpg", isOnline: true, companyName: "Gulf Imports LLC" },
    ],
    lastMessage: { id: "m3", conversationId: "conv3", senderId: "u12", content: "Can you handle 2000 panels? We need delivery to Dubai.", type: "text", isRead: false, createdAt: "2026-01-15T09:00:00Z" },
    unreadCount: 1, createdAt: "2026-01-08T10:00:00Z", updatedAt: "2026-01-15T09:00:00Z"
  },
];

// ---- Mock Orders ----
export const MOCK_ORDERS: Order[] = [
  {
    id: "o1", buyerId: "b1", supplierId: "s1", orderNumber: "TV-2026-001",
    items: [{ id: "oi1", productId: "p1", productTitle: "Industrial IoT Gateway Module", productImage: "/images/products/iot-gateway-1.jpg", quantity: 500, unitPrice: 65, totalPrice: 32500 }],
    totalAmount: 32500, currency: "USD", status: "processing",
    shippingAddress: { street: "123 Tech Blvd", city: "San Jose", state: "CA", country: "United States", postalCode: "95134" },
    createdAt: "2026-01-05", updatedAt: "2026-01-10"
  },
  {
    id: "o2", buyerId: "b2", supplierId: "s2", orderNumber: "TV-2026-002",
    items: [{ id: "oi2", productId: "p2", productTitle: "Premium Organic Cotton Fabric", productImage: "/images/products/cotton-fabric-1.jpg", quantity: 2000, unitPrice: 5.5, totalPrice: 11000 }],
    totalAmount: 11000, currency: "USD", status: "shipped",
    shippingAddress: { street: "456 Fashion Lane", city: "London", state: "England", country: "United Kingdom", postalCode: "EC1A 1BB" },
    createdAt: "2025-12-20", updatedAt: "2026-01-08"
  },
];
