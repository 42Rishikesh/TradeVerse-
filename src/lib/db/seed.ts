/* ============================================
   TradeVerse — Database Seed Script
   Run: npx tsx src/lib/db/seed.ts
   ============================================ */

import Database from "better-sqlite3";
import { drizzle } from "drizzle-orm/better-sqlite3";
import { hashSync } from "bcryptjs";
import * as schema from "./schema";
import path from "path";

const DB_PATH = path.join(process.cwd(), "tradeverse.db");
const sqlite = new Database(DB_PATH);
sqlite.pragma("journal_mode = WAL");
sqlite.pragma("foreign_keys = ON");
const db = drizzle(sqlite, { schema });

function uid() { return crypto.randomUUID(); }

// ---- Create tables ----
sqlite.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY, email TEXT NOT NULL UNIQUE, password_hash TEXT NOT NULL,
    first_name TEXT NOT NULL, last_name TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'buyer', company TEXT, country TEXT, avatar TEXT,
    is_active INTEGER NOT NULL DEFAULT 1,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    updated_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
  CREATE TABLE IF NOT EXISTS companies (
    id TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id),
    name TEXT NOT NULL, slug TEXT NOT NULL UNIQUE, description TEXT,
    country TEXT NOT NULL, country_flag TEXT, city TEXT, address TEXT, phone TEXT, website TEXT,
    logo_url TEXT, year_established INTEGER, employee_count TEXT, annual_revenue TEXT,
    main_products TEXT, main_markets TEXT, certifications TEXT,
    is_verified INTEGER NOT NULL DEFAULT 0, is_premium INTEGER NOT NULL DEFAULT 0,
    verification_level TEXT NOT NULL DEFAULT 'none',
    rating REAL NOT NULL DEFAULT 0, review_count INTEGER NOT NULL DEFAULT 0,
    response_rate INTEGER NOT NULL DEFAULT 0, response_time TEXT,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
  CREATE TABLE IF NOT EXISTS categories (
    id TEXT PRIMARY KEY, name TEXT NOT NULL, slug TEXT NOT NULL UNIQUE,
    icon TEXT, product_count INTEGER NOT NULL DEFAULT 0, parent_id TEXT
  );
  CREATE TABLE IF NOT EXISTS products (
    id TEXT PRIMARY KEY, company_id TEXT NOT NULL REFERENCES companies(id),
    category_id TEXT REFERENCES categories(id),
    title TEXT NOT NULL, slug TEXT NOT NULL UNIQUE, description TEXT,
    specifications TEXT, price_min REAL NOT NULL, price_max REAL NOT NULL,
    currency TEXT NOT NULL DEFAULT 'USD', moq INTEGER NOT NULL DEFAULT 1,
    moq_unit TEXT NOT NULL DEFAULT 'pieces', lead_time TEXT,
    country_of_origin TEXT, country_flag TEXT, images TEXT, tags TEXT,
    status TEXT NOT NULL DEFAULT 'pending',
    is_featured INTEGER NOT NULL DEFAULT 0,
    view_count INTEGER NOT NULL DEFAULT 0, inquiry_count INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    updated_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
  CREATE TABLE IF NOT EXISTS rfqs (
    id TEXT PRIMARY KEY, buyer_id TEXT NOT NULL REFERENCES users(id),
    title TEXT NOT NULL, description TEXT, category_id TEXT,
    quantity INTEGER NOT NULL, quantity_unit TEXT NOT NULL DEFAULT 'pieces',
    target_price REAL, currency TEXT NOT NULL DEFAULT 'USD',
    destination TEXT, deadline TEXT, attachments TEXT,
    status TEXT NOT NULL DEFAULT 'open', quote_count INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
  CREATE TABLE IF NOT EXISTS rfq_quotes (
    id TEXT PRIMARY KEY, rfq_id TEXT NOT NULL REFERENCES rfqs(id),
    supplier_id TEXT NOT NULL REFERENCES users(id), company_id TEXT REFERENCES companies(id),
    unit_price REAL NOT NULL, total_price REAL NOT NULL,
    lead_time TEXT, message TEXT,
    status TEXT NOT NULL DEFAULT 'pending',
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
  CREATE TABLE IF NOT EXISTS orders (
    id TEXT PRIMARY KEY, order_number TEXT NOT NULL UNIQUE,
    buyer_id TEXT NOT NULL REFERENCES users(id),
    supplier_id TEXT NOT NULL REFERENCES users(id),
    company_id TEXT REFERENCES companies(id),
    product_id TEXT REFERENCES products(id),
    product_title TEXT NOT NULL, quantity INTEGER NOT NULL,
    unit_price REAL NOT NULL, total_amount REAL NOT NULL,
    currency TEXT NOT NULL DEFAULT 'USD',
    status TEXT NOT NULL DEFAULT 'pending',
    shipping_address TEXT, tracking_number TEXT, notes TEXT,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    updated_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
  CREATE TABLE IF NOT EXISTS messages (
    id TEXT PRIMARY KEY, sender_id TEXT NOT NULL REFERENCES users(id),
    receiver_id TEXT NOT NULL REFERENCES users(id),
    content TEXT NOT NULL, is_read INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
  CREATE TABLE IF NOT EXISTS reviews (
    id TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id),
    company_id TEXT REFERENCES companies(id), product_id TEXT REFERENCES products(id),
    rating INTEGER NOT NULL, title TEXT, comment TEXT,
    user_name TEXT NOT NULL, user_country TEXT,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
  CREATE TABLE IF NOT EXISTS notifications (
    id TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id),
    type TEXT NOT NULL, title TEXT NOT NULL, message TEXT NOT NULL,
    link TEXT, is_read INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
`);

console.log("✅ Tables created");

// ---- Seed Users ----
const hash = (pw: string) => hashSync(pw, 12);
const randomSecret = () => `${crypto.randomUUID()}-${crypto.randomUUID()}`;

const adminEmail = process.env.SEED_ADMIN_EMAIL;
const adminPassword = process.env.SEED_ADMIN_PASSWORD;
const buyerEmail = process.env.SEED_BUYER_EMAIL;
const buyerPassword = process.env.SEED_BUYER_PASSWORD;
const buyerPhone = process.env.SEED_BUYER_PHONE || null;
const supplierEmail = process.env.SEED_SUPPLIER_EMAIL;
const supplierPassword = process.env.SEED_SUPPLIER_PASSWORD;

if (!adminEmail || !adminPassword || !buyerEmail || !buyerPassword || !supplierEmail || !supplierPassword) {
  throw new Error(
    "Missing SEED_ADMIN_EMAIL/PASSWORD, SEED_BUYER_EMAIL/PASSWORD, or SEED_SUPPLIER_EMAIL/PASSWORD environment variables."
  );
}

const adminId = uid();
const buyer1Id = uid();
const buyer2Id = uid();
const sup1Id = uid();
const sup2Id = uid();
const sup3Id = uid();
const sup4Id = uid();

db.insert(schema.users).values([
  { id: adminId, email: adminEmail, passwordHash: hash(adminPassword), firstName: "Platform", lastName: "Admin", role: "admin", company: "TradeVerse", country: "IN" },
  { id: buyer1Id, email: buyerEmail, phone: buyerPhone, passwordHash: hash(buyerPassword), firstName: "John", lastName: "Doe", role: "buyer", company: "GlobalTech Corp", country: "US" },
  { id: buyer2Id, email: "sarah@ecohome.com", passwordHash: hash(randomSecret()), firstName: "Sarah", lastName: "Chen", role: "buyer", company: "EcoHome Solutions", country: "DE" },
  { id: sup1Id, email: supplierEmail, passwordHash: hash(supplierPassword), firstName: "Wei", lastName: "Zhang", role: "supplier", company: "Shenzhen TechPro", country: "CN" },
  { id: sup2Id, email: "rajesh@textiles.in", passwordHash: hash(randomSecret()), firstName: "Rajesh", lastName: "Patel", role: "supplier", company: "Mumbai Global Textiles", country: "IN" },
  { id: sup3Id, email: "hans@maschinenbau.de", passwordHash: hash(randomSecret()), firstName: "Hans", lastName: "Mueller", role: "supplier", company: "Deutsche Maschinenbau", country: "DE" },
  { id: sup4Id, email: "ahmed@dubaitrading.ae", passwordHash: hash(randomSecret()), firstName: "Ahmed", lastName: "Al-Rashid", role: "supplier", company: "Dubai Trading Group", country: "AE" },
]).run();
console.log("✅ Users seeded (7)");

// ---- Seed Companies ----
const comp1Id = uid(), comp2Id = uid(), comp3Id = uid(), comp4Id = uid();

db.insert(schema.companies).values([
  { id: comp1Id, userId: sup1Id, name: "Shenzhen TechPro Electronics Co.", slug: "shenzhen-techpro", description: "Leading manufacturer of IoT devices, industrial electronics, and smart automation systems. ISO 9001 and CE certified with 15+ years of export experience.", country: "China", countryFlag: "🇨🇳", city: "Shenzhen", yearEstablished: 2008, employeeCount: "500-1000", annualRevenue: "$50M - $100M", mainProducts: JSON.stringify(["IoT Gateways", "Industrial Sensors", "Smart Controllers", "LED Displays"]), mainMarkets: JSON.stringify(["North America", "Europe", "Southeast Asia"]), certifications: JSON.stringify(["ISO 9001:2015", "CE", "FCC", "RoHS"]), isVerified: true, isPremium: true, verificationLevel: "gold", rating: 4.9, reviewCount: 234, responseRate: 98, responseTime: "< 2h" },
  { id: comp2Id, userId: sup2Id, name: "Mumbai Global Textiles Ltd.", slug: "mumbai-global-textiles", description: "Premium textile manufacturer specializing in organic cotton, silk, and sustainable fabrics for global fashion brands.", country: "India", countryFlag: "🇮🇳", city: "Mumbai", yearEstablished: 2012, employeeCount: "200-500", annualRevenue: "$10M - $50M", mainProducts: JSON.stringify(["Organic Cotton", "Silk Fabrics", "Sustainable Textiles", "Fashion Fabrics"]), mainMarkets: JSON.stringify(["Europe", "North America", "Middle East"]), certifications: JSON.stringify(["ISO 14001", "GOTS", "OEKO-TEX"]), isVerified: true, isPremium: false, verificationLevel: "verified", rating: 4.7, reviewCount: 156, responseRate: 95, responseTime: "< 6h" },
  { id: comp3Id, userId: sup3Id, name: "Deutsche Maschinenbau GmbH", slug: "deutsche-maschinenbau", description: "German precision engineering company manufacturing CNC machines, industrial robots, and automation equipment.", country: "Germany", countryFlag: "🇩🇪", city: "Stuttgart", yearEstablished: 1995, employeeCount: "1000-5000", annualRevenue: "$100M+", mainProducts: JSON.stringify(["CNC Machines", "Industrial Robots", "Automation Systems", "Precision Tools"]), mainMarkets: JSON.stringify(["Global"]), certifications: JSON.stringify(["ISO 9001:2015", "ISO 14001", "CE", "TUV"]), isVerified: true, isPremium: true, verificationLevel: "gold", rating: 4.8, reviewCount: 89, responseRate: 97, responseTime: "< 4h" },
  { id: comp4Id, userId: sup4Id, name: "Dubai Trading Group LLC", slug: "dubai-trading", description: "Multi-category trading company specializing in luxury goods, building materials, and food products across the MENA region.", country: "United Arab Emirates", countryFlag: "🇦🇪", city: "Dubai", yearEstablished: 2010, employeeCount: "100-200", annualRevenue: "$10M - $50M", mainProducts: JSON.stringify(["Building Materials", "Luxury Goods", "Food Products", "Furniture"]), mainMarkets: JSON.stringify(["Middle East", "Africa", "South Asia"]), certifications: JSON.stringify(["ISO 9001", "HACCP"]), isVerified: true, isPremium: true, verificationLevel: "premium", rating: 4.6, reviewCount: 67, responseRate: 96, responseTime: "< 3h" },
]).run();
console.log("✅ Companies seeded (4)");

// ---- Seed Categories ----
const cats = [
  { id: "cat1", name: "Electronics & Electrical", slug: "electronics", icon: "Cpu", productCount: 450000 },
  { id: "cat2", name: "Machinery & Industrial", slug: "machinery", icon: "Cog", productCount: 320000 },
  { id: "cat3", name: "Apparel & Fashion", slug: "apparel", icon: "Shirt", productCount: 280000 },
  { id: "cat4", name: "Chemicals & Materials", slug: "chemicals", icon: "FlaskConical", productCount: 150000 },
  { id: "cat5", name: "Agriculture & Food", slug: "agriculture", icon: "Wheat", productCount: 200000 },
  { id: "cat6", name: "Automotive & Transport", slug: "automotive", icon: "Car", productCount: 180000 },
  { id: "cat7", name: "Building & Construction", slug: "construction", icon: "Building2", productCount: 220000 },
  { id: "cat8", name: "Health & Medical", slug: "health", icon: "HeartPulse", productCount: 95000 },
];
db.insert(schema.categories).values(cats).run();
console.log("✅ Categories seeded (8)");

// ---- Seed Products ----
const seedProducts = [
  { id: uid(), companyId: comp1Id, categoryId: "cat1", title: "Industrial IoT Gateway Module — WiFi 6 & 5G Support", slug: "industrial-iot-gateway-module", description: "High-performance IoT gateway with dual WiFi 6 and 5G connectivity for industrial automation.", priceMin: 45, priceMax: 89, moq: 100, moqUnit: "pieces", leadTime: "15-20 days", countryOfOrigin: "China", countryFlag: "🇨🇳", status: "active" as const, isFeatured: true, viewCount: 1234, tags: JSON.stringify(["IoT", "WiFi 6", "5G", "Industrial"]) },
  { id: uid(), companyId: comp1Id, categoryId: "cat1", title: "Smart LED Display Panel 4K Resolution", slug: "smart-led-display-panel-4k", description: "Ultra-high brightness LED display for commercial and industrial signage applications.", priceMin: 250, priceMax: 680, moq: 10, moqUnit: "pieces", leadTime: "20-30 days", countryOfOrigin: "China", countryFlag: "🇨🇳", status: "active" as const, isFeatured: true, viewCount: 892, tags: JSON.stringify(["LED", "Display", "4K", "Signage"]) },
  { id: uid(), companyId: comp2Id, categoryId: "cat3", title: "Organic Cotton Fabric — GOTS Certified Premium", slug: "organic-cotton-fabric-gots", description: "100% organic cotton fabric with GOTS certification, ideal for sustainable fashion brands.", priceMin: 3.5, priceMax: 8.2, moq: 500, moqUnit: "meters", leadTime: "10-15 days", countryOfOrigin: "India", countryFlag: "🇮🇳", status: "active" as const, isFeatured: true, viewCount: 2100, tags: JSON.stringify(["Organic", "Cotton", "GOTS", "Sustainable"]) },
  { id: uid(), companyId: comp2Id, categoryId: "cat3", title: "Premium Silk Fabric — Mulberry Grade A", slug: "premium-silk-mulberry", description: "Grade A Mulberry silk fabric with exceptional sheen and durability for high-end fashion.", priceMin: 15, priceMax: 45, moq: 200, moqUnit: "meters", leadTime: "15-20 days", countryOfOrigin: "India", countryFlag: "🇮🇳", status: "active" as const, viewCount: 780, tags: JSON.stringify(["Silk", "Mulberry", "Luxury", "Fashion"]) },
  { id: uid(), companyId: comp3Id, categoryId: "cat2", title: "CNC 5-Axis Machining Center — Precision Series", slug: "cnc-5-axis-machining-center", description: "German-engineered 5-axis CNC machining center with 0.001mm precision for aerospace and medical parts.", priceMin: 85000, priceMax: 150000, moq: 1, moqUnit: "units", leadTime: "60-90 days", countryOfOrigin: "Germany", countryFlag: "🇩🇪", status: "active" as const, isFeatured: true, viewCount: 3400, tags: JSON.stringify(["CNC", "5-Axis", "Precision", "Aerospace"]) },
  { id: uid(), companyId: comp3Id, categoryId: "cat2", title: "Industrial Robotic Arm — 6-DOF Payload 20kg", slug: "industrial-robotic-arm-6dof", description: "High-precision 6-DOF robotic arm for automated assembly, welding, and material handling.", priceMin: 12000, priceMax: 35000, moq: 1, moqUnit: "units", leadTime: "30-45 days", countryOfOrigin: "Germany", countryFlag: "🇩🇪", status: "active" as const, viewCount: 1560, tags: JSON.stringify(["Robot", "Automation", "6-DOF", "Industrial"]) },
  { id: uid(), companyId: comp4Id, categoryId: "cat7", title: "Premium Italian Marble Tiles — Carrara White", slug: "premium-italian-marble-carrara", description: "Authentic Carrara white marble tiles for luxury residential and commercial projects.", priceMin: 35, priceMax: 120, moq: 50, moqUnit: "sqm", leadTime: "20-30 days", countryOfOrigin: "UAE", countryFlag: "🇦🇪", status: "active" as const, viewCount: 670, tags: JSON.stringify(["Marble", "Italian", "Luxury", "Construction"]) },
  { id: uid(), companyId: comp1Id, categoryId: "cat1", title: "Industrial Temperature Sensor — RS485 Modbus", slug: "industrial-temperature-sensor-modbus", description: "High-accuracy temperature sensor with RS485 Modbus communication for process control.", priceMin: 12, priceMax: 28, moq: 200, moqUnit: "pieces", leadTime: "10-15 days", countryOfOrigin: "China", countryFlag: "🇨🇳", status: "active" as const, viewCount: 450, tags: JSON.stringify(["Sensor", "Temperature", "Modbus", "Industrial"]) },
].map(p => ({ ...p, specifications: null, images: null, currency: "USD" }));

db.insert(schema.products).values(seedProducts).run();
console.log("✅ Products seeded (8)");

// ---- Seed RFQs ----
db.insert(schema.rfqs).values([
  { id: uid(), buyerId: buyer1Id, title: "Looking for IoT Gateway Modules — 5,000 units", description: "Need WiFi 6 + 5G gateway modules for smart factory deployment. Must have CE and FCC certification.", categoryId: "cat1", quantity: 5000, quantityUnit: "pieces", targetPrice: 55, currency: "USD", destination: "United States", deadline: "2025-03-15", status: "open", quoteCount: 3 },
  { id: uid(), buyerId: buyer2Id, title: "Organic Cotton Fabric Supplier Needed", description: "Seeking GOTS certified organic cotton fabric for our sustainable fashion line. Multiple colors needed.", categoryId: "cat3", quantity: 10000, quantityUnit: "meters", targetPrice: 5, currency: "USD", destination: "Germany", deadline: "2025-02-28", status: "open", quoteCount: 1 },
  { id: uid(), buyerId: buyer1Id, title: "CNC Machine for Small Parts Manufacturing", description: "Need a 3-axis or 5-axis CNC machine for manufacturing small precision parts. Budget up to $100K.", categoryId: "cat2", quantity: 2, quantityUnit: "units", targetPrice: 90000, currency: "USD", destination: "United States", deadline: "2025-04-30", status: "quoted", quoteCount: 5 },
]).run();
console.log("✅ RFQs seeded (3)");

// ---- Seed Orders ----
db.insert(schema.orders).values([
  { id: uid(), orderNumber: "ORD-TV-001", buyerId: buyer1Id, supplierId: sup1Id, companyId: comp1Id, productTitle: "Industrial IoT Gateway Module", quantity: 500, unitPrice: 52, totalAmount: 26000, status: "shipped", createdAt: "2025-01-10T10:00:00Z" },
  { id: uid(), orderNumber: "ORD-TV-002", buyerId: buyer2Id, supplierId: sup2Id, companyId: comp2Id, productTitle: "Organic Cotton Fabric — GOTS Certified", quantity: 2000, unitPrice: 4.8, totalAmount: 9600, status: "processing", createdAt: "2025-01-08T14:30:00Z" },
  { id: uid(), orderNumber: "ORD-TV-003", buyerId: buyer1Id, supplierId: sup3Id, companyId: comp3Id, productTitle: "CNC 5-Axis Machining Center", quantity: 1, unitPrice: 95000, totalAmount: 95000, status: "delivered", createdAt: "2024-12-15T09:00:00Z" },
]).run();
console.log("✅ Orders seeded (3)");

// ---- Seed Reviews ----
db.insert(schema.reviews).values([
  { id: uid(), userId: buyer1Id, companyId: comp1Id, rating: 5, title: "Excellent quality", comment: "The IoT gateways exceeded our expectations. Great build quality and the 5G module works flawlessly.", userName: "John D.", userCountry: "United States" },
  { id: uid(), userId: buyer2Id, companyId: comp2Id, rating: 4, title: "Good fabric quality", comment: "The organic cotton fabric is very soft and the GOTS certification checks out. Minor delay in shipping.", userName: "Sarah C.", userCountry: "Germany" },
  { id: uid(), userId: buyer1Id, companyId: comp3Id, rating: 5, title: "Outstanding precision", comment: "The CNC machine is incredibly precise. German engineering at its finest. Highly recommend.", userName: "John D.", userCountry: "United States" },
  { id: uid(), userId: buyer2Id, companyId: comp1Id, rating: 5, title: "Fast shipping, great support", comment: "Wei and his team were extremely responsive. Product arrived ahead of schedule with excellent packaging.", userName: "Sarah C.", userCountry: "Germany" },
]).run();
console.log("✅ Reviews seeded (4)");

// ---- Seed Messages ----
db.insert(schema.messages).values([
  { id: uid(), senderId: buyer1Id, receiverId: sup1Id, content: "Hi, I'm interested in your IoT Gateway modules. Can you provide bulk pricing for 5,000 units?", createdAt: "2025-01-15T10:00:00Z" },
  { id: uid(), senderId: sup1Id, receiverId: buyer1Id, content: "Hello John! Thank you for your interest. For 5,000 units, we can offer $48/unit with free shipping. Would you like a sample first?", createdAt: "2025-01-15T12:30:00Z" },
  { id: uid(), senderId: buyer1Id, receiverId: sup1Id, content: "That sounds great! Yes, please send 5 samples to our US office. I'll send you the address.", createdAt: "2025-01-15T14:00:00Z" },
]).run();
console.log("✅ Messages seeded (3)");

console.log("\n🎉 Database seeded successfully with environment-configured panel credentials.");

sqlite.close();
