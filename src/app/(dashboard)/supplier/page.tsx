"use client";

import { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import { motion } from "motion/react";
import {
  Package, Users, ShoppingCart, DollarSign, TrendingUp,
  MessageSquare, Star, Eye, Plus, Download,
  X, Loader2, Check, AlertCircle, Send, CheckCircle2, Settings as SettingsIcon, Lock,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/lib/store/auth-store";
import {
  MOCK_PRODUCTS, MOCK_ORDERS, MOCK_RFQS, MOCK_REVIEWS, MOCK_CONVERSATIONS,
} from "@/lib/mock-data";
import { RevenueChart } from "@/components/dashboard/charts";
import { ImageUpload } from "@/components/ui/image-upload";

interface SellerProductRow {
  id: string;
  title: string;
  slug: string;
  categoryName: string;
  priceMin: number;
  priceMax: number;
  moq: number;
  moqUnit: string;
  viewCount: number;
  inquiryCount: number;
  status: "active" | "paused" | "pending";
}

interface SellerOrderRow {
  id: string;
  orderNumber: string;
  productTitle: string;
  quantity: number;
  totalAmount: number;
  status: "processing" | "shipped" | "delivered";
  trackingCode: string;
}

interface SellerLeadRow {
  id: string;
  buyerName: string;
  companyName: string;
  message: string;
  stage: "new" | "quoted" | "negotiating";
  updatedAt: string;
}

const SUPPLIER_TABS = [
  { id: "analytics", label: "Analytics" },
  { id: "products", label: "Products" },
  { id: "leads", label: "Buyer Leads" },
  { id: "rfqs", label: "Open RFQs" },
  { id: "orders", label: "Orders" },
  { id: "reviews", label: "Reviews" },
  { id: "settings", label: "Store Settings" },
];

function SupplierDashboardContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const activeTab = searchParams.get("tab") || "analytics";

  const { user, isAuthenticated, isLoading: authLoading } = useAuthStore();
  const [loading, setLoading] = useState(true);
  const [showAddProduct, setShowAddProduct] = useState(false);

  const [products, setProducts] = useState<SellerProductRow[]>(
    MOCK_PRODUCTS.slice(0, 10).map((p) => ({
      id: p.id,
      title: p.title,
      slug: p.slug,
      categoryName: p.category.name,
      priceMin: p.priceMin,
      priceMax: p.priceMax,
      moq: p.moq,
      moqUnit: p.moqUnit,
      viewCount: p.viewCount,
      inquiryCount: p.inquiryCount,
      status: "active",
    }))
  );
  const [productQuery, setProductQuery] = useState("");

  const [orders, setOrders] = useState<SellerOrderRow[]>(
    MOCK_ORDERS.map((o, idx) => ({
      id: o.id,
      orderNumber: o.orderNumber,
      productTitle: o.items[0]?.productTitle || "Industrial Shipment",
      quantity: o.items[0]?.quantity || 100,
      totalAmount: o.totalAmount,
      status: o.status === "delivered" ? "delivered" : o.status === "shipped" ? "shipped" : "processing",
      trackingCode: idx === 1 ? "MAEU-9842104" : "",
    }))
  );

  const [leads, setLeads] = useState<SellerLeadRow[]>(
    MOCK_CONVERSATIONS.map((c, idx) => ({
      id: c.id,
      buyerName: c.participants[1]?.name || "Procurement Manager",
      companyName: c.participants[1]?.companyName || "Global Buyer LLC",
      message: c.lastMessage?.content || "Requesting quotation",
      stage: idx === 1 ? "quoted" : "new",
      updatedAt: c.updatedAt,
    }))
  );

  const [rfqQuotes, setRfqQuotes] = useState<Record<string, { price: string; leadTime: string }>>({});
  const [quotingRfqId, setQuotingRfqId] = useState<string | null>(null);
  const [quoteUnitPrice, setQuoteUnitPrice] = useState("48");
  const [quoteLeadTime, setQuoteLeadTime] = useState("14-21 days");

  const [reviewsState, setReviewsState] = useState(
    MOCK_REVIEWS.map((r) => ({ ...r, supplierReply: "" }))
  );
  const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({});

  const [storeSettings, setStoreSettings] = useState({
    companyName: "Shenzhen TechPro Electronics Co.",
    responseSla: "Within 2 hours",
    minOrderValue: "$500",
    incoterms: ["FOB", "CIF", "DDP"],
    certifications: "ISO 9001:2015, CE, FCC, RoHS",
  });
  const [settingsSaved, setSettingsSaved] = useState(false);

  useEffect(() => {
    async function load() {
      const isFreshUser = user?.role === "both";
      if (isFreshUser) {
        setProducts([]);
        setOrders([]);
        setLeads([]);
        setReviewsState([]);
        setStoreSettings({
          companyName: "",
          responseSla: "Not configured",
          minOrderValue: "$0",
          incoterms: [],
          certifications: "",
        });
      }
      try {
        const [productsRes, ordersRes] = await Promise.all([
          fetch("/api/products?limit=25").then((r) => (r.ok ? r.json() : null)).catch(() => null),
          fetch("/api/orders").then((r) => (r.ok ? r.json() : null)).catch(() => null),
        ]);
        if (!isFreshUser && productsRes?.products?.length > 0) {
          setProducts((prev) => {
            const seen = new Set(prev.map((x) => x.slug));
            const extra = productsRes.products
              .filter((p: Record<string, string>) => !seen.has(p.slug))
              .map((p: Record<string, string | number>) => ({
                id: String(p.id),
                title: String(p.title),
                slug: String(p.slug),
                categoryName: "Catalog Product",
                priceMin: Number(p.priceMin ?? p.price_min ?? 0),
                priceMax: Number(p.priceMax ?? p.price_max ?? 0),
                moq: Number(p.moq || 1),
                moqUnit: String(p.moqUnit || p.moq_unit || "pieces"),
                viewCount: Number(p.viewCount ?? p.view_count ?? 0),
                inquiryCount: Number(p.inquiryCount ?? p.inquiry_count ?? 0),
                status: (p.status as SellerProductRow["status"]) || "active",
              }));
            return [...extra, ...prev];
          });
        }
        if (ordersRes && Array.isArray(ordersRes.orders)) {
          setOrders(
            ordersRes.orders.map((o: Record<string, string | number>) => ({
              id: String(o.id),
              orderNumber: String(o.orderNumber || o.order_number || "ORD-TV"),
              productTitle: String(o.productTitle || o.product_title || "Order"),
              quantity: Number(o.quantity || 1),
              totalAmount: Number(o.totalAmount || o.total_amount || 0),
              status:
                o.status === "delivered"
                  ? "delivered"
                  : o.status === "shipped"
                  ? "shipped"
                  : "processing",
              trackingCode: "",
            }))
          );
        }
      } catch {
        // fallback cleanly
      }
      setLoading(false);
    }
    load();
  }, [user?.role]);

  const totalRevenue = orders.reduce((sum, o) => sum + o.totalAmount, 0);
  const totalInquiries = products.reduce((sum, p) => sum + p.inquiryCount, 0);
  const setTab = (tabId: string) => {
    router.push(tabId === "analytics" ? "/supplier" : `/supplier?tab=${tabId}`);
  };

  const handleExportReport = () => {
    const csvRows = [
      ["Title", "PriceMin", "PriceMax", "MOQ", "Views", "Inquiries", "Status"],
      ...products.map((p) => [
        `"${p.title}"`,
        String(p.priceMin),
        String(p.priceMax),
        `${p.moq} ${p.moqUnit}`,
        String(p.viewCount),
        String(p.inquiryCount),
        p.status,
      ]),
    ];
    const blob = new Blob([csvRows.map((r) => r.join(",")).join("\n")], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "tradeverse-supplier-catalog.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  const stats = [
    { label: "Total Products", value: products.length, icon: Package, color: "bg-blue-50 text-blue-600", tab: "products" },
    { label: "Inquiries", value: totalInquiries, icon: Users, color: "bg-orange-50 text-orange-600", tab: "leads" },
    { label: "Orders", value: orders.length, icon: ShoppingCart, color: "bg-green-50 text-green-600", tab: "orders" },
    { label: "Revenue", value: `$${totalRevenue.toLocaleString()}`, icon: DollarSign, color: "bg-purple-50 text-purple-600", tab: "analytics" },
  ];

  const isFreshUser = user?.role === "both";
  const performanceMetrics = isFreshUser
    ? [
        { label: "Response Rate", value: "0%", desc: "No inquiries yet" },
        { label: "Seller Rating", value: "—", desc: "0 reviews" },
        { label: "Profile Views", value: "0", desc: "This month" },
        { label: "Conversion Rate", value: "0%", desc: "Inquiry to order" },
      ]
    : [
        { label: "Response Rate", value: "98%", desc: storeSettings.responseSla },
        { label: "Seller Rating", value: "4.9", desc: `Based on ${reviewsState.length} verified reviews` },
        { label: "Profile Views", value: "3,421", desc: "This month" },
        { label: "Conversion Rate", value: "8.4%", desc: "Inquiry to order" },
      ];

  if (authLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!isAuthenticated || !user || (user.role !== "supplier" && user.role !== "both" && user.role !== "admin")) {
    return (
      <div className="max-w-md mx-auto my-16 bg-white rounded-2xl border border-border p-8 text-center shadow-sm space-y-4">
        <div className="w-12 h-12 rounded-2xl bg-orange-50 text-orange-600 flex items-center justify-center mx-auto">
          <Lock className="h-6 w-6" />
        </div>
        <h1 className="text-xl font-bold text-foreground">Supplier Sign-In Required</h1>
        <p className="text-sm text-muted-foreground">
          Sign in with your Seller / Supplier credentials to manage product listings, buyer leads, and export orders.
        </p>
        <Link
          href="/login"
          className="inline-flex items-center justify-center px-6 py-2.5 bg-primary hover:bg-primary/90 text-white rounded-xl text-sm font-semibold transition-colors"
        >
          Sign In to Supplier Panel
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Supplier / Seller Dashboard</h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            {isAuthenticated && user
              ? `Welcome back, ${user.firstName}! Manage your catalog, RFQ quotes & export orders`
              : "Manage product listings, buyer leads, open RFQ quotes & dispatch orders"}
          </p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={handleExportReport}
            className="border border-border bg-white hover:bg-muted px-3.5 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-1.5"
          >
            <Download className="h-4 w-4" /> Export CSV
          </button>
          <button
            type="button"
            onClick={() => setShowAddProduct(true)}
            className="bg-primary hover:bg-primary/90 text-white px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors flex items-center gap-2 shadow-lg shadow-primary/20"
          >
            <Plus className="h-4 w-4" /> Add Product
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-1.5 bg-white p-1.5 rounded-2xl border border-border">
        {SUPPLIER_TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={cn(
              "px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-colors",
              activeTab === t.id
                ? "bg-primary text-white shadow-sm"
                : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* TAB 1: ANALYTICS OVERVIEW */}
      {activeTab === "analytics" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat, i) => (
              <motion.button
                type="button"
                key={stat.label}
                onClick={() => setTab(stat.tab)}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                className="bg-white rounded-2xl border border-border p-5 hover:shadow-md transition-all text-left"
              >
                <div className="flex items-start justify-between">
                  <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center", stat.color)}>
                    <stat.icon className="h-5 w-5" />
                  </div>
                  <TrendingUp className="h-4 w-4 text-green-500" />
                </div>
                <div className="mt-3">
                  <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{stat.label}</p>
                </div>
              </motion.button>
            ))}
          </div>

          <div className="bg-white rounded-2xl border border-border p-5">
            <h2 className="font-semibold text-foreground mb-4">Revenue Overview</h2>
            <RevenueChart
              data={
                isFreshUser
                  ? [
                      { month: "Jan", revenue: 0, orders: 0 },
                      { month: "Feb", revenue: 0, orders: 0 },
                      { month: "Mar", revenue: 0, orders: 0 },
                      { month: "Apr", revenue: 0, orders: 0 },
                      { month: "May", revenue: 0, orders: 0 },
                      { month: "Jun", revenue: totalRevenue, orders: orders.length },
                    ]
                  : [
                      { month: "Jan", revenue: 12400, orders: 8 },
                      { month: "Feb", revenue: 18200, orders: 12 },
                      { month: "Mar", revenue: 15600, orders: 10 },
                      { month: "Apr", revenue: 22800, orders: 15 },
                      { month: "May", revenue: 28400, orders: 19 },
                      { month: "Jun", revenue: totalRevenue || 32100, orders: orders.length || 21 },
                    ]
              }
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-white rounded-2xl border border-border p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-semibold text-foreground">Top Performing Products</h2>
                <button type="button" onClick={() => setTab("products")} className="text-xs font-semibold text-primary hover:underline">
                  Manage All ({products.length}) →
                </button>
              </div>
              {loading ? (
                <div className="flex items-center justify-center py-10">
                  <Loader2 className="h-6 w-6 animate-spin text-primary" />
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border text-xs text-muted-foreground">
                        <th className="text-left py-2.5 px-2">Product</th>
                        <th className="text-left py-2.5 px-2">Price</th>
                        <th className="text-left py-2.5 px-2">Status</th>
                        <th className="text-right py-2.5 px-2">Views</th>
                      </tr>
                    </thead>
                    <tbody>
                      {products.slice(0, 6).map((product) => (
                        <tr key={product.id} className="border-b border-border/50 hover:bg-muted/30">
                          <td className="py-3 px-2">
                            <p className="font-medium text-foreground line-clamp-1">{product.title}</p>
                            <p className="text-xs text-muted-foreground">MOQ: {product.moq} {product.moqUnit}</p>
                          </td>
                          <td className="py-3 px-2 font-medium">${product.priceMin} - ${product.priceMax}</td>
                          <td className="py-3 px-2">
                            <span className={cn("inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium capitalize",
                              product.status === "active" ? "bg-green-50 text-green-700" : "bg-yellow-50 text-yellow-700"
                            )}>
                              {product.status === "active" ? <Check className="h-3 w-3" /> : <AlertCircle className="h-3 w-3" />}
                              {product.status}
                            </span>
                          </td>
                          <td className="py-3 px-2 text-right">
                            <span className="flex items-center justify-end gap-1 text-muted-foreground">
                              <Eye className="h-3.5 w-3.5" /> {product.viewCount}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            <div className="bg-white rounded-2xl border border-border p-5">
              <h2 className="font-semibold text-foreground mb-4">Performance</h2>
              <div className="space-y-3">
                {performanceMetrics.map((m) => (
                  <div key={m.label} className="flex items-center justify-between p-3 bg-muted/30 rounded-xl">
                    <div>
                      <p className="text-sm text-muted-foreground">{m.label}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{m.desc}</p>
                    </div>
                    <p className="text-lg font-bold text-foreground">{m.value}</p>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-3 gap-2 mt-4">
                <button
                  type="button"
                  onClick={() => setShowAddProduct(true)}
                  className="flex flex-col items-center gap-1 p-3 bg-primary/5 rounded-xl hover:bg-primary/10 transition-colors text-primary"
                >
                  <Plus className="h-4 w-4" />
                  <span className="text-xs font-medium">Add</span>
                </button>
                <Link
                  href="/messages"
                  className="flex flex-col items-center gap-1 p-3 bg-muted/50 rounded-xl hover:bg-muted transition-colors text-muted-foreground"
                >
                  <MessageSquare className="h-4 w-4" />
                  <span className="text-xs font-medium">Messages</span>
                </Link>
                <button
                  type="button"
                  onClick={handleExportReport}
                  className="flex flex-col items-center gap-1 p-3 bg-muted/50 rounded-xl hover:bg-muted transition-colors text-muted-foreground"
                >
                  <Download className="h-4 w-4" />
                  <span className="text-xs font-medium">Export</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: PRODUCTS CATALOG MANAGER */}
      {activeTab === "products" && (
        <div className="bg-white rounded-2xl border border-border p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-semibold text-foreground">Your Product Catalog ({products.length})</h2>
            <div className="flex gap-2">
              <input
                type="text"
                value={productQuery}
                onChange={(e) => setProductQuery(e.target.value)}
                placeholder="Search SKU or title..."
                className="px-3 py-1.5 border border-border rounded-lg text-xs outline-none focus:border-primary"
              />
              <button
                type="button"
                onClick={() => setShowAddProduct(true)}
                className="px-3.5 py-1.5 bg-primary text-white rounded-lg text-xs font-semibold flex items-center gap-1"
              >
                <Plus className="h-3.5 w-3.5" /> Add Product
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-xs text-muted-foreground">
                  <th className="text-left py-2.5 px-2">Product</th>
                  <th className="text-left py-2.5 px-2">Category</th>
                  <th className="text-left py-2.5 px-2">Price</th>
                  <th className="text-left py-2.5 px-2">Inquiries</th>
                  <th className="text-left py-2.5 px-2">Status</th>
                  <th className="text-right py-2.5 px-2">Toggle</th>
                </tr>
              </thead>
              <tbody>
                {products
                  .filter((p) => p.title.toLowerCase().includes(productQuery.toLowerCase()))
                  .map((p) => (
                    <tr key={p.id} className="border-b border-border/50">
                      <td className="py-3 px-2 font-medium">{p.title}</td>
                      <td className="py-3 px-2 text-xs text-muted-foreground">{p.categoryName}</td>
                      <td className="py-3 px-2 text-xs font-semibold">${p.priceMin} – ${p.priceMax}</td>
                      <td className="py-3 px-2 text-xs">{p.inquiryCount}</td>
                      <td className="py-3 px-2">
                        <span className={cn("px-2 py-0.5 rounded-full text-xs font-medium capitalize",
                          p.status === "active" ? "bg-green-50 text-green-700" : "bg-gray-100 text-gray-600"
                        )}>
                          {p.status}
                        </span>
                      </td>
                      <td className="py-3 px-2 text-right">
                        <button
                          type="button"
                          onClick={() =>
                            setProducts((prev) =>
                              prev.map((row) =>
                                row.id === p.id
                                  ? { ...row, status: row.status === "active" ? "paused" : "active" }
                                  : row
                              )
                            )
                          }
                          className="px-2.5 py-1 border border-border rounded-lg text-xs font-medium hover:bg-muted"
                        >
                          {p.status === "active" ? "Pause" : "Activate"}
                        </button>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: BUYER LEADS */}
      {activeTab === "leads" && (
        <div className="bg-white rounded-2xl border border-border p-6 space-y-4">
          <h2 className="font-semibold text-foreground">Incoming Buyer Inquiries &amp; Leads ({leads.length})</h2>
          <div className="space-y-3">
            {leads.map((lead) => (
              <div key={lead.id} className="p-4 border border-border rounded-xl flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <p className="font-semibold text-foreground text-sm">{lead.buyerName}</p>
                    <span className="text-xs text-muted-foreground">· {lead.companyName}</span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">{lead.message}</p>
                </div>
                <div className="flex items-center gap-2">
                  <select
                    aria-label={`Lead stage for ${lead.buyerName}`}
                    value={lead.stage}
                    onChange={(e) =>
                      setLeads((prev) =>
                        prev.map((row) =>
                          row.id === lead.id
                            ? { ...row, stage: e.target.value as SellerLeadRow["stage"] }
                            : row
                        )
                      )
                    }
                    className="border border-border rounded-lg px-2.5 py-1.5 text-xs bg-white capitalize"
                  >
                    <option value="new">New Lead</option>
                    <option value="quoted">Quoted</option>
                    <option value="negotiating">Negotiating</option>
                  </select>
                  <Link
                    href="/messages"
                    className="px-3 py-1.5 bg-primary text-white rounded-lg text-xs font-semibold flex items-center gap-1"
                  >
                    <MessageSquare className="h-3.5 w-3.5" /> Reply
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: OPEN RFQS TO QUOTE */}
      {activeTab === "rfqs" && (
        <div className="bg-white rounded-2xl border border-border p-6 space-y-4">
          <h2 className="font-semibold text-foreground">Buyer RFQs Seeking Supplier Quotations</h2>
          <div className="space-y-3">
            {MOCK_RFQS.map((rfq) => {
              const quoted = rfqQuotes[rfq.id];
              return (
                <div key={rfq.id} className="p-4 border border-border rounded-xl space-y-3">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="font-semibold text-foreground text-sm">{rfq.productName}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{rfq.description}</p>
                      <p className="text-xs text-foreground mt-1.5">
                        Qty: <strong>{rfq.quantity.toLocaleString()} {rfq.unit}</strong> · Target:{" "}
                        <strong>${rfq.targetPrice}</strong> · Dest: {rfq.destinationFlag} {rfq.destinationCountry}
                      </p>
                    </div>
                    {quoted ? (
                      <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-green-50 text-green-700 text-xs font-semibold">
                        <CheckCircle2 className="h-3.5 w-3.5" /> Quoted ${quoted.price} ({quoted.leadTime})
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setQuotingRfqId(quotingRfqId === rfq.id ? null : rfq.id)}
                        className="px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5"
                      >
                        <Send className="h-3.5 w-3.5" /> Submit Quote
                      </button>
                    )}
                  </div>

                  {quotingRfqId === rfq.id && !quoted && (
                    <form
                      className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2 border-t border-border"
                      onSubmit={(e) => {
                        e.preventDefault();
                        setRfqQuotes((prev) => ({
                          ...prev,
                          [rfq.id]: { price: quoteUnitPrice, leadTime: quoteLeadTime },
                        }));
                        setQuotingRfqId(null);
                      }}
                    >
                      <input
                        required
                        type="number"
                        step="0.01"
                        placeholder="Unit Price (USD)"
                        value={quoteUnitPrice}
                        onChange={(e) => setQuoteUnitPrice(e.target.value)}
                        className="px-3 py-2 border border-border rounded-lg text-xs"
                      />
                      <input
                        required
                        type="text"
                        placeholder="Lead Time"
                        value={quoteLeadTime}
                        onChange={(e) => setQuoteLeadTime(e.target.value)}
                        className="px-3 py-2 border border-border rounded-lg text-xs"
                      />
                      <button type="submit" className="px-4 py-2 bg-primary text-white rounded-lg text-xs font-semibold">
                        Send Quotation
                      </button>
                    </form>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 5: ORDERS & DISPATCH */}
      {activeTab === "orders" && (
        <div className="bg-white rounded-2xl border border-border p-6 space-y-4">
          <h2 className="font-semibold text-foreground">Order Fulfillment &amp; Tracking ({orders.length})</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-xs text-muted-foreground">
                  <th className="text-left py-2.5 px-2">Order #</th>
                  <th className="text-left py-2.5 px-2">Product</th>
                  <th className="text-left py-2.5 px-2">Qty</th>
                  <th className="text-left py-2.5 px-2">Amount</th>
                  <th className="text-left py-2.5 px-2">Waybill / B/L #</th>
                  <th className="text-left py-2.5 px-2">Fulfillment Status</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id} className="border-b border-border/50">
                    <td className="py-3 px-2 font-mono text-xs">{order.orderNumber}</td>
                    <td className="py-3 px-2 font-medium">{order.productTitle}</td>
                    <td className="py-3 px-2 text-xs">{order.quantity}</td>
                    <td className="py-3 px-2 font-semibold">${order.totalAmount.toLocaleString()}</td>
                    <td className="py-3 px-2">
                      <input
                        type="text"
                        placeholder="Add tracking #"
                        value={order.trackingCode}
                        onChange={(e) =>
                          setOrders((prev) =>
                            prev.map((row) =>
                              row.id === order.id ? { ...row, trackingCode: e.target.value } : row
                            )
                          )
                        }
                        className="px-2.5 py-1 border border-border rounded-lg text-xs w-36"
                      />
                    </td>
                    <td className="py-3 px-2">
                      <select
                        aria-label={`Fulfillment status for ${order.orderNumber}`}
                        value={order.status}
                        onChange={(e) =>
                          setOrders((prev) =>
                            prev.map((row) =>
                              row.id === order.id
                                ? { ...row, status: e.target.value as SellerOrderRow["status"] }
                                : row
                            )
                          )
                        }
                        className="border border-border rounded-lg px-2.5 py-1 text-xs bg-white capitalize"
                      >
                        <option value="processing">Processing</option>
                        <option value="shipped">Shipped</option>
                        <option value="delivered">Delivered</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 6: CUSTOMER REVIEWS */}
      {activeTab === "reviews" && (
        <div className="bg-white rounded-2xl border border-border p-6 space-y-4">
          <h2 className="font-semibold text-foreground">Verified Buyer Reviews ({reviewsState.length})</h2>
          <div className="space-y-4">
            {reviewsState.map((rev) => (
              <div key={rev.id} className="p-4 border border-border rounded-xl space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-sm text-foreground">{rev.userName}</p>
                    <p className="text-xs text-muted-foreground">{rev.userCountry} · {rev.createdAt}</p>
                  </div>
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star
                        key={idx}
                        className={cn("h-4 w-4", idx < rev.rating ? "text-amber-400 fill-amber-400" : "text-gray-200")}
                      />
                    ))}
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">{rev.comment}</p>
                {rev.supplierReply ? (
                  <div className="p-2.5 bg-blue-50 border border-blue-200 rounded-lg text-xs text-blue-900">
                    <strong>Your Reply:</strong> {rev.supplierReply}
                  </div>
                ) : (
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Write thank-you or follow-up reply..."
                      value={replyDrafts[rev.id] || ""}
                      onChange={(e) => setReplyDrafts((prev) => ({ ...prev, [rev.id]: e.target.value }))}
                      className="flex-1 px-3 py-1.5 border border-border rounded-lg text-xs outline-none focus:border-primary"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const text = replyDrafts[rev.id]?.trim();
                        if (!text) return;
                        setReviewsState((prev) =>
                          prev.map((r) => (r.id === rev.id ? { ...r, supplierReply: text } : r))
                        );
                      }}
                      className="px-3.5 py-1.5 bg-primary text-white rounded-lg text-xs font-semibold"
                    >
                      Reply
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 7: STOREFRONT SETTINGS */}
      {activeTab === "settings" && (
        <form
          className="bg-white rounded-2xl border border-border p-6 max-w-2xl space-y-5"
          onSubmit={(e) => {
            e.preventDefault();
            setSettingsSaved(true);
            setTimeout(() => setSettingsSaved(false), 3000);
          }}
        >
          <div className="flex items-center gap-2">
            <SettingsIcon className="h-5 w-5 text-primary" />
            <h2 className="text-lg font-bold text-foreground">Supplier Storefront &amp; Trade Terms</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-foreground mb-1">Company Display Name</label>
              <input
                type="text"
                value={storeSettings.companyName}
                onChange={(e) => setStoreSettings((s) => ({ ...s, companyName: e.target.value }))}
                className="w-full px-3 py-2 border border-border rounded-xl text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-foreground mb-1">Response Time SLA</label>
              <input
                type="text"
                value={storeSettings.responseSla}
                onChange={(e) => setStoreSettings((s) => ({ ...s, responseSla: e.target.value }))}
                className="w-full px-3 py-2 border border-border rounded-xl text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-foreground mb-1">Min Order Value</label>
              <input
                type="text"
                value={storeSettings.minOrderValue}
                onChange={(e) => setStoreSettings((s) => ({ ...s, minOrderValue: e.target.value }))}
                className="w-full px-3 py-2 border border-border rounded-xl text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-foreground mb-1">Factory Certifications</label>
              <input
                type="text"
                value={storeSettings.certifications}
                onChange={(e) => setStoreSettings((s) => ({ ...s, certifications: e.target.value }))}
                className="w-full px-3 py-2 border border-border rounded-xl text-sm"
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button type="submit" className="px-5 py-2.5 bg-primary text-white rounded-xl text-sm font-semibold">
              Save Storefront Settings
            </button>
            {settingsSaved && (
              <span className="text-xs font-semibold text-green-600 flex items-center gap-1">
                <CheckCircle2 className="h-4 w-4" /> Storefront updated!
              </span>
            )}
          </div>
        </form>
      )}

      {/* Add Product Modal */}
      {showAddProduct && (
        <AddProductModal
          onClose={() => setShowAddProduct(false)}
          onCreated={(newProd) => setProducts((prev) => [newProd, ...prev])}
        />
      )}
    </div>
  );
}

function AddProductModal({
  onClose,
  onCreated,
}: {
  onClose: () => void;
  onCreated: (product: SellerProductRow) => void;
}) {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [imageUrl, setImageUrl] = useState("");
  const [form, setForm] = useState({
    title: "",
    description: "",
    priceMin: "",
    priceMax: "",
    moq: "1",
    moqUnit: "pieces",
    leadTime: "7-14 days",
    countryOfOrigin: "India",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: form.title,
          description: form.description,
          priceMin: parseFloat(form.priceMin),
          priceMax: parseFloat(form.priceMax),
          moq: parseInt(form.moq, 10),
          moqUnit: form.moqUnit,
          leadTime: form.leadTime,
          countryOfOrigin: form.countryOfOrigin,
          images: imageUrl ? [imageUrl] : [],
        }),
      });
    } catch {
      // allow workspace preview creation seamlessly
    }

    onCreated({
      id: `prod-${Date.now()}`,
      title: form.title.trim(),
      slug: form.title.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      categoryName: "Industrial Supply",
      priceMin: parseFloat(form.priceMin) || 0,
      priceMax: parseFloat(form.priceMax) || 0,
      moq: parseInt(form.moq, 10) || 1,
      moqUnit: form.moqUnit,
      viewCount: 0,
      inquiryCount: 0,
      status: "active",
    });

    setSuccess(true);
    setLoading(false);
    setTimeout(() => onClose(), 900);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative bg-white rounded-2xl border border-border shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto mx-4"
      >
        <div className="flex items-center justify-between p-5 border-b border-border">
          <h2 className="text-lg font-bold text-foreground">Add New Product</h2>
          <button type="button" onClick={onClose} className="p-1.5 hover:bg-muted rounded-lg">
            <X className="h-4 w-4" />
          </button>
        </div>

        {success ? (
          <div className="p-8 text-center">
            <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-3">
              <Check className="h-6 w-6 text-green-600" />
            </div>
            <p className="font-semibold text-foreground">Product Added!</p>
            <p className="text-sm text-muted-foreground mt-1">Your listing is now visible in your catalog.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-5 space-y-4">
            <div>
              <label className="text-sm font-medium text-foreground">Product Title *</label>
              <input
                type="text"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                required
                className="w-full mt-1.5 px-3 py-2.5 border border-border rounded-xl text-sm outline-none focus:border-primary"
                placeholder="e.g. Industrial IoT Gateway Module"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground">Description</label>
              <textarea
                rows={3}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                className="w-full mt-1.5 px-3 py-2.5 border border-border rounded-xl text-sm outline-none focus:border-primary resize-none"
                placeholder="Describe technical specifications..."
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-sm font-medium text-foreground">Min Price ($) *</label>
                <input
                  type="number"
                  step="0.01"
                  value={form.priceMin}
                  onChange={(e) => setForm({ ...form, priceMin: e.target.value })}
                  required
                  className="w-full mt-1.5 px-3 py-2.5 border border-border rounded-xl text-sm outline-none focus:border-primary"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground">Max Price ($) *</label>
                <input
                  type="number"
                  step="0.01"
                  value={form.priceMax}
                  onChange={(e) => setForm({ ...form, priceMax: e.target.value })}
                  required
                  className="w-full mt-1.5 px-3 py-2.5 border border-border rounded-xl text-sm outline-none focus:border-primary"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-sm font-medium text-foreground">MOQ</label>
                <input
                  type="number"
                  value={form.moq}
                  onChange={(e) => setForm({ ...form, moq: e.target.value })}
                  className="w-full mt-1.5 px-3 py-2.5 border border-border rounded-xl text-sm outline-none focus:border-primary"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground">Lead Time</label>
                <input
                  type="text"
                  value={form.leadTime}
                  onChange={(e) => setForm({ ...form, leadTime: e.target.value })}
                  className="w-full mt-1.5 px-3 py-2.5 border border-border rounded-xl text-sm outline-none focus:border-primary"
                />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-foreground">Country of Origin</label>
              <input
                type="text"
                value={form.countryOfOrigin}
                onChange={(e) => setForm({ ...form, countryOfOrigin: e.target.value })}
                className="w-full mt-1.5 px-3 py-2.5 border border-border rounded-xl text-sm outline-none focus:border-primary"
              />
            </div>
            <div>
              <ImageUpload label="Product Image" onUpload={setImageUrl} currentImage={imageUrl} />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-primary hover:bg-primary/90 text-white rounded-xl font-semibold text-sm transition-colors flex items-center justify-center gap-2 disabled:opacity-70"
            >
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <><Plus className="h-4 w-4" /> Create Product</>}
            </button>
          </form>
        )}
      </motion.div>
    </div>
  );
}

export default function SupplierDashboardPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-sm text-muted-foreground">Loading supplier workspace...</div>}>
      <SupplierDashboardContent />
    </Suspense>
  );
}
