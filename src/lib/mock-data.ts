/* ============================================
   TradeVerse — Mock / Seed Data
   ============================================ */

import type {
  Product, Company, RFQ, BlogPost, Review, Testimonial, SuccessStory,
  Conversation, Order, Notification, CompanyBrief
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
  { id: "s9", name: "Bharat Precision Forge & Valve Ltd.", slug: "bharat-precision-forge", logoUrl: "/images/suppliers/bpf.png", country: "India", countryFlag: "🇮🇳", isVerified: true, isPremium: true, verificationLevel: "gold", responseRate: 97, rating: 4.8 },
  { id: "s10", name: "Hanwha BioChem & Polymer Co.", slug: "hanwha-biochem", logoUrl: "/images/suppliers/hbp.png", country: "South Korea", countryFlag: "🇰🇷", isVerified: true, isPremium: true, verificationLevel: "premium", responseRate: 96, rating: 4.8 },
  { id: "s11", name: "Milano Technical Textiles S.r.l.", slug: "milano-technical-textiles", logoUrl: "/images/suppliers/mtt.png", country: "Italy", countryFlag: "🇮🇹", isVerified: true, isPremium: false, verificationLevel: "verified", responseRate: 94, rating: 4.7 },
  { id: "s12", name: "Thames MedTech Instruments Ltd.", slug: "thames-medtech", logoUrl: "/images/suppliers/tmi.png", country: "United Kingdom", countryFlag: "🇬🇧", isVerified: true, isPremium: true, verificationLevel: "gold", responseRate: 98, rating: 4.9 },
  { id: "s13", name: "Brasil Agro & Timber Exportação S.A.", slug: "brasil-agro-timber", logoUrl: "/images/suppliers/bat.png", country: "Brazil", countryFlag: "🇧🇷", isVerified: true, isPremium: false, verificationLevel: "verified", responseRate: 93, rating: 4.6 },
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
    images: ["/images/products/iot-gateway-1.jpg"],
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
    images: ["/images/products/cotton-fabric-1.jpg"],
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
    images: ["/images/products/cnc-machine-1.jpg"],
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
    images: ["/images/products/marble-1.jpg"],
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
    images: ["/images/products/ev-battery-1.jpg"],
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
    images: ["/images/products/dates-1.jpg"],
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
    images: ["/images/products/coffee-1.svg"],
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
    images: ["/images/products/oled-display-1.svg"],
    isActive: true, viewCount: 21300, inquiryCount: 456, rating: 4.9, reviewCount: 112,
    isFeatured: true, isTrending: true, tags: ["OLED", "4K", "Display", "Flexible"], createdAt: "2025-05-08", updatedAt: "2026-01-12"
  },
  {
    id: "p9", companyId: "s1", company: suppliers[0], categoryId: "10", category: { id: "10", name: "Energy & Environment", slug: "energy" },
    title: "Monocrystalline Solar Panel 550W — N-Type TOPCon", slug: "monocrystalline-solar-panel-550w",
    description: "High-efficiency 550W N-Type TOPCon monocrystalline photovoltaic module with 22.4% conversion efficiency, anti-reflective tempered glass, and anodized aluminum frame built for utility and commercial rooftop installations.",
    specifications: { "Peak Power": "550W", "Cell Type": "N-Type TOPCon 182mm", "Module Efficiency": "22.4%", "Frame": "Anodized Aluminum", "Warranty": "25-Year Output", "Certifications": "IEC 61215, CE, TUV" },
    priceMin: 48, priceMax: 86, currency: "USD", moq: 50, moqUnit: "pieces", leadTime: "12-18 days",
    countryOfOrigin: "China", countryFlag: "🇨🇳",
    images: ["/images/products/solar-panel-1.svg", "/images/products/solar-panel-2.svg", "/images/products/solar-panel-3.svg"],
    isActive: true, viewCount: 16800, inquiryCount: 412, rating: 4.9, reviewCount: 96,
    isFeatured: true, isTrending: true, tags: ["Solar", "PV Module", "550W", "Clean Energy"], createdAt: "2026-01-05", updatedAt: "2026-02-01"
  },
  {
    id: "p10", companyId: "s3", company: suppliers[2], categoryId: "2", category: { id: "2", name: "Machinery & Equipment", slug: "machinery" },
    title: "6-Axis Industrial Robotic Arm — 20kg Payload", slug: "industrial-robotic-arm-20kg",
    description: "German-engineered 6-axis articulated industrial robot built for high-speed pick-and-place, arc welding, CNC tending, and automated palletizing with ±0.03mm repeatability and EtherCAT industrial bus support.",
    specifications: { "Axes": "6-Axis Articulated", "Max Payload": "20 kg", "Reach": "1,850 mm", "Repeatability": "±0.03 mm", "Protection": "IP65 Wrist / IP54 Body", "Control": "EtherCAT + Teach Pendant" },
    priceMin: 14500, priceMax: 28000, currency: "USD", moq: 1, moqUnit: "unit", leadTime: "30-40 days",
    countryOfOrigin: "Germany", countryFlag: "🇩🇪",
    images: ["/images/products/robot-arm-1.svg", "/images/products/robot-arm-2.svg", "/images/products/robot-arm-3.svg"],
    isActive: true, viewCount: 13400, inquiryCount: 174, rating: 4.9, reviewCount: 41,
    isFeatured: true, isTrending: true, tags: ["Robotics", "Automation", "6-Axis", "Industrial"], createdAt: "2026-01-12", updatedAt: "2026-02-04"
  },
  {
    id: "p11", companyId: "s8", company: suppliers[7], categoryId: "8", category: { id: "8", name: "Healthcare & Medical", slug: "healthcare" },
    title: "Portable Multiparameter Patient Monitor — 12.1\" ICU", slug: "portable-multiparameter-patient-monitor",
    description: "Clinical-grade 12.1-inch high-resolution ICU patient monitor supporting ECG, SpO2, NIBP, respiration, and dual-channel temperature with 6-hour backup lithium battery and HL7 hospital network integration.",
    specifications: { "Display": "12.1\" Color TFT Touch", "Parameters": "ECG, SpO2, NIBP, RESP, TEMP", "Battery Backup": "6 Hours Li-ion", "Data Export": "HL7 / LAN / WiFi", "Weight": "3.8 kg", "Certifications": "CE MDR, ISO 13485" },
    priceMin: 420, priceMax: 890, currency: "USD", moq: 5, moqUnit: "units", leadTime: "10-15 days",
    countryOfOrigin: "Japan", countryFlag: "🇯🇵",
    images: ["/images/products/patient-monitor-1.svg", "/images/products/patient-monitor-2.svg", "/images/products/patient-monitor-3.svg"],
    isActive: true, viewCount: 11200, inquiryCount: 218, rating: 4.8, reviewCount: 64,
    isFeatured: true, isTrending: false, tags: ["Medical", "ICU Monitor", "Healthcare", "ISO 13485"], createdAt: "2026-01-18", updatedAt: "2026-02-05"
  },
  {
    id: "p12", companyId: "s2", company: suppliers[1], categoryId: "9", category: { id: "9", name: "Packaging & Printing", slug: "packaging" },
    title: "Custom Corrugated Kraft Shipping Cartons — FSC Certified", slug: "custom-corrugated-kraft-shipping-cartons",
    description: "Heavy-duty 5-ply double-wall corrugated kraft export shipping boxes with custom flexo or offset logo printing, moisture-resistant liner coating, and die-cut easy-fold flaps for e-commerce and ocean freight.",
    specifications: { "Board Grade": "5-Ply Double Wall BC-Flute", "Material": "100% Recycled FSC Kraft", "Burst Strength": "18 kg/cm²", "Printing": "Custom CMYK / Flexo", "Finish": "Matte Water-Resistant Varnish", "Certifications": "FSC, ISO 9001" },
    priceMin: 0.45, priceMax: 1.35, currency: "USD", moq: 2000, moqUnit: "pieces", leadTime: "7-12 days",
    countryOfOrigin: "India", countryFlag: "🇮🇳",
    images: ["/images/products/kraft-box-1.svg", "/images/products/kraft-box-2.svg", "/images/products/kraft-box-3.svg"],
    isActive: true, viewCount: 8900, inquiryCount: 310, rating: 4.7, reviewCount: 82,
    isFeatured: false, isTrending: true, tags: ["Packaging", "Kraft Box", "Corrugated", "FSC"], createdAt: "2026-01-20", updatedAt: "2026-02-06"
  },
  {
    id: "p13", companyId: "s5", company: suppliers[4], categoryId: "4", category: { id: "4", name: "Chemicals & Materials", slug: "chemicals" },
    title: "Industrial Lithium Carbonate — Battery Grade 99.5%", slug: "battery-grade-lithium-carbonate",
    description: "Ultra-high purity 99.5% battery-grade Lithium Carbonate (Li2CO3) micronized powder engineered for LFP/NMC cathode synthesis and stationary energy storage cell manufacturing, shipped in moisture-sealed 25kg drums or 1MT jumbo bags.",
    specifications: { "Purity (Li2CO3)": "≥ 99.5%", "Particle Size (D50)": "4 – 7 µm", "Moisture": "< 0.25%", "Iron (Fe)": "< 10 ppm", "Packaging": "25 kg UN Drum / 1 MT Bulk Bag", "Grade": "Battery / Industrial" },
    priceMin: 11200, priceMax: 14800, currency: "USD", moq: 1, moqUnit: "ton", leadTime: "15-25 days",
    countryOfOrigin: "United States", countryFlag: "🇺🇸",
    images: ["/images/products/lithium-chem-1.svg", "/images/products/lithium-chem-2.svg", "/images/products/lithium-chem-3.svg"],
    isActive: true, viewCount: 7400, inquiryCount: 129, rating: 4.8, reviewCount: 37,
    isFeatured: false, isTrending: false, tags: ["Lithium", "Chemicals", "Battery Material", "Li2CO3"], createdAt: "2026-01-22", updatedAt: "2026-02-08"
  },
  {
    id: "p14", companyId: "s1", company: suppliers[0], categoryId: "1", category: { id: "1", name: "Electronics & Electrical", slug: "electronics" },
    title: "Smart Industrial RS485 Air & Temp Sensor Node — IP67", slug: "smart-industrial-rs485-sensor-node",
    description: "Rugged IP67-rated industrial environmental sensor monitoring temperature, relative humidity, and VOC air quality in real time via RS485 Modbus RTU and LoRaWAN for cold-chain warehouses and smart factories.",
    specifications: { "Protocol": "RS485 Modbus RTU / LoRaWAN", "Temp Range": "-40°C to +125°C (±0.2°C)", "Humidity Range": "0 – 100% RH (±1.5%)", "Enclosure Rating": "IP67 Waterproof", "Power Input": "12 – 24V DC", "Certifications": "CE, FCC, RoHS" },
    priceMin: 18, priceMax: 39, currency: "USD", moq: 100, moqUnit: "pieces", leadTime: "7-14 days",
    countryOfOrigin: "China", countryFlag: "🇨🇳",
    images: ["/images/products/smart-sensor-1.svg", "/images/products/smart-sensor-2.svg", "/images/products/smart-sensor-3.svg"],
    isActive: true, viewCount: 10500, inquiryCount: 284, rating: 4.8, reviewCount: 71,
    isFeatured: true, isTrending: false, tags: ["Sensor", "RS485", "Modbus", "IoT"], createdAt: "2026-01-25", updatedAt: "2026-02-10"
  },
  {
    id: "p15", companyId: "s9", company: suppliers[8], categoryId: "2", category: { id: "2", name: "Machinery & Equipment", slug: "machinery" },
    title: "Forged Stainless Steel Flanged Gate Valve — PN40 DN100", slug: "stainless-steel-gate-valve-dn100",
    description: "API 600 compliant SS316L forged stainless steel flanged gate valve engineered for oil & gas pipelines, chemical processing plants, and high-pressure steam isolation up to 425°C.",
    specifications: { "Body Material": "ASTM A182 F316L", "Pressure Rating": "PN40 / Class 300", "Nominal Size": "DN100 (4 inch)", "Operating Temp": "-29°C to 425°C", "End Connection": "RF Flanged EN 1092-1", "Certifications": "API 600, ISO 9001, PED" },
    priceMin: 145, priceMax: 290, currency: "USD", moq: 10, moqUnit: "pieces", leadTime: "15-22 days",
    countryOfOrigin: "India", countryFlag: "🇮🇳",
    images: ["/images/products/gate-valve-1.svg", "/images/products/gate-valve-2.svg", "/images/products/gate-valve-3.svg"],
    isActive: true, viewCount: 9100, inquiryCount: 205, rating: 4.8, reviewCount: 53,
    isFeatured: true, isTrending: true, tags: ["Valve", "SS316L", "Pipeline", "API 600"], createdAt: "2026-01-27", updatedAt: "2026-02-11"
  },
  {
    id: "p16", companyId: "s3", company: suppliers[2], categoryId: "2", category: { id: "2", name: "Machinery & Equipment", slug: "machinery" },
    title: "3-Phase Industrial Induction Electric Motor — 15kW IE3", slug: "industrial-electric-motor-15kw-ie3",
    description: "Heavy-duty cast-iron frame TEFC 3-phase squirrel-cage electric motor with 100% pure copper windings, Class F insulation, and IE3 premium energy efficiency (92.2%) for pumps, compressors, and conveyors.",
    specifications: { "Rated Output": "15 kW (20 HP)", "Voltage / Freq": "380–415V / 50Hz", "Efficiency Class": "IE3 (92.2%)", "Frame Size": "IEC 160L", "Protection": "IP55 Weatherproof", "Certifications": "CE, IEC 60034, TÜV" },
    priceMin: 460, priceMax: 780, currency: "USD", moq: 5, moqUnit: "units", leadTime: "14-21 days",
    countryOfOrigin: "Germany", countryFlag: "🇩🇪",
    images: ["/images/products/electric-motor-1.svg", "/images/products/electric-motor-2.svg", "/images/products/electric-motor-3.svg"],
    isActive: true, viewCount: 11800, inquiryCount: 249, rating: 4.9, reviewCount: 68,
    isFeatured: true, isTrending: false, tags: ["Motor", "IE3", "Industrial", "3-Phase"], createdAt: "2026-01-28", updatedAt: "2026-02-12"
  },
  {
    id: "p17", companyId: "s10", company: suppliers[9], categoryId: "4", category: { id: "4", name: "Chemicals & Materials", slug: "chemicals" },
    title: "Food-Grade Virgin HDPE Granules — Blow Molding Resin", slug: "virgin-hdpe-resin-granules",
    description: "100% virgin high-density polyethylene (HDPE) blow-molding copolymer pellets offering high environmental stress crack resistance for jerrycans, dairy bottles, and industrial chemical drums.",
    specifications: { "Grade": "Blow Molding / HMW", "Density": "0.954 g/cm³", "Melt Flow Index": "0.35 g/10 min", "Tensile Strength": "28 MPa", "Packaging": "25 kg Bag / 1 MT Bulk", "Compliance": "FDA 21 CFR, REACH, RoHS" },
    priceMin: 1180, priceMax: 1390, currency: "USD", moq: 2, moqUnit: "tons", leadTime: "10-15 days",
    countryOfOrigin: "South Korea", countryFlag: "🇰🇷",
    images: ["/images/products/hdpe-resin-1.svg", "/images/products/hdpe-resin-2.svg", "/images/products/hdpe-resin-3.svg"],
    isActive: true, viewCount: 8300, inquiryCount: 162, rating: 4.8, reviewCount: 44,
    isFeatured: false, isTrending: true, tags: ["HDPE", "Polymer", "Resin", "Blow Molding"], createdAt: "2026-01-30", updatedAt: "2026-02-12"
  },
  {
    id: "p18", companyId: "s10", company: suppliers[9], categoryId: "9", category: { id: "9", name: "Packaging & Printing", slug: "packaging" },
    title: "Biodegradable Compostable Courier Mailer Bags — EN 13432", slug: "compostable-courier-mailer-bags",
    description: "Plant-based PBAT/PLA compostable poly mailer bags with tamper-evident dual adhesive seal strips and custom 6-color flexographic branding, certified for industrial and home composting within 180 days.",
    specifications: { "Material": "PBAT + PLA + Cornstarch", "Thickness": "60 – 80 Micron", "Printing": "Up to 6 Colors Custom", "Adhesive": "Tamper-Evident Peel & Seal", "Break-Down": "< 180 Days", "Certifications": "EN 13432, ASTM D6400, OK Compost" },
    priceMin: 0.06, priceMax: 0.19, currency: "USD", moq: 10000, moqUnit: "pieces", leadTime: "12-18 days",
    countryOfOrigin: "South Korea", countryFlag: "🇰🇷",
    images: ["/images/products/compostable-mailer-1.svg", "/images/products/compostable-mailer-2.svg", "/images/products/compostable-mailer-3.svg"],
    isActive: true, viewCount: 12400, inquiryCount: 389, rating: 4.7, reviewCount: 91,
    isFeatured: false, isTrending: true, tags: ["Packaging", "Compostable", "Mailer", "Eco"], createdAt: "2026-02-01", updatedAt: "2026-02-13"
  },
  {
    id: "p19", companyId: "s5", company: suppliers[4], categoryId: "6", category: { id: "6", name: "Automotive & Parts", slug: "automotive" },
    title: "CNC Machined Forged Alloy Truck Wheel Hub — SAE J2530", slug: "forged-alloy-truck-wheel-hub",
    description: "Aerospace-grade 6061-T6 forged aluminum commercial truck wheel assembly CNC-turned to ≤0.05 mm radial runout for improved fuel economy, brake cooling, and 4,800 kg heavy-axle load ratings.",
    specifications: { "Material": "Forged 6061-T6 Aluminum", "Wheel Size": "22.5\" × 8.25\"", "Bolt Pattern": "10-Lug 335mm PCD", "Max Load Rating": "4,800 kg", "Finish": "Mirror CNC / Anodized", "Certifications": "DOT, SAE J2530, IATF 16949" },
    priceMin: 165, priceMax: 245, currency: "USD", moq: 20, moqUnit: "pieces", leadTime: "18-25 days",
    countryOfOrigin: "United States", countryFlag: "🇺🇸",
    images: ["/images/products/wheel-hub-1.svg", "/images/products/wheel-hub-2.svg", "/images/products/wheel-hub-3.svg"],
    isActive: true, viewCount: 9750, inquiryCount: 187, rating: 4.9, reviewCount: 52,
    isFeatured: true, isTrending: false, tags: ["Automotive", "Forged Alloy", "Truck Hub", "CNC"], createdAt: "2026-02-02", updatedAt: "2026-02-14"
  },
  {
    id: "p20", companyId: "s12", company: suppliers[11], categoryId: "8", category: { id: "8", name: "Healthcare & Medical", slug: "healthcare" },
    title: "Powder-Free Medical Nitrile Examination Gloves — AQL 1.5", slug: "medical-nitrile-examination-gloves",
    description: "Ambidextrous cobalt-blue synthetic nitrile medical examination gloves featuring micro-textured fingertips for wet grip, 18 MPa tensile strength, and 100% latex-free protection in hospital dispensers.",
    specifications: { "Material": "100% Synthetic Nitrile", "Quality Level": "AQL 1.5 Medical Grade", "Weight": "4.5g (Size M)", "Packaging": "100 Gloves/Box, 10 Boxes/Carton", "Sizes": "XS, S, M, L, XL", "Certifications": "CE MDR, EN 455, ISO 13485, UKCA" },
    priceMin: 2.8, priceMax: 4.5, currency: "USD", moq: 1000, moqUnit: "boxes", leadTime: "7-14 days",
    countryOfOrigin: "United Kingdom", countryFlag: "🇬🇧",
    images: ["/images/products/nitrile-gloves-1.svg", "/images/products/nitrile-gloves-2.svg", "/images/products/nitrile-gloves-3.svg"],
    isActive: true, viewCount: 15900, inquiryCount: 442, rating: 4.9, reviewCount: 127,
    isFeatured: true, isTrending: true, tags: ["Medical", "Gloves", "Nitrile", "PPE"], createdAt: "2026-02-03", updatedAt: "2026-02-14"
  },
  {
    id: "p21", companyId: "s13", company: suppliers[12], categoryId: "7", category: { id: "7", name: "Construction & Real Estate", slug: "construction" },
    title: "FSC Certified Marine-Grade Hardwood Plywood — 18mm", slug: "marine-grade-hardwood-plywood-18mm",
    description: "BS 1088 boil-proof WBP phenolic-bonded 13-ply eucalyptus hardwood plywood panels engineered for boat hulls, concrete formwork, and moisture-exposed architectural joinery.",
    specifications: { "Thickness": "18 mm (13-Ply Core)", "Sheet Dimensions": "1220 × 2440 mm", "Adhesive": "WBP Phenolic Formaldehyde", "Core Timber": "100% FSC Eucalyptus", "Density": "680 kg/m³", "Certifications": "BS 1088, FSC 100%, CARB P2" },
    priceMin: 22, priceMax: 36, currency: "USD", moq: 200, moqUnit: "sheets", leadTime: "14-20 days",
    countryOfOrigin: "Brazil", countryFlag: "🇧🇷",
    images: ["/images/products/marine-plywood-1.svg", "/images/products/marine-plywood-2.svg", "/images/products/marine-plywood-3.svg"],
    isActive: true, viewCount: 6850, inquiryCount: 141, rating: 4.6, reviewCount: 38,
    isFeatured: false, isTrending: false, tags: ["Plywood", "Timber", "Construction", "FSC"], createdAt: "2026-02-04", updatedAt: "2026-02-14"
  },
  {
    id: "p22", companyId: "s11", company: suppliers[10], categoryId: "3", category: { id: "3", name: "Textiles & Apparel", slug: "textiles" },
    title: "Flame-Retardant Contract Jacquard Upholstery Fabric — Martindale 80K", slug: "flame-retardant-upholstery-fabric",
    description: "Italian-woven 420 GSM inherent flame-retardant contract upholstery textile tested to 80,000+ Martindale abrasion cycles, stain-treated for hospitality, cruise ship, and commercial seating interiors.",
    specifications: { "Weight": "420 GSM", "Abrasion Resistance": "80,000+ Martindale Cycles", "Roll Width": "145 cm", "Flame Standard": "EN 1021-1/2, BS 5852 Crib 5", "Color Fastness": "Grade 5 Lightfast", "Certifications": "OEKO-TEX 100, ISO 9001" },
    priceMin: 11.5, priceMax: 19.8, currency: "USD", moq: 300, moqUnit: "meters", leadTime: "12-18 days",
    countryOfOrigin: "Italy", countryFlag: "🇮🇹",
    images: ["/images/products/flame-fabric-1.svg", "/images/products/flame-fabric-2.svg", "/images/products/flame-fabric-3.svg"],
    isActive: true, viewCount: 7200, inquiryCount: 158, rating: 4.7, reviewCount: 47,
    isFeatured: false, isTrending: false, tags: ["Textiles", "Upholstery", "Flame Retardant", "Contract"], createdAt: "2026-02-05", updatedAt: "2026-02-15"
  },
];

