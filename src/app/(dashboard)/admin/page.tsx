"use client";

import { useState, useEffect } from "react";
import { motion } from "motion/react";
import {
  Users, Package, FileText, DollarSign, TrendingUp,
  ShieldCheck, AlertTriangle, Clock, Loader2, Check, X as XIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/lib/store/auth-store";
import { RevenueChart, OrdersChart, DonutChart, TopProductsChart } from "@/components/dashboard/charts";

interface AdminData {
  stats: {
    totalUsers: number; totalProducts: number; totalCompanies: number;
    activeRFQs: number; totalOrders: number; totalRevenue: number;
    pendingProducts: number; pendingVerifications: number;
  };
  recentUsers: any[];
  recentOrders: any[];
}

export default function AdminDashboardPage() {
  const { user } = useAuthStore();
  const [data, setData] = useState<AdminData | null>(null);
  const [analytics, setAnalytics] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([
      fetch("/api/admin/stats").then((r) => { if (!r.ok) throw new Error("Unauthorized"); return r.json(); }),
      fetch("/api/admin/analytics").then((r) => r.ok ? r.json() : null).catch(() => null),
    ])
      .then(([statsData, analyticsData]) => { setData(statsData); setAnalytics(analyticsData); })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  const stats = data ? [
    { label: "Total Users", value: data.stats.totalUsers, icon: Users, color: "bg-blue-50 text-blue-600" },
    { label: "Total Products", value: data.stats.totalProducts, icon: Package, color: "bg-orange-50 text-orange-600" },
    { label: "Active RFQs", value: data.stats.activeRFQs, icon: FileText, color: "bg-green-50 text-green-600" },
    { label: "Total Revenue", value: `$${data.stats.totalRevenue.toLocaleString()}`, icon: DollarSign, color: "bg-purple-50 text-purple-600" },
  ] : [];

  const actionItems = data ? [
    { label: "Pending Products", count: data.stats.pendingProducts, icon: Clock, color: "text-yellow-600 bg-yellow-50" },
    { label: "Pending Verifications", count: data.stats.pendingVerifications, icon: ShieldCheck, color: "text-blue-600 bg-blue-50" },
    { label: "Total Orders", count: data.stats.totalOrders, icon: TrendingUp, color: "text-green-600 bg-green-50" },
    { label: "Total Companies", count: data.stats.totalCompanies, icon: Users, color: "text-purple-600 bg-purple-50" },
  ] : [];

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="text-center">
          <AlertTriangle className="h-10 w-10 text-red-500 mx-auto mb-3" />
          <p className="font-semibold text-foreground">Access Denied</p>
          <p className="text-sm text-muted-foreground mt-1">Login as admin to view this page</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Admin Dashboard</h1>
        <p className="text-sm text-muted-foreground mt-1">Platform overview and management</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
            className="bg-white rounded-2xl border border-border p-5 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between">
              <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center", stat.color)}>
                <stat.icon className="h-5 w-5" />
              </div>
            </div>
            <div className="mt-3">
              <p className="text-2xl font-bold text-foreground">{stat.value}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{stat.label}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Action Items */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {actionItems.map((item) => (
          <div key={item.label} className="bg-white rounded-xl border border-border p-4 flex items-center gap-3">
            <div className={cn("w-9 h-9 rounded-lg flex items-center justify-center", item.color)}>
              <item.icon className="h-4 w-4" />
            </div>
            <div>
              <p className="text-lg font-bold text-foreground">{item.count}</p>
              <p className="text-xs text-muted-foreground">{item.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      {analytics && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Revenue Trend */}
          <div className="bg-white rounded-2xl border border-border p-5">
            <h2 className="font-semibold text-foreground mb-4">Revenue Trend</h2>
            <RevenueChart data={analytics.revenueData || []} />
          </div>
          {/* Orders Chart */}
          <div className="bg-white rounded-2xl border border-border p-5">
            <h2 className="font-semibold text-foreground mb-4">Monthly Orders</h2>
            <OrdersChart data={analytics.revenueData || []} />
          </div>
        </div>
      )}

      {analytics && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* User Breakdown */}
          <div className="bg-white rounded-2xl border border-border p-5">
            <h2 className="font-semibold text-foreground mb-4">Users by Role</h2>
            <DonutChart data={analytics.userBreakdown || []} label="User Roles" />
          </div>
          {/* Product Breakdown */}
          <div className="bg-white rounded-2xl border border-border p-5">
            <h2 className="font-semibold text-foreground mb-4">Product Status</h2>
            <DonutChart data={analytics.productBreakdown || []} label="Products" />
          </div>
          {/* Top Products */}
          <div className="bg-white rounded-2xl border border-border p-5">
            <h2 className="font-semibold text-foreground mb-4">Top Products</h2>
            <TopProductsChart data={analytics.topProducts || []} />
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Users */}
        <div className="bg-white rounded-2xl border border-border p-5">
          <h2 className="font-semibold text-foreground mb-4">Recent Registrations</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr className="border-b border-border">
                <th className="text-left py-2 px-2 text-muted-foreground font-medium">User</th>
                <th className="text-left py-2 px-2 text-muted-foreground font-medium">Role</th>
                <th className="text-left py-2 px-2 text-muted-foreground font-medium">Company</th>
              </tr></thead>
              <tbody>
                {(data?.recentUsers || []).map((u: any) => (
                  <tr key={u.id} className="border-b border-border/50 hover:bg-muted/30">
                    <td className="py-2.5 px-2">
                      <p className="font-medium">{u.firstName || u.first_name} {u.lastName || u.last_name}</p>
                      <p className="text-xs text-muted-foreground">{u.email}</p>
                    </td>
                    <td className="py-2.5 px-2">
                      <span className={cn("px-2 py-0.5 rounded-full text-xs font-medium capitalize",
                        u.role === "admin" ? "bg-red-50 text-red-700" :
                        u.role === "supplier" ? "bg-blue-50 text-blue-700" : "bg-green-50 text-green-700"
                      )}>{u.role}</span>
                    </td>
                    <td className="py-2.5 px-2 text-muted-foreground">{u.company || "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent Orders */}
        <div className="bg-white rounded-2xl border border-border p-5">
          <h2 className="font-semibold text-foreground mb-4">Recent Orders</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr className="border-b border-border">
                <th className="text-left py-2 px-2 text-muted-foreground font-medium">Order</th>
                <th className="text-left py-2 px-2 text-muted-foreground font-medium">Product</th>
                <th className="text-left py-2 px-2 text-muted-foreground font-medium">Amount</th>
                <th className="text-left py-2 px-2 text-muted-foreground font-medium">Status</th>
              </tr></thead>
              <tbody>
                {(data?.recentOrders || []).map((o: any) => (
                  <tr key={o.id} className="border-b border-border/50 hover:bg-muted/30">
                    <td className="py-2.5 px-2 font-mono text-xs">{o.orderNumber || o.order_number}</td>
                    <td className="py-2.5 px-2 line-clamp-1">{o.productTitle || o.product_title}</td>
                    <td className="py-2.5 px-2 font-medium">${(o.totalAmount || o.total_amount || 0).toLocaleString()}</td>
                    <td className="py-2.5 px-2">
                      <span className={cn("px-2 py-0.5 rounded-full text-xs font-medium",
                        o.status === "delivered" ? "bg-green-50 text-green-700" :
                        o.status === "shipped" ? "bg-blue-50 text-blue-700" : "bg-yellow-50 text-yellow-700"
                      )}>{o.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* System Health */}
      <div className="bg-white rounded-2xl border border-border p-5">
        <h2 className="font-semibold text-foreground mb-4">System Health</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "API Status", value: "Operational", color: "text-green-600" },
            { label: "Database", value: "SQLite WAL", color: "text-green-600" },
            { label: "Uptime", value: "99.9%", color: "text-green-600" },
            { label: "Response Time", value: "< 50ms", color: "text-green-600" },
          ].map((h) => (
            <div key={h.label} className="p-3 bg-muted/30 rounded-xl text-center">
              <div className="flex items-center justify-center gap-1.5 mb-1">
                <div className="w-2 h-2 rounded-full bg-green-500" />
                <span className={cn("text-sm font-semibold", h.color)}>{h.value}</span>
              </div>
              <p className="text-xs text-muted-foreground">{h.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
