/* ============================================
   TradeVerse — TypeScript Type Definitions
   ============================================ */

// ---- User & Auth ----
export type UserRole = "guest" | "buyer" | "supplier" | "both" | "premium_supplier" | "admin" | "moderator" | "support";

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  avatarUrl?: string;
  role: UserRole;
  isVerified: boolean;
  isActive: boolean;
  twoFactorEnabled: boolean;
  preferredLanguage: string;
  preferredCurrency: string;
  createdAt: string;
  updatedAt: string;
}

// ---- Company / Supplier ----
export type VerificationLevel = "unverified" | "basic" | "verified" | "premium" | "gold";

export interface Company {
  id: string;
  userId: string;
  name: string;
  slug: string;
  logoUrl: string;
  bannerUrl?: string;
  description: string;
  country: string;
  countryCode?: string;
  countryFlag: string;
  city?: string;
  yearEstablished: number;
  employeeCount: string;
  annualRevenue?: string;
  businessType?: string;
  categories?: string[];
  incoterms?: string[];
  mainMarkets: string[];
  certifications: string[];
  website?: string;
  responseRate: number;
  responseTime: string;
  isVerified: boolean;
  isPremium: boolean;
  verificationLevel: VerificationLevel;
  rating: number;
  reviewCount: number;
  productCount: number;
  mainProducts: string[];
  factoryPhotos: string[];
  videos: string[];
  createdAt: string;
}

export interface SupplierBadge {
  type: "verified" | "premium" | "gold" | "iso";
  label: string;
  icon: string;
}

