"use client";

import { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import { motion } from "motion/react";
import {
  Heart, FileText, ShoppingCart, TrendingUp, Loader2, ArrowUpRight,
  Eye, Package, Search, Plus, Trash2, Download, Truck, CheckCircle2,
  X, DollarSign, ShieldCheck, Settings as SettingsIcon, Lock,
} from "lucide-react";
import { cn, formatConvertedPrice } from "@/lib/utils";
import { useAuthStore } from "@/lib/store/auth-store";
import { useWishlistStore } from "@/lib/store/wishlist-store";
import {
  usePreferencesStore,
  type CurrencyCode,
  type LanguageCode,
} from "@/lib/store/preferences-store";
import { MOCK_ORDERS, MOCK_RFQS, MOCK_PRODUCTS } from "@/lib/mock-data";
import { CURRENCIES, LANGUAGES } from "@/lib/constants";

interface BuyerOrderRow {
  id: string;
  orderNumber: string;
  productTitle: string;
  quantity: number;
  totalAmount: number;
  status: "processing" | "shipped" | "delivered";
  createdAt: string;
  destination: string;
}

interface BuyerRfqRow {
  id: string;
  title: string;
  quantity: number;
  quantityUnit: string;
  targetPrice: number;
  destination: string;
  quoteCount: number;
  status: "open" | "in_progress" | "quoted" | "closed";
  deadline: string;
}

const BUYER_TABS = [
  { id: "overview", label: "Overview" },
  { id: "saved", label: "Saved Products" },
  { id: "rfqs", label: "My RFQs" },
  { id: "orders", label: "Orders & Tracking" },
  { id: "settings", label: "Settings" },
];

function BuyerDashboardContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const activeTab = searchParams.get("tab") || "overview";

  const { user, isAuthenticated, isLoading: authLoading } = useAuthStore();
  const { items: wishlistItems, toggleItem, removeItem, clearWishlist } = useWishlistStore();
  const { currency, language, setCurrency, setLanguage } = usePreferencesStore();

  const [orders, setOrders] = useState<BuyerOrderRow[]>(
    MOCK_ORDERS.map((o) => ({
      id: o.id,
      orderNumber: o.orderNumber,
      productTitle: o.items[0]?.productTitle || "B2B Trade Order",
      quantity: o.items[0]?.quantity || 100,
      totalAmount: o.totalAmount,
      status: o.status === "delivered" ? "delivered" : o.status === "shipped" ? "shipped" : "processing",
      createdAt: o.createdAt,
      destination: `${o.shippingAddress.city}, ${o.shippingAddress.country}`,
    }))
  );

  const [rfqs, setRfqs] = useState<BuyerRfqRow[]>(
    MOCK_RFQS.map((r) => ({
      id: r.id,
      title: r.productName,
      quantity: r.quantity,
      quantityUnit: r.unit,
      targetPrice: r.targetPrice ?? 0,
      destination: r.destinationCountry,
      quoteCount: r.quotationCount,
      status: r.status === "expired" ? "closed" : r.status,
      deadline: r.deadline ?? "Open",
    }))
  );

  const [loading, setLoading] = useState(true);
  const [rfqFilter, setRfqFilter] = useState("all");
  const [orderFilter, setOrderFilter] = useState("all");
  const [trackingOrder, setTrackingOrder] = useState<BuyerOrderRow | null>(null);
  const [showNewRfqModal, setShowNewRfqModal] = useState(false);

  // New RFQ modal fields
  const [rfqTitle, setRfqTitle] = useState("");
  const [rfqQty, setRfqQty] = useState("1000");
  const [rfqUnit, setRfqUnit] = useState("pieces");
  const [rfqPrice, setRfqPrice] = useState("25");
  const [rfqDest, setRfqDest] = useState("United States");

  // Buyer preferences state
  const [companyName, setCompanyName] = useState("GlobalTech Imports Corp.");
  const [defaultPort, setDefaultPort] = useState("Los Angeles, CA (USLAX)");
  const [notifyQuotes, setNotifyQuotes] = useState(true);
  const [settingsSaved, setSettingsSaved] = useState(false);

  useEffect(() => {
    async function load() {
      const isFreshUser = user?.role === "both";
      if (isFreshUser) {
        setOrders([]);
        setRfqs([]);
      }
      try {
        const [ordersRes, rfqsRes] = await Promise.all([
          fetch("/api/orders").then((r) => (r.ok ? r.json() : null)).catch(() => null),
          fetch("/api/rfqs?limit=10").then((r) => (r.ok ? r.json() : null)).catch(() => null),
        ]);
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
              createdAt: String(o.createdAt || o.created_at || "2026-01-15"),
              destination: String(o.shippingAddress || o.shipping_address || "Verified Port"),
            }))
          );
        }
        if (rfqsRes && Array.isArray(rfqsRes.rfqs)) {
          const userRfqs = isFreshUser
            ? rfqsRes.rfqs.filter((r: Record<string, string>) => (r.buyerId || r.buyer_id) === user?.id)
            : rfqsRes.rfqs;
          if (isFreshUser) {
            setRfqs(
              userRfqs.map((r: Record<string, string | number>) => ({
                id: String(r.id),
                title: String(r.title),
                quantity: Number(r.quantity || 100),
                quantityUnit: String(r.quantityUnit || r.quantity_unit || "pieces"),
                targetPrice: Number(r.targetPrice || r.target_price || 0),
                destination: String(r.destination || "Global"),
                quoteCount: Number(r.quoteCount || r.quote_count || 0),
                status: (r.status as BuyerRfqRow["status"]) || "open",
                deadline: String(r.deadline || "2026-06-30"),
              }))
            );
          } else if (userRfqs.length > 0) {
            setRfqs((prev) => {
              const seen = new Set(prev.map((x) => x.title));
              const mapped = userRfqs
                .filter((r: Record<string, string>) => !seen.has(r.title))
                .map((r: Record<string, string | number>) => ({
                  id: String(r.id),
                  title: String(r.title),
                  quantity: Number(r.quantity || 100),
                  quantityUnit: String(r.quantityUnit || r.quantity_unit || "pieces"),
                  targetPrice: Number(r.targetPrice || r.target_price || 0),
                  destination: String(r.destination || "Global"),
                  quoteCount: Number(r.quoteCount || r.quote_count || 0),
                  status: (r.status as BuyerRfqRow["status"]) || "open",
                  deadline: String(r.deadline || "2026-06-30"),
                }));
              return [...mapped, ...prev];
            });
          }
        }
      } catch {
        // fallback cleanly
      }
      setLoading(false);
    }
    load();
  }, [user?.id, user?.role]);

  const totalSpend = orders.reduce((sum, o) => sum + o.totalAmount, 0);
  const setTab = (tabId: string) => {
    router.push(tabId === "overview" ? "/buyer" : `/buyer?tab=${tabId}`);
  };

  const handlePostRfq = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!rfqTitle.trim()) return;
    const payload = {
      title: rfqTitle.trim(),
      quantity: Number(rfqQty) || 100,
      quantityUnit: rfqUnit,
      targetPrice: Number(rfqPrice) || 10,
      currency: "USD",
      destination: rfqDest,
    };

    try {
      await fetch("/api/rfqs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    } catch {
      // local workspace fallback supported
    }

    setRfqs((prev) => [
      {
        id: `rfq-${Date.now()}`,
        title: payload.title,
        quantity: payload.quantity,
        quantityUnit: payload.quantityUnit,
        targetPrice: payload.targetPrice,
        destination: payload.destination,
        quoteCount: 0,
        status: "open",
        deadline: "2026-04-30",
      },
      ...prev,
    ]);
    setRfqTitle("");
    setShowNewRfqModal(false);
  };

  const handleDownloadInvoice = (order: BuyerOrderRow) => {
    const content = [
      "TRADEVERSE COMMERCIAL INVOICE",
      `Invoice / Order #: ${order.orderNumber}`,
      `Date: ${order.createdAt}`,
      `Buyer: ${companyName}`,
      `Destination: ${order.destination}`,
      `Product: ${order.productTitle}`,
      `Quantity: ${order.quantity}`,
      `Total Amount: $${order.totalAmount.toLocaleString()} USD`,
      `Status: ${order.status.toUpperCase()}`,
    ].join("\n");
    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${order.orderNumber}-invoice.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleLoadSampleWishlist = () => {
    MOCK_PRODUCTS.slice(8, 11).forEach((p) => {
      if (!wishlistItems.some((w) => w.id === p.id)) {
        toggleItem({
          id: p.id,
          slug: p.slug,
          title: p.title,
          priceMin: p.priceMin,
          priceMax: p.priceMax,
          moqUnit: p.moqUnit,
          image: p.images[0],
          companyName: p.company.name,
        });
      }
    });
  };

  if (authLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!isAuthenticated || !user || (user.role !== "buyer" && user.role !== "both" && user.role !== "admin")) {
    return (
      <div className="max-w-md mx-auto my-16 bg-white rounded-2xl border border-border p-8 text-center shadow-sm space-y-4">
        <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto">
          <Lock className="h-6 w-6" />
        </div>
        <h1 className="text-xl font-bold text-foreground">Buyer Sign-In Required</h1>
        <p className="text-sm text-muted-foreground">
          Sign in with your Buyer account to manage saved products, RFQs, orders, and shipments.
        </p>
        <Link
          href="/login"
          className="inline-flex items-center justify-center px-6 py-2.5 bg-primary hover:bg-primary/90 text-white rounded-xl text-sm font-semibold transition-colors"
        >
          Sign In to Buyer Panel
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Buyer Dashboard</h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            {isAuthenticated && user
              ? `Welcome back, ${user.firstName}! Manage RFQs, saved products & shipments`
              : "Manage sourcing RFQs, saved products, orders & procurement preferences"}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowNewRfqModal(true)}
            className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors flex items-center gap-1.5"
          >
            <Plus className="h-4 w-4" /> Post New RFQ
          </button>
          <Link
            href="/products"
            className="bg-primary hover:bg-primary/90 text-white px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors flex items-center gap-2 shadow-lg shadow-primary/20"
          >
            <Search className="h-4 w-4" /> Find Products
          </Link>
        </div>
      </div>

      {/* Tabs Bar */}
      <div className="flex flex-wrap gap-1.5 bg-white p-1.5 rounded-2xl border border-border">
        {BUYER_TABS.map((t) => (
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

      {/* TAB 1: OVERVIEW */}
      {activeTab === "overview" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: "Saved Products", value: wishlistItems.length, icon: Heart, color: "bg-pink-50 text-pink-600", tab: "saved" },
              { label: "Active RFQs", value: rfqs.filter((r) => r.status !== "closed").length, icon: FileText, color: "bg-blue-50 text-blue-600", tab: "rfqs" },
              { label: "Orders", value: orders.length, icon: ShoppingCart, color: "bg-green-50 text-green-600", tab: "orders" },
              { label: "Total Spend", value: formatConvertedPrice(totalSpend, currency), icon: DollarSign, color: "bg-purple-50 text-purple-600", tab: "orders" },
            ].map((stat, i) => (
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

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl border border-border p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-semibold text-foreground">Recent Orders</h2>
                <button type="button" onClick={() => setTab("orders")} className="text-xs text-primary font-medium flex items-center gap-1">
                  Track All <ArrowUpRight className="h-3 w-3" />
                </button>
              </div>
              {loading ? (
                <div className="flex items-center justify-center py-10">
                  <Loader2 className="h-5 w-5 animate-spin text-primary" />
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border text-xs text-muted-foreground">
                        <th className="text-left py-2 px-2">Order #</th>
                        <th className="text-left py-2 px-2">Product</th>
                        <th className="text-left py-2 px-2">Amount</th>
                        <th className="text-left py-2 px-2">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.slice(0, 5).map((order) => (
                        <tr key={order.id} className="border-b border-border/50 hover:bg-muted/30">
                          <td className="py-2.5 px-2 font-mono text-xs">{order.orderNumber}</td>
                          <td className="py-2.5 px-2 line-clamp-1">{order.productTitle}</td>
                          <td className="py-2.5 px-2 font-medium">{formatConvertedPrice(order.totalAmount, currency)}</td>
                          <td className="py-2.5 px-2">
                            <span className={cn("px-2 py-0.5 rounded-full text-xs font-medium capitalize",
                              order.status === "delivered" ? "bg-green-50 text-green-700" :
                              order.status === "shipped" ? "bg-blue-50 text-blue-700" : "bg-yellow-50 text-yellow-700"
                            )}>
                              {order.status}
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
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-semibold text-foreground">Your RFQs</h2>
                <button type="button" onClick={() => setTab("rfqs")} className="text-xs text-primary font-medium flex items-center gap-1">
                  Manage RFQs <ArrowUpRight className="h-3 w-3" />
                </button>
              </div>
              <div className="space-y-3">
                {rfqs.slice(0, 4).map((rfq) => (
                  <div key={rfq.id} className="p-3 bg-muted/30 rounded-xl hover:bg-muted/50 transition-colors">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-medium text-foreground text-sm line-clamp-1">{rfq.title}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          {rfq.quantity.toLocaleString()} {rfq.quantityUnit} • {rfq.destination}
                        </p>
                      </div>
                      <span className="px-2 py-0.5 rounded-full text-xs font-medium shrink-0 bg-blue-50 text-blue-700">
                        {rfq.quoteCount} quotes
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-border p-5">
            <h2 className="font-semibold text-foreground mb-4">Quick Actions</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                { label: "Browse Products", icon: Search, href: "/products", color: "bg-blue-50 text-blue-600" },
                { label: "Find Suppliers", icon: Eye, href: "/suppliers", color: "bg-orange-50 text-orange-600" },
                { label: "RFQ Marketplace", icon: FileText, href: "/rfq-marketplace", color: "bg-green-50 text-green-600" },
                { label: "Trade Services", icon: ShieldCheck, href: "/trade-services", color: "bg-purple-50 text-purple-600" },
              ].map((action) => (
                <Link
                  key={action.label}
                  href={action.href}
                  className="flex items-center gap-3 p-4 rounded-xl border border-border hover:shadow-md hover:border-primary/20 transition-all"
                >
                  <div className={cn("w-9 h-9 rounded-lg flex items-center justify-center", action.color)}>
                    <action.icon className="h-4 w-4" />
                  </div>
                  <span className="text-sm font-medium text-foreground">{action.label}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: SAVED PRODUCTS (WISHLIST) */}
      {activeTab === "saved" && (
        <div className="bg-white rounded-2xl border border-border p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-semibold text-foreground">Saved Products &amp; Sourcing Shortlist ({wishlistItems.length})</h2>
              <p className="text-xs text-muted-foreground mt-0.5">Synced live with your header Wishlist drawer</p>
            </div>
            {wishlistItems.length > 0 && (
              <button
                type="button"
                onClick={clearWishlist}
                className="text-xs font-semibold text-red-600 hover:underline flex items-center gap-1"
              >
                <Trash2 className="h-3.5 w-3.5" /> Clear Wishlist
              </button>
            )}
          </div>

          {wishlistItems.length === 0 ? (
            <div className="text-center py-12 space-y-3 border border-dashed border-border rounded-2xl">
              <Heart className="h-10 w-10 text-pink-300 mx-auto" />
              <p className="font-semibold text-foreground">Your sourcing shortlist is empty</p>
              <p className="text-xs text-muted-foreground max-w-md mx-auto">
                Tap the heart icon on any product card to save suppliers for side-by-side comparison, or load sample products to preview.
              </p>
              <div className="flex justify-center gap-2 pt-2">
                <button
                  type="button"
                  onClick={handleLoadSampleWishlist}
                  className="px-4 py-2 bg-primary text-white rounded-xl text-xs font-semibold"
                >
                  Load Sample Saved Items
                </button>
                <Link
                  href="/products"
                  className="px-4 py-2 border border-border rounded-xl text-xs font-semibold hover:bg-muted"
                >
                  Browse Catalog
                </Link>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {wishlistItems.map((item) => (
                <div key={item.id} className="border border-border rounded-xl p-4 flex gap-3.5 items-center">
                  <div className="w-16 h-16 rounded-lg bg-muted overflow-hidden shrink-0 flex items-center justify-center">
                    {item.image ? (
                      <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                    ) : (
                      <Package className="h-6 w-6 text-muted-foreground" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <Link href={`/products/${item.slug}`} className="text-sm font-semibold text-foreground hover:text-primary line-clamp-1">
                      {item.title}
                    </Link>
                    <p className="text-xs text-muted-foreground truncate">{item.companyName}</p>
                    <p className="text-xs font-bold text-primary mt-1">
                      {formatConvertedPrice(item.priceMin, currency)} – {formatConvertedPrice(item.priceMax, currency)} / {item.moqUnit}
                    </p>
                  </div>
                  <button
                    type="button"
                    aria-label={`Remove ${item.title}`}
                    onClick={() => removeItem(item.id)}
                    className="p-2 text-muted-foreground hover:text-red-600 rounded-lg hover:bg-red-50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 3: MY RFQS */}
      {activeTab === "rfqs" && (
        <div className="bg-white rounded-2xl border border-border p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-semibold text-foreground">Request for Quotations ({rfqs.length})</h2>
            <div className="flex items-center gap-2">
              <select
                value={rfqFilter}
                onChange={(e) => setRfqFilter(e.target.value)}
                className="px-3 py-1.5 border border-border rounded-lg text-xs bg-white"
              >
                <option value="all">All Statuses</option>
                <option value="open">Open</option>
                <option value="in_progress">In Progress</option>
                <option value="quoted">Quoted</option>
                <option value="closed">Closed</option>
              </select>
              <button
                type="button"
                onClick={() => setShowNewRfqModal(true)}
                className="px-3 py-1.5 bg-orange-500 hover:bg-orange-600 text-white rounded-lg text-xs font-semibold flex items-center gap-1"
              >
                <Plus className="h-3.5 w-3.5" /> New RFQ
              </button>
            </div>
          </div>

          <div className="space-y-3">
            {rfqs
              .filter((r) => rfqFilter === "all" || r.status === rfqFilter)
              .map((rfq) => (
                <div key={rfq.id} className="p-4 border border-border rounded-xl flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold text-foreground text-sm">{rfq.title}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Qty: <strong>{rfq.quantity.toLocaleString()} {rfq.quantityUnit}</strong> · Target:{" "}
                      <strong>${rfq.targetPrice}</strong> · Dest: {rfq.destination} · Deadline: {rfq.deadline}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700">
                      {rfq.quoteCount} Quotes
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setRfqs((prev) =>
                          prev.map((row) =>
                            row.id === rfq.id
                              ? { ...row, status: row.status === "closed" ? "open" : "closed" }
                              : row
                          )
                        )
                      }
                      className="px-3 py-1 border border-border rounded-lg text-xs font-medium hover:bg-muted"
                    >
                      {rfq.status === "closed" ? "Reopen" : "Close RFQ"}
                    </button>
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}

      {/* TAB 4: ORDERS & TRACKING */}
      {activeTab === "orders" && (
        <div className="bg-white rounded-2xl border border-border p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-semibold text-foreground">Purchase Orders &amp; Shipment Tracking ({orders.length})</h2>
            <select
              value={orderFilter}
              onChange={(e) => setOrderFilter(e.target.value)}
              className="px-3 py-1.5 border border-border rounded-lg text-xs bg-white"
            >
              <option value="all">All Orders</option>
              <option value="processing">Processing</option>
              <option value="shipped">Shipped</option>
              <option value="delivered">Delivered</option>
            </select>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-xs text-muted-foreground">
                  <th className="text-left py-2.5 px-2">Order #</th>
                  <th className="text-left py-2.5 px-2">Product</th>
                  <th className="text-left py-2.5 px-2">Destination</th>
                  <th className="text-left py-2.5 px-2">Total</th>
                  <th className="text-left py-2.5 px-2">Status</th>
                  <th className="text-right py-2.5 px-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {orders
                  .filter((o) => orderFilter === "all" || o.status === orderFilter)
                  .map((order) => (
                    <tr key={order.id} className="border-b border-border/50">
                      <td className="py-3 px-2 font-mono text-xs">{order.orderNumber}</td>
                      <td className="py-3 px-2 font-medium">{order.productTitle}</td>
                      <td className="py-3 px-2 text-xs text-muted-foreground">{order.destination}</td>
                      <td className="py-3 px-2 font-semibold">{formatConvertedPrice(order.totalAmount, currency)}</td>
                      <td className="py-3 px-2">
                        <span className={cn("px-2 py-0.5 rounded-full text-xs font-medium capitalize",
                          order.status === "delivered" ? "bg-green-50 text-green-700" :
                          order.status === "shipped" ? "bg-blue-50 text-blue-700" : "bg-yellow-50 text-yellow-700"
                        )}>
                          {order.status}
                        </span>
                      </td>
                      <td className="py-3 px-2 text-right">
                        <div className="inline-flex gap-1.5">
                          <button
                            type="button"
                            onClick={() => setTrackingOrder(order)}
                            className="px-2.5 py-1 border border-border rounded-lg text-xs font-medium hover:bg-muted inline-flex items-center gap-1"
                          >
                            <Truck className="h-3.5 w-3.5 text-primary" /> Track
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDownloadInvoice(order)}
                            className="px-2.5 py-1 border border-border rounded-lg text-xs font-medium hover:bg-muted inline-flex items-center gap-1"
                          >
                            <Download className="h-3.5 w-3.5" /> Invoice
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 5: BUYER SETTINGS */}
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
            <h2 className="text-lg font-bold text-foreground">Buyer Procurement Preferences</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-foreground mb-1">Company Name</label>
              <input
                type="text"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                className="w-full px-3 py-2 border border-border rounded-xl text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-foreground mb-1">Default Receiving Port</label>
              <input
                type="text"
                value={defaultPort}
                onChange={(e) => setDefaultPort(e.target.value)}
                className="w-full px-3 py-2 border border-border rounded-xl text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-foreground mb-1">Display Currency</label>
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
                className="w-full px-3 py-2 border border-border rounded-xl text-sm bg-white"
              >
                {CURRENCIES.map((c) => (
                  <option key={c.code} value={c.code}>{c.symbol} {c.code} — {c.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-foreground mb-1">Language</label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value as LanguageCode)}
                className="w-full px-3 py-2 border border-border rounded-xl text-sm bg-white"
              >
                {LANGUAGES.map((l) => (
                  <option key={l.code} value={l.code}>{l.flag} {l.name}</option>
                ))}
              </select>
            </div>
          </div>

          <label className="flex items-center justify-between pt-2 border-t border-border cursor-pointer">
            <span className="text-sm text-foreground">Email &amp; SMS alerts when suppliers quote my RFQs</span>
            <input
              type="checkbox"
              checked={notifyQuotes}
              onChange={(e) => setNotifyQuotes(e.target.checked)}
              className="w-4 h-4 rounded border-border text-primary"
            />
          </label>

          <div className="flex items-center gap-3">
            <button type="submit" className="px-5 py-2.5 bg-primary text-white rounded-xl text-sm font-semibold">
              Save Preferences
            </button>
            {settingsSaved && (
              <span className="text-xs font-semibold text-green-600 flex items-center gap-1">
                <CheckCircle2 className="h-4 w-4" /> Preferences saved!
              </span>
            )}
          </div>
        </form>
      )}

      {/* Order Tracking Modal */}
      {trackingOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/50" onClick={() => setTrackingOrder(null)} />
          <div className="relative z-10 bg-white rounded-2xl border border-border shadow-2xl w-full max-w-md p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-bold text-foreground">Shipment Milestones</h3>
                <p className="text-xs text-muted-foreground font-mono">{trackingOrder.orderNumber}</p>
              </div>
              <button type="button" onClick={() => setTrackingOrder(null)} className="p-1">
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="space-y-3 pt-2">
              {[
                { label: "Order Confirmed & Escrow Funded", done: true },
                { label: "Factory Production & PSI Inspection", done: true },
                { label: "Ocean / Air Freight Dispatched", done: trackingOrder.status === "shipped" || trackingOrder.status === "delivered" },
                { label: `Delivered to ${trackingOrder.destination}`, done: trackingOrder.status === "delivered" },
              ].map((step) => (
                <div key={step.label} className="flex items-center gap-3 text-sm">
                  <div className={cn("w-5 h-5 rounded-full flex items-center justify-center shrink-0",
                    step.done ? "bg-green-100 text-green-600" : "bg-muted text-muted-foreground"
                  )}>
                    <CheckCircle2 className="h-3.5 w-3.5" />
                  </div>
                  <span className={step.done ? "text-foreground font-medium" : "text-muted-foreground"}>
                    {step.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Post New RFQ Modal */}
      {showNewRfqModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/50" onClick={() => setShowNewRfqModal(false)} />
          <form
            onSubmit={handlePostRfq}
            className="relative z-10 bg-white rounded-2xl border border-border shadow-2xl w-full max-w-md p-6 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-foreground">Post Sourcing RFQ</h3>
              <button type="button" onClick={() => setShowNewRfqModal(false)} className="p-1">
                <X className="h-4 w-4" />
              </button>
            </div>
            <input
              required
              type="text"
              placeholder="Product needed (e.g. 550W Solar Panels)"
              value={rfqTitle}
              onChange={(e) => setRfqTitle(e.target.value)}
              className="w-full px-3 py-2.5 border border-border rounded-xl text-sm"
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                required
                type="number"
                placeholder="Quantity"
                value={rfqQty}
                onChange={(e) => setRfqQty(e.target.value)}
                className="px-3 py-2.5 border border-border rounded-xl text-sm"
              />
              <input
                required
                type="text"
                placeholder="Unit (pieces, kg)"
                value={rfqUnit}
                onChange={(e) => setRfqUnit(e.target.value)}
                className="px-3 py-2.5 border border-border rounded-xl text-sm"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <input
                required
                type="number"
                placeholder="Target Price ($)"
                value={rfqPrice}
                onChange={(e) => setRfqPrice(e.target.value)}
                className="px-3 py-2.5 border border-border rounded-xl text-sm"
              />
              <input
                required
                type="text"
                placeholder="Destination Country"
                value={rfqDest}
                onChange={(e) => setRfqDest(e.target.value)}
                className="px-3 py-2.5 border border-border rounded-xl text-sm"
              />
            </div>
            <button type="submit" className="w-full py-2.5 bg-orange-500 hover:bg-orange-600 text-white rounded-xl text-sm font-semibold">
              Publish RFQ to Suppliers
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

export default function BuyerDashboardPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-sm text-muted-foreground">Loading buyer workspace...</div>}>
      <BuyerDashboardContent />
    </Suspense>
  );
}