// ---- Full Supplier Profiles ----
export const MOCK_COMPANIES: Company[] = [
  {
    id: "s1", userId: "u1", name: "Shenzhen TechPro Electronics Co.", slug: "shenzhen-techpro",
    logoUrl: "/images/suppliers/techpro.png", bannerUrl: "/images/suppliers/techpro-banner.jpg",
    description: "Leading manufacturer of IoT devices, smart modules, N-Type solar panels, and industrial electronics. With over 15 years of experience, we serve clients in 80+ countries.",
    country: "China", countryCode: "CN", countryFlag: "🇨🇳", city: "Shenzhen", yearEstablished: 2009, employeeCount: "500-1000",
    annualRevenue: "$50M - $100M", businessType: "OEM / ODM Manufacturer",
    categories: ["electronics", "energy"],
    incoterms: ["FOB", "CIF", "DDP", "EXW"],
    mainMarkets: ["North America", "Europe", "Southeast Asia", "Middle East"],
    certifications: ["ISO 9001:2015", "ISO 14001", "CE", "FCC", "RoHS"],
    website: "https://techpro-electronics.com", responseRate: 98, responseTime: "Within 2 hours",
    isVerified: true, isPremium: true, verificationLevel: "gold",
    rating: 4.9, reviewCount: 342, productCount: 256,
    mainProducts: ["IoT Modules", "Smart Sensors", "550W Solar Panels", "LED Drivers"],
    factoryPhotos: ["/images/factory/techpro-1.jpg", "/images/factory/techpro-2.jpg"],
    videos: ["/videos/techpro-factory.mp4"], createdAt: "2020-03-15"
  },
  {
    id: "s2", userId: "u2", name: "Mumbai Global Textiles Ltd.", slug: "mumbai-global-textiles",
    logoUrl: "/images/suppliers/mgt.png", bannerUrl: "/images/suppliers/mgt-banner.jpg",
    description: "Premier Indian textile and sustainable packaging manufacturer specializing in GOTS organic cotton, FSC corrugated export cartons, and custom apparel fabrics.",
    country: "India", countryCode: "IN", countryFlag: "🇮🇳", city: "Mumbai", yearEstablished: 2005, employeeCount: "1000-5000",
    annualRevenue: "$25M - $50M", businessType: "Manufacturer & Exporter",
    categories: ["textiles", "packaging"],
    incoterms: ["FOB", "CIF", "EXW"],
    mainMarkets: ["Europe", "North America", "Australia", "Japan"],
    certifications: ["GOTS", "OEKO-TEX", "ISO 9001", "FSC"],
    website: "https://mumbaitextiles.com", responseRate: 95, responseTime: "Within 4 hours",
    isVerified: true, isPremium: false, verificationLevel: "verified",
    rating: 4.7, reviewCount: 198, productCount: 180,
    mainProducts: ["Organic Cotton Fabric", "FSC Kraft Cartons", "Denim", "Knitted Fabrics"],
    factoryPhotos: ["/images/factory/mgt-1.jpg", "/images/factory/mgt-2.jpg"],
    videos: [], createdAt: "2019-06-20"
  },
  {
    id: "s3", userId: "u3", name: "Deutsche Maschinenbau GmbH", slug: "deutsche-maschinenbau",
    logoUrl: "/images/suppliers/dmb.png", bannerUrl: "/images/suppliers/dmb-banner.jpg",
    description: "German precision engineering company manufacturing 5-axis CNC machining centers, 6-axis industrial robots, and IE3 electric drive motors for global factories.",
    country: "Germany", countryCode: "DE", countryFlag: "🇩🇪", city: "Stuttgart", yearEstablished: 1998, employeeCount: "200-500",
    annualRevenue: "$100M+", businessType: "Manufacturer",
    categories: ["machinery", "automotive"],
    incoterms: ["EXW", "CIF", "DAP", "DDP"],
    mainMarkets: ["Worldwide"],
    certifications: ["ISO 9001:2015", "ISO 14001", "CE", "TÜV"],
    website: "https://deutsche-maschinenbau.de", responseRate: 97, responseTime: "Within 1 hour",
    isVerified: true, isPremium: true, verificationLevel: "premium",
    rating: 4.8, reviewCount: 89, productCount: 45,
    mainProducts: ["CNC Machines", "6-Axis Robotic Arms", "IE3 Electric Motors", "Automation Systems"],
    factoryPhotos: ["/images/factory/dmb-1.jpg", "/images/factory/dmb-2.jpg"],
    videos: ["/videos/dmb-factory.mp4"], createdAt: "2018-01-10"
  },
  {
    id: "s4", userId: "u4", name: "Istanbul Marble & Stone Inc.", slug: "istanbul-marble",
    logoUrl: "/images/suppliers/ims.png", bannerUrl: "/images/suppliers/ims-banner.jpg",
    description: "Leading Turkish quarry owner and stone exporter supplying Calacatta Gold, Carrara, and travertine marble slabs cut to custom architectural specifications.",
    country: "Turkey", countryCode: "TR", countryFlag: "🇹🇷", city: "Istanbul", yearEstablished: 2003, employeeCount: "100-200",
    annualRevenue: "$10M - $25M", businessType: "Quarry & Exporter",
    categories: ["construction", "home-garden"],
    incoterms: ["FOB", "CIF", "CFR"],
    mainMarkets: ["Middle East", "Europe", "North America"],
    certifications: ["ISO 9001", "CE"],
    website: "https://istanbulmarble.com.tr", responseRate: 92, responseTime: "Within 5 hours",
    isVerified: true, isPremium: false, verificationLevel: "verified",
    rating: 4.6, reviewCount: 112, productCount: 74,
    mainProducts: ["Calacatta Marble Slabs", "Travertine Tiles", "Quartzite Countertops"],
    factoryPhotos: ["/images/factory/ims-1.jpg"],
    videos: [], createdAt: "2020-07-12"
  },
  {
    id: "s5", userId: "u5", name: "American Industrial Supply Corp.", slug: "american-industrial",
    logoUrl: "/images/suppliers/ais.png", bannerUrl: "/images/suppliers/ais-banner.jpg",
    description: "Leading American supplier of LiFePO4 EV battery modules, forged truck wheel hubs, battery-grade lithium carbonate, and clean energy systems.",
    country: "United States", countryCode: "US", countryFlag: "🇺🇸", city: "Detroit", yearEstablished: 2012, employeeCount: "200-500",
    annualRevenue: "$50M - $100M", businessType: "Manufacturer & Distributor",
    categories: ["automotive", "chemicals", "energy"],
    incoterms: ["EXW", "FOB", "CIF", "DDP"],
    mainMarkets: ["North America", "Europe", "Asia Pacific"],
    certifications: ["ISO 9001", "UL", "SAE", "IATF 16949"],
    website: "https://americanindustrial.com", responseRate: 99, responseTime: "Within 1 hour",
    isVerified: true, isPremium: true, verificationLevel: "gold",
    rating: 4.9, reviewCount: 267, productCount: 89,
    mainProducts: ["EV Batteries", "Forged Alloy Wheel Hubs", "Lithium Carbonate", "BMS Systems"],
    factoryPhotos: ["/images/factory/ais-1.jpg", "/images/factory/ais-2.jpg"],
    videos: ["/videos/ais-factory.mp4"], createdAt: "2019-09-05"
  },
  {
    id: "s6", userId: "u6", name: "Dubai Trading Group LLC", slug: "dubai-trading",
    logoUrl: "/images/suppliers/dtg.png", bannerUrl: "/images/suppliers/dtg-banner.jpg",
    description: "Premier trading company based in Dubai specializing in Grade-A Medjool dates, specialty spices, and bulk food commodities for worldwide export.",
    country: "United Arab Emirates", countryCode: "AE", countryFlag: "🇦🇪", city: "Dubai", yearEstablished: 2010, employeeCount: "100-200",
    annualRevenue: "$25M - $50M", businessType: "Export Trading Hub",
    categories: ["agriculture"],
    incoterms: ["FOB", "CIF", "CFR"],
    mainMarkets: ["Europe", "Asia", "Africa", "Americas"],
    certifications: ["HACCP", "ISO 22000", "Halal", "FDA"],
    website: "https://dubaitrading.ae", responseRate: 96, responseTime: "Within 3 hours",
    isVerified: true, isPremium: true, verificationLevel: "premium",
    rating: 4.8, reviewCount: 156, productCount: 67,
    mainProducts: ["Medjool Dates", "Spices", "Dried Fruits", "Organic Pulses"],
    factoryPhotos: ["/images/factory/dtg-1.jpg", "/images/factory/dtg-2.jpg"],
    videos: [], createdAt: "2020-02-14"
  },
  {
    id: "s7", userId: "u7", name: "Vietnam Agricultural Co.", slug: "vietnam-agri",
    logoUrl: "/images/suppliers/vac.png", bannerUrl: "/images/suppliers/vac-banner.jpg",
    description: "Direct processor and bulk exporter of Grade-1 Central Highlands Robusta green coffee beans, black pepper, and cashew kernels with full traceability.",
    country: "Vietnam", countryCode: "VN", countryFlag: "🇻🇳", city: "Ho Chi Minh City", yearEstablished: 2014, employeeCount: "200-500",
    annualRevenue: "$10M - $25M", businessType: "Processor & Exporter",
    categories: ["agriculture"],
    incoterms: ["FOB", "CIF"],
    mainMarkets: ["Europe", "United States", "Japan", "Middle East"],
    certifications: ["HACCP", "ISO 22000", "Rainforest Alliance"],
    website: "https://vietnamagri.vn", responseRate: 91, responseTime: "Within 6 hours",
    isVerified: true, isPremium: false, verificationLevel: "verified",
    rating: 4.5, reviewCount: 134, productCount: 52,
    mainProducts: ["Robusta Green Coffee", "Arabica Beans", "Cashew Nuts", "Black Pepper"],
    factoryPhotos: ["/images/factory/vac-1.jpg"],
    videos: [], createdAt: "2021-01-18"
  },
  {
    id: "s8", userId: "u8", name: "Tokyo Electronics Corp.", slug: "tokyo-electronics",
    logoUrl: "/images/suppliers/tec.png", bannerUrl: "/images/suppliers/tec-banner.jpg",
    description: "Japanese R&D manufacturer producing ultra-thin flexible 4K AMOLED panels, clinical ICU patient monitors, and precision medical electronics.",
    country: "Japan", countryCode: "JP", countryFlag: "🇯🇵", city: "Tokyo", yearEstablished: 2001, employeeCount: "1000-5000",
    annualRevenue: "$100M+", businessType: "OEM / ODM Manufacturer",
    categories: ["electronics", "healthcare"],
    incoterms: ["FOB", "CIF", "DDP"],
    mainMarkets: ["North America", "Europe", "East Asia"],
    certifications: ["ISO 9001", "ISO 13485", "CE", "RoHS"],
    website: "https://tokyo-electronics.jp", responseRate: 99, responseTime: "Within 1 hour",
    isVerified: true, isPremium: true, verificationLevel: "gold",
    rating: 4.9, reviewCount: 289, productCount: 118,
    mainProducts: ["4K Flexible OLED Displays", "ICU Patient Monitors", "HMI Touch Panels"],
    factoryPhotos: ["/images/factory/tec-1.jpg"],
    videos: [], createdAt: "2018-11-22"
  },
  {
    id: "s9", userId: "u9", name: "Bharat Precision Forge & Valve Ltd.", slug: "bharat-precision-forge",
    logoUrl: "/images/suppliers/bpf.png", bannerUrl: "/images/suppliers/bpf-banner.jpg",
    description: "Indian heavy-engineering foundry specializing in API 600 forged stainless steel gate valves, hydraulic manifolds, and CNC precision components for energy pipelines.",
    country: "India", countryCode: "IN", countryFlag: "🇮🇳", city: "Pune", yearEstablished: 2006, employeeCount: "500-1000",
    annualRevenue: "$25M - $50M", businessType: "Manufacturer",
    categories: ["machinery", "energy", "automotive"],
    incoterms: ["FOB", "CIF", "EXW"],
    mainMarkets: ["Middle East", "Europe", "North America", "Southeast Asia"],
    certifications: ["ISO 9001", "API 600", "CE", "PED"],
    website: "https://bharatprecision.in", responseRate: 97, responseTime: "Within 2 hours",
    isVerified: true, isPremium: true, verificationLevel: "gold",
    rating: 4.8, reviewCount: 175, productCount: 142,
    mainProducts: ["Stainless Gate Valves", "Hydraulic Manifolds", "Pump Impellers", "Flanges"],
    factoryPhotos: ["/images/factory/bpf-1.jpg"],
    videos: [], createdAt: "2019-04-09"
  },
  {
    id: "s10", userId: "u10", name: "Hanwha BioChem & Polymer Co.", slug: "hanwha-biochem",
    logoUrl: "/images/suppliers/hbp.png", bannerUrl: "/images/suppliers/hbp-banner.jpg",
    description: "Petrochemical and bio-polymer producer in Busan manufacturing virgin food-grade HDPE resins and EN 13432 certified compostable PBAT packaging films.",
    country: "South Korea", countryCode: "KR", countryFlag: "🇰🇷", city: "Busan", yearEstablished: 2008, employeeCount: "500-1000",
    annualRevenue: "$50M - $100M", businessType: "Manufacturer",
    categories: ["chemicals", "packaging"],
    incoterms: ["FOB", "CIF", "CFR"],
    mainMarkets: ["Asia Pacific", "Europe", "North America"],
    certifications: ["ISO 14001", "FDA", "RoHS", "REACH", "EN 13432"],
    website: "https://hanwhabiochem.kr", responseRate: 96, responseTime: "Within 3 hours",
    isVerified: true, isPremium: true, verificationLevel: "premium",
    rating: 4.8, reviewCount: 143, productCount: 94,
    mainProducts: ["Virgin HDPE Granules", "Compostable Mailer Bags", "LLDPE Stretch Film"],
    factoryPhotos: ["/images/factory/hbp-1.jpg"],
    videos: [], createdAt: "2020-05-30"
  },
  {
    id: "s11", userId: "u11", name: "Milano Technical Textiles S.r.l.", slug: "milano-technical-textiles",
    logoUrl: "/images/suppliers/mtt.png", bannerUrl: "/images/suppliers/mtt-banner.jpg",
    description: "Italian contract weaving mill crafting EN 1021 flame-retardant jacquard upholstery, acoustic wool blends, and stain-resistant hospitality fabrics.",
    country: "Italy", countryCode: "IT", countryFlag: "🇮🇹", city: "Milan", yearEstablished: 1994, employeeCount: "100-200",
    annualRevenue: "$10M - $25M", businessType: "Manufacturer & Mill",
    categories: ["textiles", "home-garden"],
    incoterms: ["EXW", "FOB", "DDP"],
    mainMarkets: ["Europe", "North America", "Middle East"],
    certifications: ["OEKO-TEX", "ISO 9001", "EN 1021"],
    website: "https://milanotechtextiles.it", responseRate: 94, responseTime: "Within 4 hours",
    isVerified: true, isPremium: false, verificationLevel: "verified",
    rating: 4.7, reviewCount: 84, productCount: 112,
    mainProducts: ["Flame-Retardant Upholstery", "Contract Linen", "Acoustic Fabrics"],
    factoryPhotos: ["/images/factory/mtt-1.jpg"],
    videos: [], createdAt: "2020-09-14"
  },
  {
    id: "s12", userId: "u12", name: "Thames MedTech Instruments Ltd.", slug: "thames-medtech",
    logoUrl: "/images/suppliers/tmi.png", bannerUrl: "/images/suppliers/tmi-banner.jpg",
    description: "UK-regulated medical consumables and clinical diagnostic equipment supplier exporting AQL 1.5 nitrile gloves and CE MDR surgical instruments globally.",
    country: "United Kingdom", countryCode: "GB", countryFlag: "🇬🇧", city: "Birmingham", yearEstablished: 2011, employeeCount: "200-500",
    annualRevenue: "$25M - $50M", businessType: "OEM / Medical Supplier",
    categories: ["healthcare"],
    incoterms: ["FOB", "CIF", "DDP"],
    mainMarkets: ["Europe", "North America", "Middle East", "Commonwealth"],
    certifications: ["ISO 13485", "CE", "UKCA", "EN 455"],
    website: "https://thamesmedtech.co.uk", responseRate: 98, responseTime: "Within 2 hours",
    isVerified: true, isPremium: true, verificationLevel: "gold",
    rating: 4.9, reviewCount: 214, productCount: 76,
    mainProducts: ["Medical Nitrile Gloves", "Surgical Consumables", "Diagnostic Kits"],
    factoryPhotos: ["/images/factory/tmi-1.jpg"],
    videos: [], createdAt: "2019-11-04"
  },
  {
    id: "s13", userId: "u13", name: "Brasil Agro & Timber Exportação S.A.", slug: "brasil-agro-timber",
    logoUrl: "/images/suppliers/bat.png", bannerUrl: "/images/suppliers/bat-banner.jpg",
    description: "Integrated Brazilian forestry and agribusiness exporter supplying BS 1088 FSC marine-grade hardwood plywood and sustainably harvested food ingredients.",
    country: "Brazil", countryCode: "BR", countryFlag: "🇧🇷", city: "São Paulo", yearEstablished: 2007, employeeCount: "500-1000",
    annualRevenue: "$25M - $50M", businessType: "Mill & Exporter",
    categories: ["construction", "agriculture"],
    incoterms: ["FOB", "CIF", "CFR"],
    mainMarkets: ["North America", "Europe", "Latin America", "Asia"],
    certifications: ["FSC", "CARB P2", "HACCP", "ISO 22000"],
    website: "https://brasilagrotimber.com.br", responseRate: 93, responseTime: "Within 4 hours",
    isVerified: true, isPremium: false, verificationLevel: "verified",
    rating: 4.6, reviewCount: 95, productCount: 64,
    mainProducts: ["Marine Hardwood Plywood", "Structural Timber", "Soybean Lecithin"],
    factoryPhotos: ["/images/factory/bat-1.jpg"],
    videos: [], createdAt: "2020-08-21"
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