// ---- Product ----
export interface Product {
  id: string;
  companyId: string;
  company: CompanyBrief;
  categoryId: string;
  category: CategoryBrief;
  title: string;
  slug: string;
  description: string;
  specifications?: Record<string, string>;
  priceMin: number;
  priceMax: number;
  currency: string;
  moq: number;
  moqUnit: string;
  leadTime: string;
  countryOfOrigin: string;
  countryFlag: string;
  images: string[];
  videos?: string[];
  isActive: boolean;
  viewCount: number;
  inquiryCount: number;
  rating: number;
  reviewCount: number;
  isFeatured: boolean;
  isTrending: boolean;
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

export interface CompanyBrief {
  id: string;
  name: string;
  slug: string;
  logoUrl: string;
  country: string;
  countryFlag: string;
  isVerified: boolean;
  isPremium: boolean;
  verificationLevel: VerificationLevel;
  responseRate: number;
  rating: number;
}

export interface CategoryBrief {
  id: string;
  name: string;
  slug: string;
}

// ---- Category ----
export interface Category {
  id: string;
  parentId?: string;
  name: string;
  slug: string;
  icon: string;
  imageUrl: string;
  productCount: number;
  sortOrder: number;
  children?: Category[];
}

// ---- RFQ ----
export type RFQStatus = "open" | "in_progress" | "quoted" | "closed" | "expired";

export interface RFQ {
  id: string;
  buyerId: string;
  buyer: {
    name: string;
    avatarUrl: string;
    country: string;
    countryFlag: string;
  };
  productName: string;
  description: string;
  quantity: number;
  unit: string;
  destinationCountry: string;
  destinationFlag: string;
  targetPrice?: number;
  currency: string;
  attachments: string[];
  status: RFQStatus;
  quotationCount: number;
  deadline?: string;
  createdAt: string;
}

export interface Quotation {
  id: string;
  rfqId: string;
  companyId: string;
  company: CompanyBrief;
  unitPrice: number;
  totalPrice: number;
  currency: string;
  moq: number;
  leadTime: string;
  notes?: string;
  attachments: string[];
  status: "pending" | "accepted" | "rejected" | "negotiating";
  createdAt: string;
}

// ---- Order ----
export type OrderStatus = "pending" | "confirmed" | "processing" | "shipped" | "delivered" | "cancelled" | "refunded";

export interface Order {
  id: string;
  buyerId: string;
  supplierId: string;
  orderNumber: string;
  items: OrderItem[];
  totalAmount: number;
  currency: string;
  status: OrderStatus;
  shippingAddress: Address;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface OrderItem {
  id: string;
  productId: string;
  productTitle: string;
  productImage: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

export interface Address {
  street: string;
  city: string;
  state: string;
  country: string;
  postalCode: string;
}

// ---- Messaging ----
export type MessageType = "text" | "image" | "file" | "voice" | "system";

export interface Conversation {
  id: string;
  participants: ConversationParticipant[];
  lastMessage?: Message;
  unreadCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface ConversationParticipant {
  userId: string;
  name: string;
  avatarUrl: string;
  isOnline: boolean;
  companyName?: string;
}

export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  content: string;
  type: MessageType;
  attachments?: MessageAttachment[];
  isRead: boolean;
  createdAt: string;
}

export interface MessageAttachment {
  name: string;
  url: string;
  type: string;
  size: number;
}

// ---- Review ----
export interface Review {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  userCountry: string;
  productId?: string;
  companyId?: string;
  rating: number;
  comment: string;
  images?: string[];
  isVerified: boolean;
  createdAt: string;
}

// ---- Blog ----
export type BlogStatus = "draft" | "published" | "archived";

export interface BlogPost {
  id: string;
  authorId: string;
  author: {
    name: string;
    avatarUrl: string;
    role: string;
  };
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  category: string;
  tags: string[];
  status: BlogStatus;
  viewCount: number;
  readTime: number;
  publishedAt: string;
  createdAt: string;
}

// ---- Subscription / Membership ----
export interface MembershipPlan {
  id: string;
  name: string;
  slug: string;
  description: string;
  monthlyPrice: number;
  yearlyPrice: number;
  currency: string;
  features: PlanFeature[];
  productLimit: number;
  inquiryLimit: number;
  isPopular: boolean;
  isActive: boolean;
}

export interface PlanFeature {
  name: string;
  included: boolean;
  limit?: string;
}

export interface Subscription {
  id: string;
  userId: string;
  planId: string;
  plan: MembershipPlan;
  status: "active" | "cancelled" | "expired" | "past_due";
  startDate: string;
  endDate: string;
  paymentProvider: string;
}

// ---- Notification ----
export type NotificationType = "info" | "success" | "warning" | "error";
export type NotificationChannel = "email" | "sms" | "push" | "in_app";

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: NotificationType;
  channel: NotificationChannel;
  isRead: boolean;
  data?: Record<string, unknown>;
  createdAt: string;
}

// ---- Trade Services ----
export interface TradeService {
  id: string;
  title: string;
  slug: string;
  description: string;
  icon: string;
  features: string[];
  image: string;
}

// ---- Country ----
export interface Country {
  id: string;
  name: string;
  code: string;
  flagUrl: string;
  currencyCode: string;
  supplierCount: number;
  productCount: number;
}

// ---- Certificate ----
export interface Certificate {
  id: string;
  companyId: string;
  name: string;
  issuer: string;
  certificateNumber: string;
  documentUrl?: string;
  issuedDate: string;
  expiryDate?: string;
  isVerified: boolean;
}

// ---- Analytics / Dashboard Stats ----
export interface DashboardStats {
  totalProducts: number;
  totalInquiries: number;
  totalOrders: number;
  totalRevenue: number;
  conversionRate: number;
  responseRate: number;
  changePercentage: {
    products: number;
    inquiries: number;
    orders: number;
    revenue: number;
  };
}

export interface ChartDataPoint {
  label: string;
  value: number;
  color?: string;
}

// ---- Testimonial ----
export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  country: string;
  countryFlag: string;
  avatarUrl: string;
  quote: string;
  rating: number;
}

// ---- Success Story ----
export interface SuccessStory {
  id: string;
  title: string;
  company: string;
  country: string;
  image: string;
  excerpt: string;
  stat: string;
  statLabel: string;
}

// ---- Search ----
export interface SearchResult {
  type: "product" | "supplier" | "company";
  id: string;
  title: string;
  subtitle: string;
  image?: string;
  url: string;
}

// ---- Pagination ----
export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  perPage: number;
  totalPages: number;
}

// ---- API Response ----
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// ---- Filter Types ----
export interface ProductFilters {
  category?: string;
  country?: string;
  minPrice?: number;
  maxPrice?: number;
  minMoq?: number;
  maxMoq?: number;
  supplierType?: VerificationLevel;
  verifiedOnly?: boolean;
  minRating?: number;
  shipping?: boolean;
  sortBy?: "newest" | "popular" | "price_asc" | "price_desc" | "rating";
  page?: number;
  perPage?: number;
  search?: string;
}

export interface SupplierFilters {
  country?: string;
  verifiedOnly?: boolean;
  premiumOnly?: boolean;
  minRating?: number;
  minResponseRate?: number;
  industry?: string;
  sortBy?: "newest" | "rating" | "response_rate" | "products";
  page?: number;
  perPage?: number;
  search?: string;
}
