"use client";

import { useState, useEffect } from "react";
import { motion } from "motion/react";
import Link from "next/link";
import {
  Heart, FileText, ShoppingCart, MessageSquare, TrendingUp,
  Loader2, ArrowUpRight, Eye, Package, Search,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/lib/store/auth-store";

export default function BuyerDashboardPage() {
  const { user, isAuthenticated } = useAuthStore();
  const [orders, setOrders] = useState<any[]>([]);
  const [rfqs, setRfqs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const [ordersRes, rfqsRes] = await Promise.all([
          fetch("/api/orders").then((r) => r.json()).catch(() => ({ orders: [] })),
          fetch("/api/rfqs?limit=5").then((r) => r.json()).catch(() => ({ rfqs: [] })),
        ]);
        setOrders(ordersRes.orders || []);
        setRfqs(rfqsRes.rfqs || []);
      } catch { /* ignore */ }
      setLoading(false);
    }
    load();
  }, []);

  const stats = [
    { label: "Saved Products", value: 12, icon: Heart, color: "bg-pink-50 text-pink-600" },
    { label: "Active RFQs", value: rfqs.length, icon: FileText, color: "bg-blue-50 text-blue-600" },
    { label: "Orders", value: orders.length, icon: ShoppingCart, color: "bg-green-50 text-green-600" },
    { label: "Messages", value: 5, icon: MessageSquare, color: "bg-orange-50 text-orange-600" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Buyer Dashboard</h1>
          <p className="text-sm text-muted-foreground mt-1">
            {isAuthenticated && user ? `Welcome back, ${user.firstName}!` : "Manage your sourcing activities"}
          </p>
        </div>
        <Link href="/products" className="bg-primary hover:bg-primary/90 text-white px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors flex items-center gap-2 shadow-lg shadow-primary/20">
          <Search className="h-4 w-4" /> Find Products
        </Link>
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
              <TrendingUp className="h-4 w-4 text-green-500" />
            </div>
            <div className="mt-3">
              <p className="text-2xl font-bold text-foreground">{stat.value}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{stat.label}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Orders */}
        <div className="bg-white rounded-2xl border border-border p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-foreground">Recent Orders</h2>
          </div>
          {loading ? (
            <div className="flex items-center justify-center py-10">
              <Loader2 className="h-5 w-5 animate-spin text-primary" />
            </div>
          ) : orders.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead><tr className="border-b border-border">
                  <th className="text-left py-2 px-2 text-muted-foreground font-medium">Order #</th>
                  <th className="text-left py-2 px-2 text-muted-foreground font-medium">Product</th>
                  <th className="text-left py-2 px-2 text-muted-foreground font-medium">Amount</th>
                  <th className="text-left py-2 px-2 text-muted-foreground font-medium">Status</th>
                </tr></thead>
                <tbody>
                  {orders.slice(0, 5).map((order: any) => (
                    <tr key={order.id} className="border-b border-border/50 hover:bg-muted/30">
                      <td className="py-2.5 px-2 font-mono text-xs">{order.orderNumber || order.order_number}</td>
                      <td className="py-2.5 px-2 line-clamp-1">{order.productTitle || order.product_title}</td>
                      <td className="py-2.5 px-2 font-medium">${(order.totalAmount || order.total_amount || 0).toLocaleString()}</td>
                      <td className="py-2.5 px-2">
                        <span className={cn("px-2 py-0.5 rounded-full text-xs font-medium",
                          order.status === "delivered" ? "bg-green-50 text-green-700" :
                          order.status === "shipped" ? "bg-blue-50 text-blue-700" : "bg-yellow-50 text-yellow-700"
                        )}>{order.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-8">
              <Package className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
              <p className="text-sm text-muted-foreground">No orders yet</p>
              <Link href="/products" className="text-sm text-primary font-medium mt-1 inline-block">Browse Products →</Link>
            </div>
          )}
        </div>

        {/* Recent RFQs */}
        <div className="bg-white rounded-2xl border border-border p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-foreground">Your RFQs</h2>
            <Link href="/rfq-marketplace" className="text-xs text-primary font-medium flex items-center gap-1">
              Post RFQ <ArrowUpRight className="h-3 w-3" />
            </Link>
          </div>
          {loading ? (
            <div className="flex items-center justify-center py-10">
              <Loader2 className="h-5 w-5 animate-spin text-primary" />
            </div>
          ) : rfqs.length > 0 ? (
            <div className="space-y-3">
              {rfqs.slice(0, 5).map((rfq: any) => (
                <div key={rfq.id} className="p-3 bg-muted/30 rounded-xl hover:bg-muted/50 transition-colors">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-medium text-foreground text-sm line-clamp-1">{rfq.title}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{rfq.quantity} {rfq.quantityUnit || rfq.quantity_unit} • {rfq.destination || "Global"}</p>
                    </div>
                    <span className={cn("px-2 py-0.5 rounded-full text-xs font-medium shrink-0",
                      rfq.status === "open" ? "bg-green-50 text-green-700" :
                      rfq.status === "quoted" ? "bg-blue-50 text-blue-700" : "bg-gray-50 text-gray-700"
                    )}>{rfq.quoteCount || rfq.quote_count || 0} quotes</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <FileText className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
              <p className="text-sm text-muted-foreground">No RFQs yet</p>
              <Link href="/rfq-marketplace" className="text-sm text-primary font-medium mt-1 inline-block">Post an RFQ →</Link>
            </div>
          )}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-2xl border border-border p-5">
        <h2 className="font-semibold text-foreground mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { label: "Browse Products", icon: Search, href: "/products", color: "bg-blue-50 text-blue-600" },
            { label: "Find Suppliers", icon: Eye, href: "/suppliers", color: "bg-orange-50 text-orange-600" },
            { label: "Post an RFQ", icon: FileText, href: "/rfq-marketplace", color: "bg-green-50 text-green-600" },
            { label: "Trade Services", icon: Package, href: "/trade-services", color: "bg-purple-50 text-purple-600" },
          ].map((action) => (
            <Link key={action.label} href={action.href} className="flex items-center gap-3 p-4 rounded-xl border border-border hover:shadow-md hover:border-primary/20 transition-all">
              <div className={cn("w-9 h-9 rounded-lg flex items-center justify-center", action.color)}>
                <action.icon className="h-4 w-4" />
              </div>
              <span className="text-sm font-medium text-foreground">{action.label}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
