"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";
import { NAV_LINKS, LANGUAGES, CURRENCIES } from "@/lib/constants";
import { useAuthStore } from "@/lib/store/auth-store";
import {
  Search, Menu, X, ChevronDown, Globe, DollarSign,
  User, ShoppingBag, Bell, Heart, MessageSquare,
  LogIn, UserPlus, Building2, LogOut, LayoutDashboard,
} from "lucide-react";

export function Header() {
  const router = useRouter();
  const { user, isAuthenticated, logout } = useAuthStore();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTab, setSearchTab] = useState<"products" | "suppliers" | "companies">("products");
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState<string>("English");
  const [selectedCurrency, setSelectedCurrency] = useState<string>("USD");

  const dashboardPath = user?.role === "admin" ? "/admin" : user?.role === "supplier" ? "/supplier" : "/buyer";

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-border"
          : "bg-white border-b border-border"
      )}
    >
      {/* Main Header */}
      <div className="container-wide">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-600 to-brand-800 flex items-center justify-center">
              <Building2 className="h-5 w-5 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold tracking-tight text-foreground">
                Trade<span className="text-primary">Verse</span>
              </span>
              <span className="text-[10px] text-muted-foreground -mt-1 hidden sm:block">
                Global B2B Marketplace
              </span>
            </div>
          </Link>

          {/* Search Bar */}
          <div className="hidden md:flex flex-1 max-w-2xl">
            <div className="flex w-full border border-border rounded-xl overflow-hidden hover:border-primary/50 transition-colors focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20">
              {/* Search Tabs */}
              <div className="hidden lg:flex border-r border-border">
                {(["products", "suppliers", "companies"] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setSearchTab(tab)}
                    className={cn(
                      "px-3 py-2.5 text-xs font-medium capitalize whitespace-nowrap transition-colors",
                      searchTab === tab
                        ? "bg-primary/5 text-primary"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                    )}
                  >
                    {tab}
                  </button>
                ))}
              </div>
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder={`Search ${searchTab}...`}
                  className="w-full h-full pl-10 pr-4 py-2.5 text-sm bg-transparent outline-none placeholder:text-muted-foreground"
                />
              </div>
              <button className="bg-primary hover:bg-brand-700 text-primary-foreground px-5 py-2.5 text-sm font-medium transition-colors">
                Search
              </button>
            </div>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-1 sm:gap-2">
            {/* Mobile Search */}
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-muted transition-colors"
            >
              <Search className="h-5 w-5 text-muted-foreground" />
            </button>

            <Link
              href="/rfq-marketplace"
              className="hidden sm:flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-orange-600 hover:bg-orange-50 rounded-lg transition-colors"
            >
              <ShoppingBag className="h-4 w-4" />
              <span className="hidden lg:inline">Get Quotes</span>
            </Link>

            <button className="p-2 rounded-lg hover:bg-muted transition-colors relative">
              <Heart className="h-5 w-5 text-muted-foreground" />
            </button>

            <button className="p-2 rounded-lg hover:bg-muted transition-colors relative">
              <MessageSquare className="h-5 w-5 text-muted-foreground" />
              <span className="absolute -top-0.5 -right-0.5 h-4 w-4 bg-orange-500 text-white text-[10px] rounded-full flex items-center justify-center font-medium">
                3
              </span>
            </button>

            <button className="p-2 rounded-lg hover:bg-muted transition-colors relative">
              <Bell className="h-5 w-5 text-muted-foreground" />
              <span className="absolute -top-0.5 -right-0.5 h-4 w-4 bg-red-500 text-white text-[10px] rounded-full flex items-center justify-center font-medium">
                5
              </span>
            </button>

            {isAuthenticated && user ? (
              <div className="relative hidden md:block">
                <button onClick={() => setUserMenuOpen(!userMenuOpen)} className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-muted transition-colors">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-blue-700 flex items-center justify-center text-white text-xs font-bold">
                    {user.firstName[0]}{user.lastName[0]}
                  </div>
                  <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
                </button>
                {userMenuOpen && (
                  <div className="absolute right-0 mt-1 w-48 bg-white border border-border rounded-xl shadow-lg py-1 z-50">
                    <div className="px-4 py-2 border-b border-border">
                      <p className="text-sm font-medium text-foreground">{user.firstName} {user.lastName}</p>
                      <p className="text-xs text-muted-foreground">{user.email}</p>
                    </div>
                    <Link href={dashboardPath} onClick={() => setUserMenuOpen(false)} className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-muted transition-colors">
                      <LayoutDashboard className="h-4 w-4" /> Dashboard
                    </Link>
                    <button onClick={() => { logout(); setUserMenuOpen(false); router.push('/'); }} className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors">
                      <LogOut className="h-4 w-4" /> Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link href="/login" className="hidden md:flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-muted transition-colors">
                <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">
                  <User className="h-4 w-4 text-muted-foreground" />
                </div>
              </Link>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg hover:bg-muted transition-colors"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5 text-foreground" />
              ) : (
                <Menu className="h-5 w-5 text-foreground" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Bar */}
      <nav className="hidden lg:block border-t border-border/50">
        <div className="container-wide">
          <div className="flex flex-wrap xl:flex-nowrap items-center justify-between min-h-11 py-1 gap-x-2 gap-y-1">
            <div className="flex flex-wrap xl:flex-nowrap items-center gap-0.5">
              {NAV_LINKS.map((link) => (
                <div
                  key={link.label}
                  className="relative"
                  onMouseEnter={() => {
                    if ("children" in link && link.children) setActiveDropdown(link.label);
                  }}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <Link
                    href={link.href}
                    className={cn(
                      "flex items-center gap-1 px-1.5 2xl:px-2.5 py-1.5 text-xs 2xl:text-[13px] font-medium rounded-lg transition-colors whitespace-nowrap",
                      "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                    )}
                  >
                    {link.label}
                    {"children" in link && link.children && (
                      <ChevronDown className="h-3 w-3 2xl:h-3.5 2xl:w-3.5" />
                    )}
                  </Link>

                  {/* Dropdown */}
                  {"children" in link && link.children && activeDropdown === link.label && (
                    <div className="absolute left-0 top-full pt-1 z-50">
                      <motion.div
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-white rounded-xl shadow-lg border border-border p-2 min-w-[220px]"
                      >
                        {link.children.map((child) => (
                          <Link
                            key={child.label}
                            href={child.href}
                            className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-muted transition-colors text-sm text-muted-foreground hover:text-foreground"
                          >
                            <span>{child.label}</span>
                          </Link>
                        ))}
                      </motion.div>
                    </div>
                  )}
                </div>
              ))}
              <Link
                href="/help-center"
                className="flex items-center px-1.5 2xl:px-2.5 py-1.5 text-xs 2xl:text-[13px] font-medium rounded-lg transition-colors whitespace-nowrap text-muted-foreground hover:text-foreground hover:bg-muted/50"
              >
                Help Center
              </Link>
              <Link
                href="/blog"
                className="flex items-center px-1.5 2xl:px-2.5 py-1.5 text-xs 2xl:text-[13px] font-medium rounded-lg transition-colors whitespace-nowrap text-muted-foreground hover:text-foreground hover:bg-muted/50"
              >
                Trade Insights
              </Link>
            </div>

            <div className="ml-auto flex items-center gap-1.5 2xl:gap-2.5 text-xs text-muted-foreground shrink-0">
              {/* Language Selector */}
              <div className="relative group">
                <button
                  type="button"
                  className="flex items-center gap-1 py-1 hover:text-primary transition-colors whitespace-nowrap"
                >
                  <Globe className="h-3.5 w-3.5" />
                  <span>{selectedLanguage}</span>
                  <ChevronDown className="h-3 w-3" />
                </button>
                <div className="absolute right-0 top-full pt-1 hidden group-hover:block z-50">
                  <div className="bg-white rounded-lg shadow-lg border border-border p-1 min-w-[140px]">
                    {LANGUAGES.map((lang) => (
                      <button
                        key={lang.code}
                        type="button"
                        onClick={() => setSelectedLanguage(lang.name)}
                        className={cn(
                          "flex items-center gap-2 w-full px-3 py-1.5 text-xs hover:bg-muted rounded transition-colors text-foreground",
                          selectedLanguage === lang.name && "bg-muted font-medium text-primary"
                        )}
                      >
                        <span>{lang.flag}</span>
                        <span>{lang.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Currency Selector */}
              <div className="relative group">
                <button
                  type="button"
                  className="flex items-center gap-1 py-1 hover:text-primary transition-colors whitespace-nowrap"
                >
                  <DollarSign className="h-3.5 w-3.5" />
                  <span>{selectedCurrency}</span>
                  <ChevronDown className="h-3 w-3" />
                </button>
                <div className="absolute right-0 top-full pt-1 hidden group-hover:block z-50">
                  <div className="bg-white rounded-lg shadow-lg border border-border p-1 min-w-[150px]">
                    {CURRENCIES.map((cur) => (
                      <button
                        key={cur.code}
                        type="button"
                        onClick={() => setSelectedCurrency(cur.code)}
                        className={cn(
                          "flex items-center gap-2 w-full px-3 py-1.5 text-xs hover:bg-muted rounded transition-colors text-foreground",
                          selectedCurrency === cur.code && "bg-muted font-medium text-primary"
                        )}
                      >
                        <span>{cur.symbol}</span>
                        <span>{cur.code} — {cur.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <span className="text-border">|</span>

              {isAuthenticated && user ? (
                <span className="font-medium text-foreground whitespace-nowrap">
                  Hi, {user.firstName}!{" "}
                  <Link href={dashboardPath} className="text-primary hover:underline">
                    Dashboard
                  </Link>
                </span>
              ) : (
                <>
                  <Link
                    href="/login"
                    className="flex items-center gap-1 hover:text-primary transition-colors font-medium whitespace-nowrap"
                  >
                    <LogIn className="h-3.5 w-3.5" /> Sign In
                  </Link>
                  <Link
                    href="/register"
                    className="flex items-center gap-1 bg-primary text-primary-foreground px-2.5 py-1 rounded-full hover:bg-brand-700 transition-colors font-medium whitespace-nowrap"
                  >
                    <UserPlus className="h-3.5 w-3.5" /> Join Free
                  </Link>
                </>
              )}

              <span className="text-border">|</span>

              <Link
                href="/register?type=supplier"
                className="text-xs 2xl:text-[13px] font-medium text-orange-600 hover:text-orange-700 transition-colors whitespace-nowrap"
              >
                Become a Supplier →
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Search Overlay */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-border bg-white"
          >
            <div className="container-wide py-3">
              <div className="flex border border-border rounded-xl overflow-hidden focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20">
                <Search className="ml-3 mt-2.5 h-4 w-4 text-muted-foreground shrink-0" />
                <input
                  type="text"
                  placeholder="Search products, suppliers..."
                  className="flex-1 px-3 py-2.5 text-sm outline-none"
                  autoFocus
                />
                <button className="bg-primary text-primary-foreground px-4 text-sm font-medium">
                  Search
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 top-[65px] z-40 lg:hidden"
          >
            <div className="absolute inset-0 bg-black/20" onClick={() => setMobileMenuOpen(false)} />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="absolute left-0 top-0 bottom-0 w-[300px] bg-white shadow-xl overflow-y-auto"
            >
              <div className="p-4">
                {/* Auth Buttons */}
                {isAuthenticated && user ? (
                  <div className="mb-6 p-3 rounded-lg bg-muted/50 flex items-center justify-between">
                    <span className="text-sm font-medium text-foreground">Hi, {user.firstName}!</span>
                    <Link
                      href={dashboardPath}
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-sm font-medium text-primary hover:underline"
                    >
                      Dashboard
                    </Link>
                  </div>
                ) : (
                  <div className="flex gap-2 mb-6">
                    <Link
                      href="/login"
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex-1 text-center py-2.5 border border-border rounded-lg text-sm font-medium hover:bg-muted transition-colors"
                    >
                      Sign In
                    </Link>
                    <Link
                      href="/register"
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex-1 text-center py-2.5 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-brand-700 transition-colors"
                    >
                      Join Free
                    </Link>
                  </div>
                )}

                {/* Nav Links */}
                <nav className="space-y-1">
                  {NAV_LINKS.map((link) => (
                    <Link
                      key={link.label}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>

                <hr className="my-4 border-border" />

                {/* Quick Links */}
                <div className="space-y-1">
                  <Link
                    href="/pricing"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                  >
                    Pricing
                  </Link>
                  <Link
                    href="/about"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                  >
                    About Us
                  </Link>
                  <Link
                    href="/contact"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                  >
                    Contact
                  </Link>
                  <Link
                    href="/help-center"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                  >
                    Help Center
                  </Link>
                  <Link
                    href="/blog"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                  >
                    Trade Insights
                  </Link>
                </div>

                <hr className="my-4 border-border" />

                {/* Language & Currency */}
                <div className="grid grid-cols-2 gap-2 mb-4">
                  <label className="flex flex-col gap-1 text-xs text-muted-foreground">
                    <span>Language</span>
                    <select
                      value={selectedLanguage}
                      onChange={(e) => setSelectedLanguage(e.target.value)}
                      className="w-full rounded-lg border border-border bg-white px-2.5 py-2 text-xs font-medium text-foreground outline-none focus:border-primary"
                    >
                      {LANGUAGES.map((lang) => (
                        <option key={lang.code} value={lang.name}>
                          {lang.flag} {lang.name}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="flex flex-col gap-1 text-xs text-muted-foreground">
                    <span>Currency</span>
                    <select
                      value={selectedCurrency}
                      onChange={(e) => setSelectedCurrency(e.target.value)}
                      className="w-full rounded-lg border border-border bg-white px-2.5 py-2 text-xs font-medium text-foreground outline-none focus:border-primary"
                    >
                      {CURRENCIES.map((cur) => (
                        <option key={cur.code} value={cur.code}>
                          {cur.symbol} {cur.code}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <hr className="my-4 border-border" />

                {/* Become Supplier CTA */}
                <Link
                  href="/register?type=supplier"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-2 w-full py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-xl text-sm font-semibold transition-colors"
                >
                  <Building2 className="h-4 w-4" />
                  Become a Supplier
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
