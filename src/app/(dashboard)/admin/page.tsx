"use client";

import { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import { motion } from "motion/react";
import {
  Users, Package, FileText, DollarSign, TrendingUp, ShieldCheck,
  Clock, Loader2, Check, X as XIcon, Search, Star, Download,
  Headphones, CreditCard, Settings as SettingsIcon, Plus, CheckCircle2,
  AlertCircle, Lock,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/lib/store/auth-store";
import {
  MOCK_COMPANIES, MOCK_PRODUCTS, MOCK_RFQS, MOCK_ORDERS, MOCK_BLOGS,
} from "@/lib/mock-data";
import { MEMBERSHIP_PLANS, CATEGORIES } from "@/lib/constants";
import {
  RevenueChart, OrdersChart, DonutChart, TopProductsChart,
} from "@/components/dashboard/charts";

interface AdminUserRow {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: "admin" | "supplier" | "buyer";
  company: string;
  status: "active" | "suspended";
}

interface AdminOrderRow {
  id: string;
  orderNumber: string;
  productTitle: string;
  totalAmount: number;
  status: "processing" | "shipped" | "delivered";
}

interface AdminAnalytics {
  revenueData: { month: string; revenue: number; orders: number }[];
  userBreakdown: { name: string; value: number; color: string }[];
  productBreakdown: { name: string; value: number; color: string }[];
  rfqBreakdown: { name: string; value: number; color: string }[];
  topProducts: { title: string; views: number; inquiries: number }[];
}

interface SupportTicket {
  id: string;
  subject: string;
  requester: string;
  role: "Buyer" | "Supplier";
  priority: "high" | "medium" | "low";
  status: "open" | "resolved";
  message: string;
  reply?: string;
}

const FALLBACK_ANALYTICS: AdminAnalytics = {
  revenueData: [
    { month: "Jan", revenue: 42500, orders: 14 },
    { month: "Feb", revenue: 51800, orders: 18 },
    { month: "Mar", revenue: 48200, orders: 16 },
    { month: "Apr", revenue: 64900, orders: 23 },
    { month: "May", revenue: 73400, orders: 27 },
    { month: "Jun", revenue: 86200, orders: 31 },
  ],
  userBreakdown: [
    { name: "Buyers", value: 84, color: "#2563EB" },
    { name: "Suppliers", value: 41, color: "#F97316" },
    { name: "Admins", value: 3, color: "#8B5CF6" },
  ],
  productBreakdown: [
    { name: "Active", value: MOCK_PRODUCTS.length, color: "#22C55E" },
    { name: "Pending", value: 4, color: "#F59E0B" },
  ],
  rfqBreakdown: [
    { name: "Open", value: 12, color: "#22C55E" },
    { name: "Quoted", value: 7, color: "#2563EB" },
    { name: "Closed", value: 5, color: "#6B7280" },
  ],
  topProducts: MOCK_PRODUCTS.slice(0, 5).map((p) => ({
    title: p.title,
    views: p.viewCount,
    inquiries: p.inquiryCount,
  })),
};

const INITIAL_USERS: AdminUserRow[] = [
  { id: "u1", firstName: "Wei", lastName: "Zhang", email: "export@shenzhentechpro.com", role: "supplier", company: "Shenzhen TechPro Electronics Co.", status: "active" },
  { id: "u2", firstName: "John", lastName: "Doe", email: "sourcing@globaltechcorp.com", role: "buyer", company: "GlobalTech Corp", status: "active" },
  { id: "u3", firstName: "Sarah", lastName: "Chen", email: "procurement@ecohome.de", role: "buyer", company: "EcoHome Solutions", status: "active" },
  { id: "u4", firstName: "Rajesh", lastName: "Patel", email: "exports@mumbaitextiles.in", role: "supplier", company: "Mumbai Global Textiles Ltd.", status: "active" },
  { id: "u5", firstName: "Hans", lastName: "Mueller", email: "sales@deutschemaschinenbau.de", role: "supplier", company: "Deutsche Maschinenbau GmbH", status: "active" },
];

const INITIAL_TICKETS: SupportTicket[] = [
  {
    id: "TKT-1042",
    subject: "Gold Supplier Certificate Verification — ISO 9001 Upload",
    requester: "Bharat Precision Forge & Valve Ltd.",
    role: "Supplier",
    priority: "high",
    status: "open",
    message: "Submitted updated API 600 and ISO 9001 audit documents for Gold verification badge renewal.",
  },
  {
    id: "TKT-1039",
    subject: "Escrow Milestone Inspection Hold Inquiry — Order TV-2026-001",
    requester: "GlobalTech Corp",
    role: "Buyer",
    priority: "medium",
    status: "open",
    message: "Requesting confirmation of Pre-Shipment Inspection PDF upload before balance wire release.",
  },
  {
    id: "TKT-1031",
    subject: "HS Code Duty Classification Assistance for Composite Panels",
    requester: "Brasil Agro & Timber Exportação S.A.",
    role: "Supplier",
    priority: "low",
    status: "resolved",
    message: "Verified HS 4412.31 FSC marine plywood classification for Rotterdam import clearance.",
    reply: "Approved by customs desk — documentation cleared.",
  },
];

const ADMIN_TABS = [
  { id: "dashboard", label: "Dashboard" },
  { id: "users", label: "Users & KYC" },
  { id: "products", label: "Products" },
  { id: "rfqs", label: "RFQs & Orders" },
  { id: "blog", label: "Blog CMS" },
  { id: "memberships", label: "Memberships" },
  { id: "analytics", label: "Analytics" },
  { id: "support", label: "Support" },
  { id: "settings", label: "Settings" },
];

function AdminDashboardContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const activeTab = searchParams.get("tab") || "dashboard";
  const { user, isAuthenticated, isLoading: authLoading } = useAuthStore();

  const [loading, setLoading] = useState(true);
  const [liveMode, setLiveMode] = useState(false);
  const [analytics, setAnalytics] = useState<AdminAnalytics>(FALLBACK_ANALYTICS);

  // Interactive workspace states
  const [usersList, setUsersList] = useState<AdminUserRow[]>(INITIAL_USERS);
  const [userQuery, setUserQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");

  const [companiesState, setCompaniesState] = useState(() =>
    MOCK_COMPANIES.map((c) => ({
      ...c,
      plan: c.verificationLevel === "gold" ? "Gold" : c.isPremium ? "Premium" : "Silver",
    }))
  );

  const [productsState, setProductsState] = useState(() =>
    MOCK_PRODUCTS.map((p, idx) => ({
      ...p,
      modStatus: idx === 11 ? ("pending" as const) : ("active" as const),
    }))
  );
  const [productQuery, setProductQuery] = useState("");
  const [productCatFilter, setProductCatFilter] = useState("all");

  const [rfqsState, setRfqsState] = useState(MOCK_RFQS);
  const [ordersState, setOrdersState] = useState<AdminOrderRow[]>(
    MOCK_ORDERS.map((o) => ({
      id: o.id,
      orderNumber: o.orderNumber,
      productTitle: o.items[0]?.productTitle || "Industrial Shipment",
      totalAmount: o.totalAmount,
      status: o.status === "delivered" ? "delivered" : o.status === "shipped" ? "shipped" : "processing",
    }))
  );

  const [blogsState, setBlogsState] = useState(MOCK_BLOGS);
  const [newBlogTitle, setNewBlogTitle] = useState("");
  const [newBlogCategory, setNewBlogCategory] = useState("Market Trends");
  const [newBlogExcerpt, setNewBlogExcerpt] = useState("");

  const [tickets, setTickets] = useState<SupportTicket[]>(INITIAL_TICKETS);
  const [ticketReply, setTicketReply] = useState<Record<string, string>>({});

  const [platformSettings, setPlatformSettings] = useState({
    marketplaceName: "TradeVerse",
    commissionPercent: "2.5",
    escrowHoldDays: "7",
    requireKycForSuppliers: true,
    autoApproveGoldProducts: true,
    maintenanceMode: false,
  });
  const [settingsSaved, setSettingsSaved] = useState(false);

  useEffect(() => {
    Promise.all([
      fetch("/api/admin/stats").then((r) => (r.ok ? r.json() : null)).catch(() => null),
      fetch("/api/admin/analytics").then((r) => (r.ok ? r.json() : null)).catch(() => null),
    ])
      .then(([statsData, analyticsData]) => {
        if (statsData) {
          setLiveMode(true);
          if (Array.isArray(statsData.recentUsers) && statsData.recentUsers.length > 0) {
            setUsersList(
              statsData.recentUsers.map((u: Record<string, string>) => ({
                id: u.id,
                firstName: u.firstName || u.first_name || "User",
                lastName: u.lastName || u.last_name || "",
                email: u.email,
                role: (u.role as "admin" | "supplier" | "buyer") || "buyer",
                company: u.company || "—",
                status: "active",
              }))
            );
          }
          if (Array.isArray(statsData.recentOrders) && statsData.recentOrders.length > 0) {
            setOrdersState(
              statsData.recentOrders.map((o: Record<string, string | number>) => ({
                id: String(o.id),
                orderNumber: String(o.orderNumber || o.order_number || "ORD-TV"),
                productTitle: String(o.productTitle || o.product_title || "Order"),
                totalAmount: Number(o.totalAmount || o.total_amount || 0),
                status:
                  o.status === "delivered"
                    ? "delivered"
                    : o.status === "shipped"
                    ? "shipped"
                    : "processing",
              }))
            );
          }
        }
        if (analyticsData && analyticsData.revenueData) {
          setAnalytics(analyticsData);
        }
      })
      .finally(() => setLoading(false));
  }, []);

  const totalRevenue = ordersState.reduce((sum, o) => sum + o.totalAmount, 0);
  const pendingProductsCount = productsState.filter((p) => p.modStatus === "pending").length;
  const pendingVerificationsCount = companiesState.filter((c) => !c.isVerified).length;
  const openRfqsCount = rfqsState.filter((r) => r.status === "open").length;

  const setTab = (tabId: string) => {
    router.push(tabId === "dashboard" ? "/admin" : `/admin?tab=${tabId}`);
  };

  const handleExportCsv = () => {
    const rows = [
      ["OrderNumber", "Product", "AmountUSD", "Status"],
      ...ordersState.map((o) => [o.orderNumber, `"${o.productTitle}"`, String(o.totalAmount), o.status]),
    ];
    const blob = new Blob([rows.map((r) => r.join(",")).join("\n")], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "tradeverse-admin-report.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  if (loading || authLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  const isAdminAuthorized = liveMode || (isAuthenticated && user?.role === "admin");

  if (!isAdminAuthorized) {
    return (
      <div className="max-w-md mx-auto my-16 bg-white rounded-2xl border border-border p-8 text-center shadow-sm space-y-4">
        <div className="w-12 h-12 rounded-2xl bg-red-50 text-red-600 flex items-center justify-center mx-auto">
          <Lock className="h-6 w-6" />
        </div>
        <h1 className="text-xl font-bold text-foreground">Admin Sign-In Required</h1>
        <p className="text-sm text-muted-foreground">
          Please sign in with your Administrator credentials to access platform moderation, KYC approvals, and analytics.
        </p>
        <Link
          href="/login"
          className="inline-flex items-center justify-center px-6 py-2.5 bg-primary hover:bg-primary/90 text-white rounded-xl text-sm font-semibold transition-colors"
        >
          Sign In to Admin Panel
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header + Quick Action */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Admin Control Center</h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Marketplace moderation, supplier verification, revenue analytics &amp; governance
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-border bg-white rounded-xl text-xs font-semibold hover:bg-muted transition-colors"
          >
            <Download className="h-3.5 w-3.5" /> Export CSV
          </button>
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-primary text-white rounded-xl text-xs font-semibold hover:bg-primary/90 transition-colors"
          >
            View Live Catalog
          </Link>
        </div>
      </div>

      {/* Horizontal Tab Pills */}
      <div className="flex flex-wrap gap-1.5 bg-white p-1.5 rounded-2xl border border-border">
        {ADMIN_TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={cn(
              "px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors",
              activeTab === t.id
                ? "bg-primary text-white shadow-sm"
                : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* TAB 1: DASHBOARD OVERVIEW */}
      {activeTab === "dashboard" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: "Platform Users", value: usersList.length, icon: Users, color: "bg-blue-50 text-blue-600" },
              { label: "Listed Products", value: productsState.length, icon: Package, color: "bg-orange-50 text-orange-600" },
              { label: "Open RFQs", value: openRfqsCount, icon: FileText, color: "bg-green-50 text-green-600" },
              { label: "Order Volume", value: `$${totalRevenue.toLocaleString()}`, icon: DollarSign, color: "bg-purple-50 text-purple-600" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                className="bg-white rounded-2xl border border-border p-5 hover:shadow-md transition-shadow"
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
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              { label: "Pending Products", count: pendingProductsCount, icon: Clock, color: "text-yellow-600 bg-yellow-50", tab: "products" },
              { label: "Pending Verifications", count: pendingVerificationsCount, icon: ShieldCheck, color: "text-blue-600 bg-blue-50", tab: "users" },
              { label: "Open Tickets", count: tickets.filter((t) => t.status === "open").length, icon: Headphones, color: "text-rose-600 bg-rose-50", tab: "support" },
              { label: "Verified Suppliers", count: companiesState.filter((c) => c.isVerified).length, icon: Users, color: "text-purple-600 bg-purple-50", tab: "users" },
            ].map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => setTab(item.tab)}
                className="bg-white rounded-xl border border-border p-4 flex items-center gap-3 text-left hover:border-primary/40 hover:shadow-sm transition-all"
              >
                <div className={cn("w-9 h-9 rounded-lg flex items-center justify-center", item.color)}>
                  <item.icon className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-lg font-bold text-foreground">{item.count}</p>
                  <p className="text-xs text-muted-foreground">{item.label}</p>
                </div>
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl border border-border p-5">
              <h2 className="font-semibold text-foreground mb-4">Revenue Trend</h2>
              <RevenueChart data={analytics.revenueData} />
            </div>
            <div className="bg-white rounded-2xl border border-border p-5">
              <h2 className="font-semibold text-foreground mb-4">Monthly Orders</h2>
              <OrdersChart data={analytics.revenueData} />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl border border-border p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-semibold text-foreground">Recent Registrations</h2>
                <button type="button" onClick={() => setTab("users")} className="text-xs font-semibold text-primary hover:underline">
                  Manage Users →
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-2 px-2 text-muted-foreground font-medium">User</th>
                      <th className="text-left py-2 px-2 text-muted-foreground font-medium">Role</th>
                      <th className="text-left py-2 px-2 text-muted-foreground font-medium">Company</th>
                    </tr>
                  </thead>
                  <tbody>
                    {usersList.slice(0, 5).map((u) => (
                      <tr key={u.id} className="border-b border-border/50 hover:bg-muted/30">
                        <td className="py-2.5 px-2">
                          <p className="font-medium">{u.firstName} {u.lastName}</p>
                          <p className="text-xs text-muted-foreground">{u.email}</p>
                        </td>
                        <td className="py-2.5 px-2">
                          <span className={cn("px-2 py-0.5 rounded-full text-xs font-medium capitalize",
                            u.role === "admin" ? "bg-red-50 text-red-700" :
                            u.role === "supplier" ? "bg-blue-50 text-blue-700" : "bg-green-50 text-green-700"
                          )}>
                            {u.role}
                          </span>
                        </td>
                        <td className="py-2.5 px-2 text-muted-foreground">{u.company}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-border p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-semibold text-foreground">Recent Orders</h2>
                <button type="button" onClick={() => setTab("rfqs")} className="text-xs font-semibold text-primary hover:underline">
                  Manage Orders →
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-2 px-2 text-muted-foreground font-medium">Order</th>
                      <th className="text-left py-2 px-2 text-muted-foreground font-medium">Product</th>
                      <th className="text-left py-2 px-2 text-muted-foreground font-medium">Amount</th>
                      <th className="text-left py-2 px-2 text-muted-foreground font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {ordersState.map((o) => (
                      <tr key={o.id} className="border-b border-border/50 hover:bg-muted/30">
                        <td className="py-2.5 px-2 font-mono text-xs">{o.orderNumber}</td>
                        <td className="py-2.5 px-2 line-clamp-1">{o.productTitle}</td>
                        <td className="py-2.5 px-2 font-medium">${o.totalAmount.toLocaleString()}</td>
                        <td className="py-2.5 px-2">
                          <span className={cn("px-2 py-0.5 rounded-full text-xs font-medium capitalize",
                            o.status === "delivered" ? "bg-green-50 text-green-700" :
                            o.status === "shipped" ? "bg-blue-50 text-blue-700" : "bg-yellow-50 text-yellow-700"
                          )}>
                            {o.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-border p-5">
            <h2 className="font-semibold text-foreground mb-4">System Health</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: "API Status", value: "Operational" },
                { label: "Database", value: "SQLite WAL" },
                { label: "Uptime", value: "99.9%" },
                { label: "Response Time", value: "< 50ms" },
              ].map((h) => (
                <div key={h.label} className="p-3 bg-muted/30 rounded-xl text-center">
                  <div className="flex items-center justify-center gap-1.5 mb-1">
                    <div className="w-2 h-2 rounded-full bg-green-500" />
                    <span className="text-sm font-semibold text-green-600">{h.value}</span>
                  </div>
                  <p className="text-xs text-muted-foreground">{h.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: USERS & SUPPLIER VERIFICATION */}
      {activeTab === "users" && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-border p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-semibold text-foreground">Platform Users ({usersList.length})</h2>
              <div className="flex flex-wrap gap-2">
                <div className="relative">
                  <Search className="h-3.5 w-3.5 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={userQuery}
                    onChange={(e) => setUserQuery(e.target.value)}
                    placeholder="Search user or company..."
                    className="pl-8 pr-3 py-1.5 border border-border rounded-lg text-xs outline-none focus:border-primary"
                  />
                </div>
                <select
                  value={roleFilter}
                  onChange={(e) => setRoleFilter(e.target.value)}
                  className="px-3 py-1.5 border border-border rounded-lg text-xs bg-white outline-none"
                >
                  <option value="all">All Roles</option>
                  <option value="buyer">Buyers</option>
                  <option value="supplier">Suppliers</option>
                  <option value="admin">Admins</option>
                </select>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border text-xs text-muted-foreground">
                    <th className="text-left py-2 px-2">Name / Email</th>
                    <th className="text-left py-2 px-2">Role</th>
                    <th className="text-left py-2 px-2">Company</th>
                    <th className="text-left py-2 px-2">Account Status</th>
                    <th className="text-right py-2 px-2">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {usersList
                    .filter((u) => {
                      const q = userQuery.toLowerCase();
                      const matchText =
                        !q ||
                        u.firstName.toLowerCase().includes(q) ||
                        u.lastName.toLowerCase().includes(q) ||
                        u.email.toLowerCase().includes(q) ||
                        u.company.toLowerCase().includes(q);
                      const matchRole = roleFilter === "all" || u.role === roleFilter;
                      return matchText && matchRole;
                    })
                    .map((u) => (
                      <tr key={u.id} className="border-b border-border/50">
                        <td className="py-2.5 px-2">
                          <p className="font-medium">{u.firstName} {u.lastName}</p>
                          <p className="text-xs text-muted-foreground">{u.email}</p>
                        </td>
                        <td className="py-2.5 px-2 capitalize text-xs font-semibold">{u.role}</td>
                        <td className="py-2.5 px-2 text-xs text-muted-foreground">{u.company}</td>
                        <td className="py-2.5 px-2">
                          <span className={cn("px-2 py-0.5 rounded-full text-xs font-medium capitalize",
                            u.status === "active" ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"
                          )}>
                            {u.status}
                          </span>
                        </td>
                        <td className="py-2.5 px-2 text-right">
                          <button
                            type="button"
                            onClick={() =>
                              setUsersList((prev) =>
                                prev.map((row) =>
                                  row.id === u.id
                                    ? { ...row, status: row.status === "active" ? "suspended" : "active" }
                                    : row
                                )
                              )
                            }
                            className="px-2.5 py-1 border border-border rounded-lg text-xs font-medium hover:bg-muted"
                          >
                            {u.status === "active" ? "Suspend" : "Activate"}
                          </button>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-border p-5 space-y-4">
            <h2 className="font-semibold text-foreground">Supplier KYC &amp; Verification Directory ({companiesState.length})</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border text-xs text-muted-foreground">
                    <th className="text-left py-2 px-2">Supplier</th>
                    <th className="text-left py-2 px-2">Location</th>
                    <th className="text-left py-2 px-2">Badge Tier</th>
                    <th className="text-left py-2 px-2">Verified</th>
                    <th className="text-right py-2 px-2">Moderation</th>
                  </tr>
                </thead>
                <tbody>
                  {companiesState.map((c) => (
                    <tr key={c.id} className="border-b border-border/50">
                      <td className="py-2.5 px-2 font-medium">{c.name}</td>
                      <td className="py-2.5 px-2 text-xs text-muted-foreground">{c.countryFlag} {c.city}, {c.country}</td>
                      <td className="py-2.5 px-2">
                        <select
                          aria-label={`Tier for ${c.name}`}
                          value={c.verificationLevel}
                          onChange={(e) =>
                            setCompaniesState((prev) =>
                              prev.map((row) =>
                                row.id === c.id
                                  ? {
                                      ...row,
                                      verificationLevel: e.target.value as "verified" | "premium" | "gold",
                                    }
                                  : row
                              )
                            )
                          }
                          className="border border-border rounded-lg px-2 py-1 text-xs bg-white capitalize"
                        >
                          <option value="verified">Verified</option>
                          <option value="premium">Premium</option>
                          <option value="gold">Gold</option>
                        </select>
                      </td>
                      <td className="py-2.5 px-2">
                        <span className={cn("px-2 py-0.5 rounded-full text-xs font-medium",
                          c.isVerified ? "bg-blue-50 text-blue-700" : "bg-yellow-50 text-yellow-700"
                        )}>
                          {c.isVerified ? "Verified ✓" : "Pending"}
                        </span>
                      </td>
                      <td className="py-2.5 px-2 text-right">
                        <button
                          type="button"
                          onClick={() =>
                            setCompaniesState((prev) =>
                              prev.map((row) =>
                                row.id === c.id ? { ...row, isVerified: !row.isVerified } : row
                              )
                            )
                          }
                          className="px-2.5 py-1 border border-border rounded-lg text-xs font-medium hover:bg-muted"
                        >
                          {c.isVerified ? "Revoke" : "Approve KYC"}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: PRODUCT MODERATION */}
      {activeTab === "products" && (
        <div className="bg-white rounded-2xl border border-border p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-semibold text-foreground">Product Moderation Queue ({productsState.length})</h2>
            <div className="flex flex-wrap gap-2">
              <div className="relative">
                <Search className="h-3.5 w-3.5 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={productQuery}
                  onChange={(e) => setProductQuery(e.target.value)}
                  placeholder="Filter products..."
                  className="pl-8 pr-3 py-1.5 border border-border rounded-lg text-xs outline-none focus:border-primary"
                />
              </div>
              <select
                value={productCatFilter}
                onChange={(e) => setProductCatFilter(e.target.value)}
                className="px-3 py-1.5 border border-border rounded-lg text-xs bg-white outline-none"
              >
                <option value="all">All Categories</option>
                {CATEGORIES.map((c) => (
                  <option key={c.id} value={c.slug}>{c.name}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-xs text-muted-foreground">
                  <th className="text-left py-2 px-2">Product</th>
                  <th className="text-left py-2 px-2">Category</th>
                  <th className="text-left py-2 px-2">Price Range</th>
                  <th className="text-left py-2 px-2">Featured</th>
                  <th className="text-left py-2 px-2">Status</th>
                  <th className="text-right py-2 px-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {productsState
                  .filter((p) => {
                    const q = productQuery.toLowerCase();
                    const matchQ = !q || p.title.toLowerCase().includes(q) || p.company.name.toLowerCase().includes(q);
                    const matchCat = productCatFilter === "all" || p.category.slug === productCatFilter;
                    return matchQ && matchCat;
                  })
                  .map((p) => (
                    <tr key={p.id} className="border-b border-border/50">
                      <td className="py-2.5 px-2">
                        <p className="font-medium line-clamp-1">{p.title}</p>
                        <p className="text-xs text-muted-foreground">{p.company.name}</p>
                      </td>
                      <td className="py-2.5 px-2 text-xs text-muted-foreground">{p.category.name}</td>
                      <td className="py-2.5 px-2 text-xs font-medium">${p.priceMin} – ${p.priceMax}</td>
                      <td className="py-2.5 px-2">
                        <button
                          type="button"
                          onClick={() =>
                            setProductsState((prev) =>
                              prev.map((row) =>
                                row.id === p.id ? { ...row, isFeatured: !row.isFeatured } : row
                              )
                            )
                          }
                          className={cn(
                            "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium",
                            p.isFeatured ? "bg-amber-50 text-amber-700" : "bg-muted text-muted-foreground"
                          )}
                        >
                          <Star className={cn("h-3 w-3", p.isFeatured && "fill-amber-400 text-amber-400")} />
                          {p.isFeatured ? "Featured" : "Standard"}
                        </button>
                      </td>
                      <td className="py-2.5 px-2">
                        <span className={cn("px-2 py-0.5 rounded-full text-xs font-medium capitalize",
                          p.modStatus === "active" ? "bg-green-50 text-green-700" : "bg-yellow-50 text-yellow-700"
                        )}>
                          {p.modStatus}
                        </span>
                      </td>
                      <td className="py-2.5 px-2 text-right">
                        <div className="inline-flex gap-1.5">
                          <button
                            type="button"
                            onClick={() =>
                              setProductsState((prev) =>
                                prev.map((row) =>
                                  row.id === p.id
                                    ? { ...row, modStatus: row.modStatus === "active" ? "pending" : "active" }
                                    : row
                                )
                              )
                            }
                            className="p-1.5 rounded-lg border border-border hover:bg-muted"
                            title={p.modStatus === "active" ? "Move to Pending" : "Approve Product"}
                          >
                            {p.modStatus === "active" ? <XIcon className="h-3.5 w-3.5 text-amber-600" /> : <Check className="h-3.5 w-3.5 text-green-600" />}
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

      {/* TAB 4: RFQS & ORDERS OVERSIGHT */}
      {activeTab === "rfqs" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl border border-border p-5 space-y-4">
            <h2 className="font-semibold text-foreground">Marketplace RFQs ({rfqsState.length})</h2>
            <div className="space-y-3">
              {rfqsState.map((rfq) => (
                <div key={rfq.id} className="p-3.5 border border-border rounded-xl flex items-start justify-between gap-3">
                  <div>
                    <p className="font-semibold text-sm text-foreground">{rfq.productName}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {rfq.buyer.name} · {rfq.quantity.toLocaleString()} {rfq.unit} · {rfq.destinationCountry}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className={cn("px-2 py-0.5 rounded-full text-xs font-medium capitalize",
                      rfq.status === "open" ? "bg-green-50 text-green-700" : "bg-blue-50 text-blue-700"
                    )}>
                      {rfq.status.replace("_", " ")}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setRfqsState((prev) =>
                          prev.map((row) =>
                            row.id === rfq.id
                              ? { ...row, status: row.status === "open" ? "closed" : "open" }
                              : row
                          )
                        )
                      }
                      className="px-2.5 py-1 border border-border rounded-lg text-xs font-medium hover:bg-muted"
                    >
                      {rfq.status === "open" ? "Close" : "Reopen"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-border p-5 space-y-4">
            <h2 className="font-semibold text-foreground">Trade Orders &amp; Escrow Status</h2>
            <div className="space-y-3">
              {ordersState.map((o) => (
                <div key={o.id} className="p-3.5 border border-border rounded-xl flex items-center justify-between gap-3">
                  <div>
                    <p className="font-mono text-xs text-muted-foreground">{o.orderNumber}</p>
                    <p className="font-semibold text-sm text-foreground">{o.productTitle}</p>
                    <p className="text-xs font-medium text-primary mt-0.5">${o.totalAmount.toLocaleString()}</p>
                  </div>
                  <select
                    aria-label={`Order status for ${o.orderNumber}`}
                    value={o.status}
                    onChange={(e) =>
                      setOrdersState((prev) =>
                        prev.map((row) =>
                          row.id === o.id
                            ? { ...row, status: e.target.value as AdminOrderRow["status"] }
                            : row
                        )
                      )
                    }
                    className="border border-border rounded-lg px-2.5 py-1.5 text-xs bg-white capitalize"
                  >
                    <option value="processing">Processing</option>
                    <option value="shipped">Shipped</option>
                    <option value="delivered">Delivered</option>
                  </select>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: BLOG CMS */}
      {activeTab === "blog" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white rounded-2xl border border-border p-5 space-y-4">
            <h2 className="font-semibold text-foreground">Published &amp; Draft Articles ({blogsState.length})</h2>
            <div className="space-y-3">
              {blogsState.map((post) => (
                <div key={post.id} className="p-4 border border-border rounded-xl flex items-start justify-between gap-3">
                  <div>
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">
                      {post.category}
                    </span>
                    <h3 className="font-semibold text-sm text-foreground mt-1.5">{post.title}</h3>
                    <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{post.excerpt}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setBlogsState((prev) =>
                        prev.map((b) =>
                          b.id === post.id
                            ? { ...b, status: b.status === "published" ? "draft" : "published" }
                            : b
                        )
                      )
                    }
                    className={cn("px-2.5 py-1 rounded-lg text-xs font-semibold shrink-0 border",
                      post.status === "published"
                        ? "bg-green-50 text-green-700 border-green-200"
                        : "bg-gray-50 text-gray-600 border-border"
                    )}
                  >
                    {post.status === "published" ? "Published" : "Draft"}
                  </button>
                </div>
              ))}
            </div>
          </div>

          <form
            className="bg-white rounded-2xl border border-border p-5 space-y-3 h-fit"
            onSubmit={(e) => {
              e.preventDefault();
              if (!newBlogTitle.trim()) return;
              setBlogsState((prev) => [
                {
                  id: `blog-${prev.length + 1}`,
                  authorId: "admin",
                  author: { name: "Admin Editor", avatarUrl: "", role: "Editorial" },
                  title: newBlogTitle.trim(),
                  slug: newBlogTitle.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-"),
                  excerpt: newBlogExcerpt.trim() || "New B2B trade advisory brief.",
                  content: "",
                  coverImage: "/images/blog/export-opportunities.jpg",
                  category: newBlogCategory,
                  tags: ["B2B", "Trade"],
                  status: "published",
                  viewCount: 1,
                  readTime: 5,
                  publishedAt: "2026-12-13",
                  createdAt: "2026-12-13",
                },
                ...prev,
              ]);
              setNewBlogTitle("");
              setNewBlogExcerpt("");
            }}
          >
            <h2 className="font-semibold text-foreground">Publish New Article</h2>
            <input
              required
              type="text"
              placeholder="Article Headline"
              value={newBlogTitle}
              onChange={(e) => setNewBlogTitle(e.target.value)}
              className="w-full px-3 py-2 border border-border rounded-xl text-sm outline-none focus:border-primary"
            />
            <select
              value={newBlogCategory}
              onChange={(e) => setNewBlogCategory(e.target.value)}
              className="w-full px-3 py-2 border border-border rounded-xl text-sm bg-white outline-none"
            >
              <option value="Market Trends">Market Trends</option>
              <option value="Shipping">Shipping</option>
              <option value="Trade Finance">Trade Finance</option>
              <option value="Export Guides">Export Guides</option>
            </select>
            <textarea
              rows={3}
              placeholder="Short summary..."
              value={newBlogExcerpt}
              onChange={(e) => setNewBlogExcerpt(e.target.value)}
              className="w-full px-3 py-2 border border-border rounded-xl text-sm outline-none focus:border-primary resize-none"
            />
            <button
              type="submit"
              className="w-full py-2.5 bg-primary text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5"
            >
              <Plus className="h-4 w-4" /> Publish Article
            </button>
          </form>
        </div>
      )}

      {/* TAB 6: MEMBERSHIPS */}
      {activeTab === "memberships" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {MEMBERSHIP_PLANS.map((plan) => (
              <div key={plan.id} className="bg-white rounded-2xl border border-border p-5">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-bold text-foreground">{plan.name}</h3>
                  <CreditCard className="h-4 w-4 text-primary" />
                </div>
                <p className="text-2xl font-extrabold text-primary">${plan.monthlyPrice}<span className="text-xs font-normal text-muted-foreground">/mo</span></p>
                <p className="text-xs text-muted-foreground mt-1">{plan.description}</p>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-2xl border border-border p-5">
            <h2 className="font-semibold text-foreground mb-4">Company Subscription Assignments</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border text-xs text-muted-foreground">
                    <th className="text-left py-2 px-2">Company</th>
                    <th className="text-left py-2 px-2">Country</th>
                    <th className="text-left py-2 px-2">Active Plan</th>
                  </tr>
                </thead>
                <tbody>
                  {companiesState.map((c) => (
                    <tr key={c.id} className="border-b border-border/50">
                      <td className="py-2.5 px-2 font-medium">{c.name}</td>
                      <td className="py-2.5 px-2 text-xs text-muted-foreground">{c.countryFlag} {c.country}</td>
                      <td className="py-2.5 px-2">
                        <select
                          aria-label={`Membership plan for ${c.name}`}
                          value={c.plan}
                          onChange={(e) =>
                            setCompaniesState((prev) =>
                              prev.map((row) =>
                                row.id === c.id ? { ...row, plan: e.target.value } : row
                              )
                            )
                          }
                          className="border border-border rounded-lg px-2.5 py-1 text-xs bg-white"
                        >
                          {MEMBERSHIP_PLANS.map((p) => (
                            <option key={p.id} value={p.name}>{p.name} (${p.monthlyPrice}/mo)</option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 7: FULL ANALYTICS */}
      {activeTab === "analytics" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl border border-border p-5">
              <h2 className="font-semibold text-foreground mb-4">Revenue Trend</h2>
              <RevenueChart data={analytics.revenueData} />
            </div>
            <div className="bg-white rounded-2xl border border-border p-5">
              <h2 className="font-semibold text-foreground mb-4">Monthly Orders</h2>
              <OrdersChart data={analytics.revenueData} />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl border border-border p-5">
              <h2 className="font-semibold text-foreground mb-4">Users by Role</h2>
              <DonutChart data={analytics.userBreakdown} label="User Roles" />
            </div>
            <div className="bg-white rounded-2xl border border-border p-5">
              <h2 className="font-semibold text-foreground mb-4">Product Status</h2>
              <DonutChart data={analytics.productBreakdown} label="Products" />
            </div>
            <div className="bg-white rounded-2xl border border-border p-5">
              <h2 className="font-semibold text-foreground mb-4">Top Viewed Products</h2>
              <TopProductsChart data={analytics.topProducts} />
            </div>
          </div>
        </div>
      )}

      {/* TAB 8: SUPPORT & DISPUTES */}
      {activeTab === "support" && (
        <div className="bg-white rounded-2xl border border-border p-5 space-y-4">
          <h2 className="font-semibold text-foreground">Support &amp; Verification Escalations</h2>
          <div className="space-y-4">
            {tickets.map((tkt) => (
              <div key={tkt.id} className="p-4 border border-border rounded-xl space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="font-mono text-xs text-muted-foreground mr-2">{tkt.id}</span>
                    <span className="font-semibold text-sm text-foreground">{tkt.subject}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={cn("px-2 py-0.5 rounded-full text-[11px] font-semibold uppercase",
                      tkt.priority === "high" ? "bg-red-50 text-red-700" :
                      tkt.priority === "medium" ? "bg-amber-50 text-amber-700" : "bg-slate-100 text-slate-700"
                    )}>
                      {tkt.priority}
                    </span>
                    <span className={cn("px-2.5 py-0.5 rounded-full text-xs font-semibold capitalize",
                      tkt.status === "resolved" ? "bg-green-50 text-green-700" : "bg-blue-50 text-blue-700"
                    )}>
                      {tkt.status}
                    </span>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">
                  <strong>{tkt.requester}</strong> ({tkt.role}): {tkt.message}
                </p>
                {tkt.reply && (
                  <div className="p-2.5 bg-green-50/70 border border-green-200 rounded-lg text-xs text-green-800 flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                    <span><strong>Admin Note:</strong> {tkt.reply}</span>
                  </div>
                )}
                {tkt.status === "open" && (
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Write admin resolution note..."
                      value={ticketReply[tkt.id] || ""}
                      onChange={(e) => setTicketReply((prev) => ({ ...prev, [tkt.id]: e.target.value }))}
                      className="flex-1 px-3 py-1.5 border border-border rounded-lg text-xs outline-none focus:border-primary"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setTickets((prev) =>
                          prev.map((row) =>
                            row.id === tkt.id
                              ? {
                                  ...row,
                                  status: "resolved",
                                  reply: ticketReply[tkt.id]?.trim() || "Verified and resolved by Admin.",
                                }
                              : row
                          )
                        )
                      }
                      className="px-3.5 py-1.5 bg-green-600 hover:bg-green-700 text-white rounded-lg text-xs font-semibold"
                    >
                      Resolve Ticket
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 9: PLATFORM SETTINGS */}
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
            <h2 className="text-lg font-bold text-foreground">Marketplace Governance Settings</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-foreground mb-1">Platform Name</label>
              <input
                type="text"
                value={platformSettings.marketplaceName}
                onChange={(e) => setPlatformSettings((s) => ({ ...s, marketplaceName: e.target.value }))}
                className="w-full px-3 py-2 border border-border rounded-xl text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-foreground mb-1">Escrow Fee (%)</label>
              <input
                type="number"
                step="0.1"
                value={platformSettings.commissionPercent}
                onChange={(e) => setPlatformSettings((s) => ({ ...s, commissionPercent: e.target.value }))}
                className="w-full px-3 py-2 border border-border rounded-xl text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-foreground mb-1">Escrow Hold (Days)</label>
              <input
                type="number"
                value={platformSettings.escrowHoldDays}
                onChange={(e) => setPlatformSettings((s) => ({ ...s, escrowHoldDays: e.target.value }))}
                className="w-full px-3 py-2 border border-border rounded-xl text-sm"
              />
            </div>
          </div>

          <div className="space-y-3 pt-2 border-t border-border">
            {[
              { key: "requireKycForSuppliers" as const, label: "Require KYC Business License before publishing supplier listings" },
              { key: "autoApproveGoldProducts" as const, label: "Fast-track product listings from Gold Verified suppliers" },
              { key: "maintenanceMode" as const, label: "Enable Marketplace Maintenance Banner" },
            ].map((toggle) => (
              <label key={toggle.key} className="flex items-center justify-between gap-3 cursor-pointer">
                <span className="text-sm text-foreground">{toggle.label}</span>
                <input
                  type="checkbox"
                  checked={platformSettings[toggle.key]}
                  onChange={(e) =>
                    setPlatformSettings((s) => ({ ...s, [toggle.key]: e.target.checked }))
                  }
                  className="w-4 h-4 rounded border-border text-primary"
                />
              </label>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button
              type="submit"
              className="px-5 py-2.5 bg-primary hover:bg-primary/90 text-white rounded-xl text-sm font-semibold transition-colors"
            >
              Save Platform Settings
            </button>
            {settingsSaved && (
              <span className="text-xs font-semibold text-green-600 flex items-center gap-1">
                <AlertCircle className="h-3.5 w-3.5" /> Settings saved!
              </span>
            )}
          </div>
        </form>
      )}
    </div>
  );
}

export default function AdminDashboardPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-sm text-muted-foreground">Loading admin workspace...</div>}>
      <AdminDashboardContent />
    </Suspense>
  );
}
