/* ============================================
   TradeVerse — Drizzle ORM Database Schema
   SQLite (better-sqlite3)
   ============================================ */

import { sqliteTable, text, integer, real } from "drizzle-orm/sqlite-core";
import { sql } from "drizzle-orm";

// ---- Users ----
export const users = sqliteTable("users", {
  id: text("id").primaryKey(),
  email: text("email").notNull().unique(),
  phone: text("phone"),
  passwordHash: text("password_hash").notNull(),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  role: text("role", { enum: ["buyer", "supplier", "both", "admin", "moderator"] }).notNull().default("buyer"),
  company: text("company"),
  country: text("country"),
  avatar: text("avatar"),
  isActive: integer("is_active", { mode: "boolean" }).notNull().default(true),
  createdAt: text("created_at").notNull().default(sql`(datetime('now'))`),
  updatedAt: text("updated_at").notNull().default(sql`(datetime('now'))`),
});

// ---- Companies (Supplier Profiles) ----
export const companies = sqliteTable("companies", {
  id: text("id").primaryKey(),
  userId: text("user_id").notNull().references(() => users.id),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  description: text("description"),
  country: text("country").notNull(),
  countryFlag: text("country_flag"),
  city: text("city"),
  address: text("address"),
  phone: text("phone"),
  website: text("website"),
  logoUrl: text("logo_url"),
  yearEstablished: integer("year_established"),
  employeeCount: text("employee_count"),
  annualRevenue: text("annual_revenue"),
  mainProducts: text("main_products"), // JSON array
  mainMarkets: text("main_markets"),   // JSON array
  certifications: text("certifications"), // JSON array
  isVerified: integer("is_verified", { mode: "boolean" }).notNull().default(false),
  isPremium: integer("is_premium", { mode: "boolean" }).notNull().default(false),
  verificationLevel: text("verification_level", { enum: ["none", "verified", "premium", "gold"] }).notNull().default("none"),
  rating: real("rating").notNull().default(0),
  reviewCount: integer("review_count").notNull().default(0),
  responseRate: integer("response_rate").notNull().default(0),
  responseTime: text("response_time"),
  createdAt: text("created_at").notNull().default(sql`(datetime('now'))`),
});

// ---- Categories ----
export const categories = sqliteTable("categories", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  icon: text("icon"),
  productCount: integer("product_count").notNull().default(0),
  parentId: text("parent_id"),
});

// ---- Products ----
export const products = sqliteTable("products", {
  id: text("id").primaryKey(),
  companyId: text("company_id").notNull().references(() => companies.id),
  categoryId: text("category_id").references(() => categories.id),
  title: text("title").notNull(),
  slug: text("slug").notNull().unique(),
  description: text("description"),
  specifications: text("specifications"), // JSON object
  priceMin: real("price_min").notNull(),
  priceMax: real("price_max").notNull(),
  currency: text("currency").notNull().default("USD"),
  moq: integer("moq").notNull().default(1),
  moqUnit: text("moq_unit").notNull().default("pieces"),
  leadTime: text("lead_time"),
  countryOfOrigin: text("country_of_origin"),
  countryFlag: text("country_flag"),
  images: text("images"), // JSON array of URLs
  tags: text("tags"),     // JSON array
  status: text("status", { enum: ["draft", "pending", "active", "rejected", "archived"] }).notNull().default("pending"),
  isFeatured: integer("is_featured", { mode: "boolean" }).notNull().default(false),
  viewCount: integer("view_count").notNull().default(0),
  inquiryCount: integer("inquiry_count").notNull().default(0),
  createdAt: text("created_at").notNull().default(sql`(datetime('now'))`),
  updatedAt: text("updated_at").notNull().default(sql`(datetime('now'))`),
});

// ---- RFQs (Request for Quotation) ----
export const rfqs = sqliteTable("rfqs", {
  id: text("id").primaryKey(),
  buyerId: text("buyer_id").notNull().references(() => users.id),
  title: text("title").notNull(),
  description: text("description"),
  categoryId: text("category_id"),
  quantity: integer("quantity").notNull(),
  quantityUnit: text("quantity_unit").notNull().default("pieces"),
  targetPrice: real("target_price"),
  currency: text("currency").notNull().default("USD"),
  destination: text("destination"),
  deadline: text("deadline"),
  attachments: text("attachments"), // JSON array
  status: text("status", { enum: ["open", "quoted", "closed", "expired"] }).notNull().default("open"),
  quoteCount: integer("quote_count").notNull().default(0),
  createdAt: text("created_at").notNull().default(sql`(datetime('now'))`),
});

