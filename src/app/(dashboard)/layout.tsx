"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard, Package, Heart, FileText, ShoppingCart, MessageSquare,
  Settings, Bell, User, Building2, Menu, X, ChevronLeft,
  BarChart3, Users, CreditCard, Star, Headphones, LogOut,
} from "lucide-react";

const buyerNav = [
  { label: "Overview", href: "/buyer", icon: LayoutDashboard },
  { label: "Saved Products", href: "/buyer/saved", icon: Heart },
  { label: "My RFQs", href: "/buyer/rfqs", icon: FileText },
  { label: "Orders", href: "/buyer/orders", icon: ShoppingCart },
  { label: "Messages", href: "/messages", icon: MessageSquare },
  { label: "Settings", href: "/buyer/settings", icon: Settings },
];

const supplierNav = [
  { label: "Analytics", href: "/supplier", icon: BarChart3 },
  { label: "Products", href: "/supplier/products", icon: Package },
  { label: "Leads", href: "/supplier/leads", icon: Users },
  { label: "RFQs", href: "/supplier/rfqs", icon: FileText },
  { label: "Orders", href: "/supplier/orders", icon: ShoppingCart },
  { label: "Messages", href: "/messages", icon: MessageSquare },
  { label: "Reviews", href: "/supplier/reviews", icon: Star },
  { label: "Settings", href: "/supplier/settings", icon: Settings },
];

const adminNav = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Users", href: "/admin/users", icon: Users },
  { label: "Products", href: "/admin/products", icon: Package },
  { label: "RFQs", href: "/admin/rfqs", icon: FileText },
  { label: "Blog CMS", href: "/admin/blog", icon: FileText },
  { label: "Memberships", href: "/admin/memberships", icon: CreditCard },
  { label: "Analytics", href: "/admin/analytics", icon: BarChart3 },
  { label: "Support", href: "/admin/support", icon: Headphones },
  { label: "Settings", href: "/admin/settings", icon: Settings },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  const isAdmin = pathname.startsWith("/admin");
  const isSupplier = pathname.startsWith("/supplier");
  const navItems = isAdmin ? adminNav : isSupplier ? supplierNav : buyerNav;
  const roleLabel = isAdmin ? "Admin" : isSupplier ? "Supplier" : "Buyer";

  return (
    <div className="min-h-screen bg-muted/30 flex">
      {/* Desktop Sidebar */}
      <aside className={cn(
        "hidden lg:flex flex-col bg-white border-r border-border transition-all duration-300 sticky top-0 h-screen",
        collapsed ? "w-[72px]" : "w-64"
      )}>
        {/* Logo */}
        <div className="flex items-center justify-between p-4 border-b border-border h-16">
          {!collapsed && (
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center">
                <Building2 className="h-4 w-4 text-white" />
              </div>
              <span className="text-lg font-bold text-foreground">Trade<span className="text-primary">Verse</span></span>
            </Link>
          )}
          <button onClick={() => setCollapsed(!collapsed)} className="p-1.5 rounded-lg hover:bg-muted transition-colors">
            <ChevronLeft className={cn("h-4 w-4 text-muted-foreground transition-transform", collapsed && "rotate-180")} />
          </button>
        </div>

        {/* Role Badge */}
        {!collapsed && (
          <div className="px-4 py-3">
            <span className={cn(
              "text-xs font-semibold px-2.5 py-1 rounded-full",
              isAdmin ? "bg-red-50 text-red-600" : isSupplier ? "bg-orange-50 text-orange-600" : "bg-blue-50 text-blue-600"
            )}>
              {roleLabel} Dashboard
            </span>
          </div>
        )}

        {/* Nav Items */}
        <nav className="flex-1 overflow-y-auto px-3 py-2 space-y-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all",
                  isActive
                    ? "bg-primary text-white shadow-sm"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                )}
                title={collapsed ? item.label : undefined}
              >
                <item.icon className={cn("h-4.5 w-4.5 shrink-0", collapsed && "mx-auto")} />
                {!collapsed && <span>{item.label}</span>}
                {isActive && !collapsed && item.label === "Messages" && (
                  <span className="ml-auto bg-white/20 text-[10px] font-bold px-1.5 py-0.5 rounded-full">3</span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* User */}
        {!collapsed && (
          <div className="p-4 border-t border-border">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center">
                <User className="h-4 w-4 text-blue-700" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate">John Doe</p>
                <p className="text-xs text-muted-foreground truncate">john@company.com</p>
              </div>
              <button className="p-1.5 rounded-lg hover:bg-muted transition-colors" title="Logout">
                <LogOut className="h-4 w-4 text-muted-foreground" />
              </button>
            </div>
          </div>
        )}
      </aside>

      {/* Main Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 bg-white border-b border-border h-16 flex items-center px-4 lg:px-6 gap-4">
          <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 rounded-lg hover:bg-muted transition-colors">
            <Menu className="h-5 w-5" />
          </button>
          <div className="flex-1" />
          <button className="p-2 rounded-lg hover:bg-muted transition-colors relative">
            <Bell className="h-5 w-5 text-muted-foreground" />
            <span className="absolute -top-0.5 -right-0.5 h-4 w-4 bg-red-500 text-white text-[10px] rounded-full flex items-center justify-center font-bold">5</span>
          </button>
          <button className="p-2 rounded-lg hover:bg-muted transition-colors relative">
            <MessageSquare className="h-5 w-5 text-muted-foreground" />
            <span className="absolute -top-0.5 -right-0.5 h-4 w-4 bg-orange-500 text-white text-[10px] rounded-full flex items-center justify-center font-bold">3</span>
          </button>
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center">
            <User className="h-4 w-4 text-blue-700" />
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 p-4 lg:p-6">{children}</main>
      </div>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 lg:hidden">
            <div className="absolute inset-0 bg-black/30" onClick={() => setSidebarOpen(false)} />
            <motion.div initial={{ x: "-100%" }} animate={{ x: 0 }} exit={{ x: "-100%" }} transition={{ type: "spring", damping: 25 }} className="absolute left-0 top-0 bottom-0 w-64 bg-white">
              <div className="flex items-center justify-between p-4 border-b border-border">
                <Link href="/" className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center">
                    <Building2 className="h-4 w-4 text-white" />
                  </div>
                  <span className="text-lg font-bold">Trade<span className="text-primary">Verse</span></span>
                </Link>
                <button onClick={() => setSidebarOpen(false)} className="p-2 rounded-lg hover:bg-muted"><X className="h-5 w-5" /></button>
              </div>
              <nav className="p-3 space-y-1">
                {navItems.map((item) => {
                  const isActive = pathname === item.href;
                  return (
                    <Link key={item.href} href={item.href} onClick={() => setSidebarOpen(false)} className={cn(
                      "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all",
                      isActive ? "bg-primary text-white" : "text-muted-foreground hover:text-foreground hover:bg-muted"
                    )}>
                      <item.icon className="h-4.5 w-4.5" />
                      {item.label}
                    </Link>
                  );
                })}
              </nav>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
