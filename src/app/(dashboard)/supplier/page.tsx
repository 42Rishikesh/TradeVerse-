"use client";

import { useState, useEffect } from "react";
import { motion } from "motion/react";
import Link from "next/link";
import {
  Package, Users, ShoppingCart, DollarSign, TrendingUp,
  MessageSquare, Star, Eye, ArrowUpRight, Plus, Download, FileText,
  X, Loader2, Check, AlertCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/lib/store/auth-store";
import { RevenueChart } from "@/components/dashboard/charts";
import { ImageUpload } from "@/components/ui/image-upload";

interface DashboardData {
  products: any[];
  orders: any[];
  stats: { totalProducts: number; totalOrders: number; totalRevenue: number; totalInquiries: number };
}

export default function SupplierDashboardPage() {
  const { user, isAuthenticated } = useAuthStore();
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [showAddProduct, setShowAddProduct] = useState(false);

  useEffect(() => {
    async function load() {
      try {
        const [productsRes, ordersRes] = await Promise.all([
          fetch("/api/products?limit=50").then((r) => r.json()),
          fetch("/api/orders").then((r) => r.json()).catch(() => ({ orders: [] })),
        ]);
        const products = productsRes.products || [];
        const orders = ordersRes.orders || [];
        setData({
          products,
          orders,
          stats: {
            totalProducts: products.length,
            totalOrders: orders.length,
            totalRevenue: orders.reduce((sum: number, o: any) => sum + (o.totalAmount || o.total_amount || 0), 0),
            totalInquiries: products.reduce((sum: number, p: any) => sum + (p.inquiryCount || p.inquiry_count || 0), 0),
          },
        });
      } catch { /* fallback */ }
      setLoading(false);
    }
    load();
  }, []);

  const stats = [
    { label: "Total Products", value: data?.stats.totalProducts ?? 0, icon: Package, color: "bg-blue-50 text-blue-600" },
    { label: "Inquiries", value: data?.stats.totalInquiries ?? 0, icon: Users, color: "bg-orange-50 text-orange-600" },
    { label: "Orders", value: data?.stats.totalOrders ?? 0, icon: ShoppingCart, color: "bg-green-50 text-green-600" },
    { label: "Revenue", value: `$${(data?.stats.totalRevenue ?? 0).toLocaleString()}`, icon: DollarSign, color: "bg-purple-50 text-purple-600" },
  ];

  const performanceMetrics = [
    { label: "Response Rate", value: "96%", desc: "Avg. 2h response time" },
    { label: "Rating", value: "4.8", desc: "Based on 234 reviews" },
    { label: "Profile Views", value: "3,421", desc: "This month" },
    { label: "Conversion Rate", value: "8.2%", desc: "Inquiry to order" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Supplier Dashboard</h1>
          <p className="text-sm text-muted-foreground mt-1">
            {isAuthenticated && user ? `Welcome back, ${user.firstName}!` : "Manage your products and orders"}
          </p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setShowAddProduct(true)} className="bg-primary hover:bg-primary/90 text-white px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors flex items-center gap-2 shadow-lg shadow-primary/20">
            <Plus className="h-4 w-4" /> Add Product
          </button>
        </div>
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

      {/* Revenue Chart */}
      <div className="bg-white rounded-2xl border border-border p-5">
        <h2 className="font-semibold text-foreground mb-4">Revenue Overview</h2>
        <RevenueChart data={[
          { month: "Jan", revenue: 12400, orders: 8 },
          { month: "Feb", revenue: 18200, orders: 12 },
          { month: "Mar", revenue: 15600, orders: 10 },
          { month: "Apr", revenue: 22800, orders: 15 },
          { month: "May", revenue: 28400, orders: 19 },
          { month: "Jun", revenue: data?.stats.totalRevenue || 32100, orders: data?.stats.totalOrders || 21 },
        ]} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Products */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-border p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-foreground">Your Products</h2>
            <span className="text-xs text-muted-foreground">{data?.products.length || 0} total</span>
          </div>
          {loading ? (
            <div className="flex items-center justify-center py-10">
              <Loader2 className="h-6 w-6 animate-spin text-primary" />
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-2.5 px-2 text-muted-foreground font-medium">Product</th>
                    <th className="text-left py-2.5 px-2 text-muted-foreground font-medium">Price</th>
                    <th className="text-left py-2.5 px-2 text-muted-foreground font-medium">Status</th>
                    <th className="text-right py-2.5 px-2 text-muted-foreground font-medium">Views</th>
                  </tr>
                </thead>
                <tbody>
                  {(data?.products || []).slice(0, 8).map((product: any) => {
                    const status = product.status || "active";
                    return (
                      <tr key={product.id} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                        <td className="py-3 px-2">
                          <p className="font-medium text-foreground line-clamp-1">{product.title}</p>
                          <p className="text-xs text-muted-foreground">MOQ: {product.moq} {product.moqUnit || product.moq_unit}</p>
                        </td>
                        <td className="py-3 px-2 font-medium">${product.priceMin ?? product.price_min} - ${product.priceMax ?? product.price_max}</td>
                        <td className="py-3 px-2">
                          <span className={cn("inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium",
                            status === "active" ? "bg-green-50 text-green-700" :
                            status === "pending" ? "bg-yellow-50 text-yellow-700" : "bg-red-50 text-red-700"
                          )}>
                            {status === "active" ? <Check className="h-3 w-3" /> : <AlertCircle className="h-3 w-3" />}
                            {status}
                          </span>
                        </td>
                        <td className="py-3 px-2 text-right">
                          <span className="flex items-center justify-end gap-1 text-muted-foreground">
                            <Eye className="h-3.5 w-3.5" /> {product.viewCount ?? product.view_count ?? 0}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Performance */}
        <div className="bg-white rounded-2xl border border-border p-5">
          <h2 className="font-semibold text-foreground mb-4">Performance</h2>
          <div className="space-y-4">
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
            <button onClick={() => setShowAddProduct(true)} className="flex flex-col items-center gap-1 p-3 bg-primary/5 rounded-xl hover:bg-primary/10 transition-colors text-primary">
              <Plus className="h-4 w-4" />
              <span className="text-xs font-medium">Add Product</span>
            </button>
            <button className="flex flex-col items-center gap-1 p-3 bg-muted/50 rounded-xl hover:bg-muted transition-colors text-muted-foreground">
              <MessageSquare className="h-4 w-4" />
              <span className="text-xs font-medium">Messages</span>
            </button>
            <button className="flex flex-col items-center gap-1 p-3 bg-muted/50 rounded-xl hover:bg-muted transition-colors text-muted-foreground">
              <Download className="h-4 w-4" />
              <span className="text-xs font-medium">Export</span>
            </button>
          </div>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="bg-white rounded-2xl border border-border p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold text-foreground">Recent Orders</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="border-b border-border">
              <th className="text-left py-2.5 px-2 text-muted-foreground font-medium">Order #</th>
              <th className="text-left py-2.5 px-2 text-muted-foreground font-medium">Product</th>
              <th className="text-left py-2.5 px-2 text-muted-foreground font-medium">Qty</th>
              <th className="text-left py-2.5 px-2 text-muted-foreground font-medium">Amount</th>
              <th className="text-left py-2.5 px-2 text-muted-foreground font-medium">Status</th>
            </tr></thead>
            <tbody>
              {(data?.orders || []).slice(0, 5).map((order: any) => (
                <tr key={order.id} className="border-b border-border/50 hover:bg-muted/30">
                  <td className="py-3 px-2 font-mono text-xs">{order.orderNumber || order.order_number}</td>
                  <td className="py-3 px-2">{order.productTitle || order.product_title}</td>
                  <td className="py-3 px-2">{order.quantity}</td>
                  <td className="py-3 px-2 font-medium">${(order.totalAmount || order.total_amount || 0).toLocaleString()}</td>
                  <td className="py-3 px-2">
                    <span className={cn("px-2 py-0.5 rounded-full text-xs font-medium",
                      order.status === "delivered" ? "bg-green-50 text-green-700" :
                      order.status === "shipped" ? "bg-blue-50 text-blue-700" :
                      order.status === "processing" ? "bg-yellow-50 text-yellow-700" : "bg-gray-50 text-gray-700"
                    )}>{order.status}</span>
                  </td>
                </tr>
              ))}
              {(!data?.orders || data.orders.length === 0) && !loading && (
                <tr><td colSpan={5} className="py-8 text-center text-muted-foreground">No orders yet</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Product Modal */}
      {showAddProduct && <AddProductModal onClose={() => setShowAddProduct(false)} />}
    </div>
  );
}

function AddProductModal({ onClose }: { onClose: () => void }) {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [form, setForm] = useState({
    title: "", description: "", priceMin: "", priceMax: "", moq: "1", moqUnit: "pieces", leadTime: "7-14 days", countryOfOrigin: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: form.title,
          description: form.description,
          priceMin: parseFloat(form.priceMin),
          priceMax: parseFloat(form.priceMax),
          moq: parseInt(form.moq),
          moqUnit: form.moqUnit,
          leadTime: form.leadTime,
          countryOfOrigin: form.countryOfOrigin,
          images: imageUrl ? [imageUrl] : [],
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to create product");
      setSuccess(true);
      setTimeout(() => { onClose(); window.location.reload(); }, 1500);
    } catch (err: any) {
      setError(err.message);
    }
    setLoading(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="relative bg-white rounded-2xl border border-border shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto mx-4">
        <div className="flex items-center justify-between p-5 border-b border-border">
          <h2 className="text-lg font-bold text-foreground">Add New Product</h2>
          <button onClick={onClose} className="p-1.5 hover:bg-muted rounded-lg"><X className="h-4 w-4" /></button>
        </div>

        {success ? (
          <div className="p-8 text-center">
            <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-3">
              <Check className="h-6 w-6 text-green-600" />
            </div>
            <p className="font-semibold text-foreground">Product Created!</p>
            <p className="text-sm text-muted-foreground mt-1">Your product has been submitted for review.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-5 space-y-4">
            {error && <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-sm text-red-600">{error}</div>}
            <div>
              <label className="text-sm font-medium text-foreground">Product Title *</label>
              <input type="text" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required className="w-full mt-1.5 px-3 py-2.5 border border-border rounded-xl text-sm outline-none focus:border-primary" placeholder="e.g. Industrial IoT Gateway Module" />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground">Description</label>
              <textarea rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full mt-1.5 px-3 py-2.5 border border-border rounded-xl text-sm outline-none focus:border-primary resize-none" placeholder="Describe your product..." />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-sm font-medium text-foreground">Min Price ($) *</label>
                <input type="number" step="0.01" value={form.priceMin} onChange={(e) => setForm({ ...form, priceMin: e.target.value })} required className="w-full mt-1.5 px-3 py-2.5 border border-border rounded-xl text-sm outline-none focus:border-primary" />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground">Max Price ($) *</label>
                <input type="number" step="0.01" value={form.priceMax} onChange={(e) => setForm({ ...form, priceMax: e.target.value })} required className="w-full mt-1.5 px-3 py-2.5 border border-border rounded-xl text-sm outline-none focus:border-primary" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-sm font-medium text-foreground">MOQ</label>
                <input type="number" value={form.moq} onChange={(e) => setForm({ ...form, moq: e.target.value })} className="w-full mt-1.5 px-3 py-2.5 border border-border rounded-xl text-sm outline-none focus:border-primary" />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground">Lead Time</label>
                <input type="text" value={form.leadTime} onChange={(e) => setForm({ ...form, leadTime: e.target.value })} className="w-full mt-1.5 px-3 py-2.5 border border-border rounded-xl text-sm outline-none focus:border-primary" placeholder="7-14 days" />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-foreground">Country of Origin</label>
              <input type="text" value={form.countryOfOrigin} onChange={(e) => setForm({ ...form, countryOfOrigin: e.target.value })} className="w-full mt-1.5 px-3 py-2.5 border border-border rounded-xl text-sm outline-none focus:border-primary" placeholder="China" />
            </div>
            <div>
              <ImageUpload label="Product Image" onUpload={setImageUrl} currentImage={imageUrl} />
            </div>
            <button type="submit" disabled={loading} className="w-full py-3 bg-primary hover:bg-primary/90 text-white rounded-xl font-semibold text-sm transition-colors flex items-center justify-center gap-2 disabled:opacity-70">
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <><Plus className="h-4 w-4" /> Create Product</>}
            </button>
          </form>
        )}
      </motion.div>
    </div>
  );
}