// ---- RFQ Quotes ----
export const rfqQuotes = sqliteTable("rfq_quotes", {
  id: text("id").primaryKey(),
  rfqId: text("rfq_id").notNull().references(() => rfqs.id),
  supplierId: text("supplier_id").notNull().references(() => users.id),
  companyId: text("company_id").references(() => companies.id),
  unitPrice: real("unit_price").notNull(),
  totalPrice: real("total_price").notNull(),
  leadTime: text("lead_time"),
  message: text("message"),
  status: text("status", { enum: ["pending", "accepted", "rejected"] }).notNull().default("pending"),
  createdAt: text("created_at").notNull().default(sql`(datetime('now'))`),
});

// ---- Orders ----
export const orders = sqliteTable("orders", {
  id: text("id").primaryKey(),
  orderNumber: text("order_number").notNull().unique(),
  buyerId: text("buyer_id").notNull().references(() => users.id),
  supplierId: text("supplier_id").notNull().references(() => users.id),
  companyId: text("company_id").references(() => companies.id),
  productId: text("product_id").references(() => products.id),
  productTitle: text("product_title").notNull(),
  quantity: integer("quantity").notNull(),
  unitPrice: real("unit_price").notNull(),
  totalAmount: real("total_amount").notNull(),
  currency: text("currency").notNull().default("USD"),
  status: text("status", { enum: ["pending", "confirmed", "processing", "shipped", "delivered", "cancelled"] }).notNull().default("pending"),
  shippingAddress: text("shipping_address"),
  trackingNumber: text("tracking_number"),
  notes: text("notes"),
  createdAt: text("created_at").notNull().default(sql`(datetime('now'))`),
  updatedAt: text("updated_at").notNull().default(sql`(datetime('now'))`),
});

// ---- Messages ----
export const messages = sqliteTable("messages", {
  id: text("id").primaryKey(),
  senderId: text("sender_id").notNull().references(() => users.id),
  receiverId: text("receiver_id").notNull().references(() => users.id),
  content: text("content").notNull(),
  isRead: integer("is_read", { mode: "boolean" }).notNull().default(false),
  createdAt: text("created_at").notNull().default(sql`(datetime('now'))`),
});

// ---- Reviews ----
export const reviews = sqliteTable("reviews", {
  id: text("id").primaryKey(),
  userId: text("user_id").notNull().references(() => users.id),
  companyId: text("company_id").references(() => companies.id),
  productId: text("product_id").references(() => products.id),
  rating: integer("rating").notNull(),
  title: text("title"),
  comment: text("comment"),
  userName: text("user_name").notNull(),
  userCountry: text("user_country"),
  createdAt: text("created_at").notNull().default(sql`(datetime('now'))`),
});

// ---- Notifications ----
export const notifications = sqliteTable("notifications", {
  id: text("id").primaryKey(),
  userId: text("user_id").notNull().references(() => users.id),
  type: text("type", { enum: ["info", "success", "warning", "order", "message", "rfq"] }).notNull(),
  title: text("title").notNull(),
  message: text("message").notNull(),
  link: text("link"),
  isRead: integer("is_read", { mode: "boolean" }).notNull().default(false),
  createdAt: text("created_at").notNull().default(sql`(datetime('now'))`),
});

// ---- Type Exports for Drizzle ----
export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;
export type Company = typeof companies.$inferSelect;
export type NewCompany = typeof companies.$inferInsert;
export type Product = typeof products.$inferSelect;
export type NewProduct = typeof products.$inferInsert;
export type RFQ = typeof rfqs.$inferSelect;
export type NewRFQ = typeof rfqs.$inferInsert;
export type Order = typeof orders.$inferSelect;
export type NewOrder = typeof orders.$inferInsert;
export type Message = typeof messages.$inferSelect;
export type Review = typeof reviews.$inferSelect;
export type Notification = typeof notifications.$inferSelect;
