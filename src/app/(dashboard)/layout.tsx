"use client";

import { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { usePathname, useSearchParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/lib/store/auth-store";
import { MOCK_NOTIFICATIONS, MOCK_CONVERSATIONS } from "@/lib/mock-data";
import {
  LayoutDashboard, Package, Heart, FileText, ShoppingCart, MessageSquare,
  Settings, Bell, User, Building2, Menu, X, ChevronLeft,
  BarChart3, Users, CreditCard, Star, Headphones, LogOut,
  ExternalLink, CheckCheck,
} from "lucide-react";

const buyerNav = [
  { label: "Overview", href: "/buyer", tab: "overview", icon: LayoutDashboard },
  { label: "Saved Products", href: "/buyer?tab=saved", tab: "saved", icon: Heart },
  { label: "My RFQs", href: "/buyer?tab=rfqs", tab: "rfqs", icon: FileText },
  { label: "Orders", href: "/buyer?tab=orders", tab: "orders", icon: ShoppingCart },
  { label: "Messages", href: "/messages", tab: "messages", icon: MessageSquare },
  { label: "Settings", href: "/buyer?tab=settings", tab: "settings", icon: Settings },
];

const supplierNav = [
  { label: "Analytics", href: "/supplier", tab: "analytics", icon: BarChart3 },
  { label: "Products", href: "/supplier?tab=products", tab: "products", icon: Package },
  { label: "Leads", href: "/supplier?tab=leads", tab: "leads", icon: Users },
  { label: "RFQs", href: "/supplier?tab=rfqs", tab: "rfqs", icon: FileText },
  { label: "Orders", href: "/supplier?tab=orders", tab: "orders", icon: ShoppingCart },
  { label: "Messages", href: "/messages", tab: "messages", icon: MessageSquare },
  { label: "Reviews", href: "/supplier?tab=reviews", tab: "reviews", icon: Star },
  { label: "Settings", href: "/supplier?tab=settings", tab: "settings", icon: Settings },
];

const adminNav = [
  { label: "Dashboard", href: "/admin", tab: "dashboard", icon: LayoutDashboard },
  { label: "Users", href: "/admin?tab=users", tab: "users", icon: Users },
  { label: "Products", href: "/admin?tab=products", tab: "products", icon: Package },
  { label: "RFQs & Orders", href: "/admin?tab=rfqs", tab: "rfqs", icon: FileText },
  { label: "Blog CMS", href: "/admin?tab=blog", tab: "blog", icon: FileText },
  { label: "Memberships", href: "/admin?tab=memberships", tab: "memberships", icon: CreditCard },
  { label: "Analytics", href: "/admin?tab=analytics", tab: "analytics", icon: BarChart3 },
  { label: "Support", href: "/admin?tab=support", tab: "support", icon: Headphones },
  { label: "Settings", href: "/admin?tab=settings", tab: "settings", icon: Settings },
];

function DashboardShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const router = useRouter();
  const { user, isAuthenticated, logout, fetchUser } = useAuthStore();

  useEffect(() => {
    if (!isAuthenticated && !user) {
      fetchUser();
    }
  }, [isAuthenticated, user, fetchUser]);

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [notifications, setNotifications] = useState(MOCK_NOTIFICATIONS);

  const isAdmin = pathname.startsWith("/admin");
  const isSupplier = pathname.startsWith("/supplier");
  const isMessages = pathname.startsWith("/messages");
  const navItems = isAdmin ? adminNav : isSupplier ? supplierNav : buyerNav;
  const roleLabel = isAdmin ? "Admin" : isSupplier ? "Supplier" : "Buyer";
  const defaultTab = isAdmin ? "dashboard" : isSupplier ? "analytics" : "overview";
  const activeTab = isMessages ? "messages" : searchParams.get("tab") || defaultTab;

  const isFreshDualUser = user?.role === "both";
  const unreadAlerts = isFreshDualUser ? 0 : notifications.filter((n) => !n.isRead).length;
  const unreadMessages = isFreshDualUser
    ? 0
    : MOCK_CONVERSATIONS.reduce((sum, c) => sum + c.unreadCount, 0);

  const displayName =
    isAuthenticated && user
      ? `${user.firstName} ${user.lastName}`.trim()
      : "Guest Session";
  const displayEmail = isAuthenticated && user ? user.email : "Sign in required";

  const availablePanels = [
    { label: "Buyer Panel", href: "/buyer", active: !isAdmin && !isSupplier && !isMessages, roles: ["buyer", "both", "admin"] },
    { label: "Supplier Panel", href: "/supplier", active: isSupplier, roles: ["supplier", "both", "admin"] },
    { label: "Admin Panel", href: "/admin", active: isAdmin, roles: ["admin"] },
  ].filter((p) => (user ? p.roles.includes(user.role) : false));

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } catch {
      // ignore network error
    }
    logout();
    router.push("/login");
  };

  const isItemActive = (item: (typeof navItems)[number]) => {
    if (item.href === "/messages") return isMessages;
    return !isMessages && activeTab === item.tab;
  };

  return (
    <div className="min-h-screen bg-muted/30 flex">
      {/* Desktop Sidebar */}
      <aside
        className={cn(
          "hidden lg:flex flex-col bg-white border-r border-border transition-all duration-300 sticky top-0 h-screen",
          collapsed ? "w-[72px]" : "w-64"
        )}
      >
        {/* Logo */}
        <div className="flex items-center justify-between p-4 border-b border-border h-16">
          {!collapsed && (
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center">
                <Building2 className="h-4 w-4 text-white" />
              </div>
              <span className="text-lg font-bold text-foreground">
                Trade<span className="text-primary">Verse</span>
              </span>
            </Link>
          )}
          <button
            type="button"
            aria-label="Toggle sidebar"
            onClick={() => setCollapsed(!collapsed)}
            className="p-1.5 rounded-lg hover:bg-muted transition-colors"
          >
            <ChevronLeft className={cn("h-4 w-4 text-muted-foreground transition-transform", collapsed && "rotate-180")} />
          </button>
        </div>

        {/* Role Badge */}
        {!collapsed && (
          <div className="px-4 py-3 flex items-center justify-between">
            <span
              className={cn(
                "text-xs font-semibold px-2.5 py-1 rounded-full",
                isAdmin
                  ? "bg-red-50 text-red-600"
                  : isSupplier
                  ? "bg-orange-50 text-orange-600"
                  : "bg-blue-50 text-blue-600"
              )}
            >
              {roleLabel} Dashboard
            </span>
            <Link
              href="/"
              className="text-[11px] font-medium text-muted-foreground hover:text-primary flex items-center gap-1"
              title="Back to Marketplace"
            >
              Store <ExternalLink className="h-3 w-3" />
            </Link>
          </div>
        )}

        {/* Nav Items */}
        <nav className="flex-1 overflow-y-auto px-3 py-2 space-y-1">
          {navItems.map((item) => {
            const active = isItemActive(item);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all",
                  active
                    ? "bg-primary text-white shadow-sm"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                )}
                title={collapsed ? item.label : undefined}
              >
                <item.icon className={cn("h-4.5 w-4.5 shrink-0", collapsed && "mx-auto")} />
                {!collapsed && <span>{item.label}</span>}
                {!collapsed && item.label === "Messages" && unreadMessages > 0 && (
                  <span
                    className={cn(
                      "ml-auto text-[10px] font-bold px-1.5 py-0.5 rounded-full",
                      active ? "bg-white/20 text-white" : "bg-orange-100 text-orange-700"
                    )}
                  >
                    {unreadMessages}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* User */}
        {!collapsed && (
          <div className="p-4 border-t border-border">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center shrink-0">
                <User className="h-4 w-4 text-blue-700" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate">{displayName}</p>
                <p className="text-xs text-muted-foreground truncate">{displayEmail}</p>
              </div>
              <button
                type="button"
                onClick={handleLogout}
                className="p-1.5 rounded-lg hover:bg-muted transition-colors"
                title="Logout"
                aria-label="Logout"
              >
                <LogOut className="h-4 w-4 text-muted-foreground" />
              </button>
            </div>
          </div>
        )}
      </aside>

      {/* Main Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 bg-white border-b border-border h-16 flex items-center px-4 lg:px-6 gap-3">
          <button
            type="button"
            aria-label="Open menu"
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden p-2 rounded-lg hover:bg-muted transition-colors"
          >
            <Menu className="h-5 w-5" />
          </button>

          {/* Panel Switcher */}
          {availablePanels.length > 0 ? (
            <div className="flex items-center gap-1.5 bg-muted/60 p-1 rounded-xl border border-border/60 overflow-x-auto">
              {availablePanels.map((panel) => (
                <Link
                  key={panel.href}
                  href={panel.href}
                  className={cn(
                    "px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors",
                    panel.active
                      ? "bg-white text-primary shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {panel.label}
                </Link>
              ))}
            </div>
          ) : (
            <Link
              href="/login"
              className="px-3.5 py-1.5 rounded-xl bg-primary text-white text-xs font-semibold hover:bg-primary/90 transition-colors"
            >
              Sign In
            </Link>
          )}

          <div className="flex-1" />

          <Link
            href="/"
            className="hidden sm:inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-primary px-2.5 py-1.5 rounded-lg hover:bg-muted transition-colors"
          >
            Marketplace <ExternalLink className="h-3.5 w-3.5" />
          </Link>

          {/* Notifications Dropdown */}
          <div className="relative">
            <button
              type="button"
              aria-label="Dashboard notifications"
              onClick={() => setNotifOpen((prev) => !prev)}
              className="p-2 rounded-lg hover:bg-muted transition-colors relative"
            >
              <Bell className="h-5 w-5 text-muted-foreground" />
              {unreadAlerts > 0 && (
                <span className="absolute -top-0.5 -right-0.5 h-4 w-4 bg-red-500 text-white text-[10px] rounded-full flex items-center justify-center font-bold">
                  {unreadAlerts}
                </span>
              )}
            </button>

            {notifOpen && (
              <div className="absolute right-0 mt-2 w-80 bg-white border border-border rounded-xl shadow-xl z-50 overflow-hidden">
                <div className="flex items-center justify-between px-4 py-2.5 border-b border-border">
                  <span className="text-xs font-semibold text-foreground">Notifications</span>
                  {unreadAlerts > 0 && (
                    <button
                      type="button"
                      onClick={() =>
                        setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })))
                      }
                      className="text-[11px] text-primary hover:underline flex items-center gap-1"
                    >
                      <CheckCheck className="h-3 w-3" /> Mark all read
                    </button>
                  )}
                </div>
                <div className="max-h-64 overflow-y-auto divide-y divide-border">
                  {(isFreshDualUser ? [] : notifications).length === 0 ? (
                    <p className="p-4 text-center text-xs text-muted-foreground">No notifications yet</p>
                  ) : (
                    (isFreshDualUser ? [] : notifications).map((n) => (
                      <div key={n.id} className={cn("p-3 text-xs", !n.isRead && "bg-blue-50/40")}>
                        <p className="font-semibold text-foreground">{n.title}</p>
                        <p className="text-muted-foreground mt-0.5 line-clamp-2">{n.message}</p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          <Link
            href="/messages"
            aria-label="Messages inbox"
            className="p-2 rounded-lg hover:bg-muted transition-colors relative"
          >
            <MessageSquare className="h-5 w-5 text-muted-foreground" />
            {unreadMessages > 0 && (
              <span className="absolute -top-0.5 -right-0.5 h-4 w-4 bg-orange-500 text-white text-[10px] rounded-full flex items-center justify-center font-bold">
                {unreadMessages}
              </span>
            )}
          </Link>

          <Link
            href={isAdmin ? "/admin?tab=settings" : isSupplier ? "/supplier?tab=settings" : "/buyer?tab=settings"}
            className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center"
            title={displayName}
          >
            <User className="h-4 w-4 text-blue-700" />
          </Link>
        </header>

        {/* Content */}
        <main className="flex-1 p-4 lg:p-6">{children}</main>
      </div>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 lg:hidden"
          >
            <div className="absolute inset-0 bg-black/30" onClick={() => setSidebarOpen(false)} />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25 }}
              className="absolute left-0 top-0 bottom-0 w-64 bg-white overflow-y-auto"
            >
              <div className="flex items-center justify-between p-4 border-b border-border">
                <Link href="/" className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center">
                    <Building2 className="h-4 w-4 text-white" />
                  </div>
                  <span className="text-lg font-bold">
                    Trade<span className="text-primary">Verse</span>
                  </span>
                </Link>
                <button
                  type="button"
                  onClick={() => setSidebarOpen(false)}
                  className="p-2 rounded-lg hover:bg-muted"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <nav className="p-3 space-y-1">
                {navItems.map((item) => {
                  const active = isItemActive(item);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setSidebarOpen(false)}
                      className={cn(
                        "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all",
                        active
                          ? "bg-primary text-white"
                          : "text-muted-foreground hover:text-foreground hover:bg-muted"
                      )}
                    >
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

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-muted/30" />}>
      <DashboardShell>{children}</DashboardShell>
    </Suspense>
  );
}
