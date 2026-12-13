"use client";

import { useState, useEffect, useRef, useMemo, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { cn, formatConvertedPrice, timeAgo } from "@/lib/utils";
import { NAV_LINKS, LANGUAGES, CURRENCIES, CATEGORIES } from "@/lib/constants";
import { useAuthStore } from "@/lib/store/auth-store";
import {
  usePreferencesStore,
  type CurrencyCode,
  type LanguageCode,
} from "@/lib/store/preferences-store";
import { useWishlistStore } from "@/lib/store/wishlist-store";
import {
  MOCK_NOTIFICATIONS,
  MOCK_CONVERSATIONS,
  MOCK_PRODUCTS,
  MOCK_COMPANIES,
} from "@/lib/mock-data";
import { TRANSLATIONS } from "@/lib/i18n";
import { VisualSearchModal } from "@/components/search/visual-search-modal";
import {
  Search, Menu, X, ChevronDown, Globe,
  User, ShoppingBag, Bell, Heart, MessageSquare,
  LogIn, UserPlus, Building2, LogOut, LayoutDashboard,
  Trash2, CheckCheck, ScanSearch,
} from "lucide-react";

export function Header() {
  const router = useRouter();
  const { user, isAuthenticated, logout } = useAuthStore();
  const { language, currency, setLanguage, setCurrency } = usePreferencesStore();
  const { items: wishlistItems, removeItem: removeWishlistItem, clearWishlist } = useWishlistStore();
  const t = TRANSLATIONS[language] ?? TRANSLATIONS.en;
  const activeLanguage = LANGUAGES.find((l) => l.code === language) ?? LANGUAGES[0];
  const activeCurrency = CURRENCIES.find((c) => c.code === currency) ?? CURRENCIES[0];

  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const [visualSearchOpen, setVisualSearchOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [openPrefMenu, setOpenPrefMenu] = useState<"language" | "currency" | null>(null);
  const [openActionMenu, setOpenActionMenu] = useState<"wishlist" | "bell" | "user" | null>(null);
  const [bellTab, setBellTab] = useState<"alerts" | "messages">("alerts");
  const [notifications, setNotifications] = useState(MOCK_NOTIFICATIONS);
  const [conversations, setConversations] = useState(MOCK_CONVERSATIONS);
  const prefMenuRef = useRef<HTMLDivElement>(null);
  const actionMenuRef = useRef<HTMLDivElement>(null);
  const searchBoxRef = useRef<HTMLDivElement>(null);

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const autoFindResults = useMemo(() => {
    if (!normalizedQuery) {
      return { products: [], companies: [], categories: [] };
    }
    const products = MOCK_PRODUCTS.filter(
      (p) =>
        p.title.toLowerCase().includes(normalizedQuery) ||
        p.category.name.toLowerCase().includes(normalizedQuery) ||
        p.company.name.toLowerCase().includes(normalizedQuery) ||
        p.tags.some((tag) => tag.toLowerCase().includes(normalizedQuery))
    ).slice(0, 4);

    const companies = MOCK_COMPANIES.filter(
      (c) =>
        c.name.toLowerCase().includes(normalizedQuery) ||
        c.country.toLowerCase().includes(normalizedQuery) ||
        c.city?.toLowerCase().includes(normalizedQuery) ||
        c.mainProducts.some((m) => m.toLowerCase().includes(normalizedQuery))
    ).slice(0, 3);

    const categories = CATEGORIES.filter((cat) =>
      cat.name.toLowerCase().includes(normalizedQuery)
    ).slice(0, 2);

    return { products, companies, categories };
  }, [normalizedQuery]);

  const hasAutoResults =
    autoFindResults.products.length > 0 ||
    autoFindResults.companies.length > 0 ||
    autoFindResults.categories.length > 0;

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    if (!q) {
      router.push("/products");
      setSearchFocused(false);
      setSearchOpen(false);
      return;
    }
    if (autoFindResults.products.length === 0 && autoFindResults.companies.length > 0) {
      router.push(`/suppliers?search=${encodeURIComponent(q)}`);
    } else if (
      autoFindResults.products.length === 0 &&
      autoFindResults.companies.length === 0 &&
      autoFindResults.categories.length > 0
    ) {
      router.push(`/products?category=${encodeURIComponent(autoFindResults.categories[0].slug)}`);
    } else {
      router.push(`/products?search=${encodeURIComponent(q)}`);
    }
    setSearchFocused(false);
    setSearchOpen(false);
  };

  const dashboardPath = user?.role === "admin" ? "/admin" : user?.role === "supplier" ? "/supplier" : "/buyer";
  const isFreshDualUser = user?.role === "both";
  const effectiveNotifications = isFreshDualUser ? [] : notifications;
  const effectiveConversations = isFreshDualUser ? [] : conversations;
  const unreadAlerts = effectiveNotifications.filter((n) => !n.isRead).length;
  const unreadMessages = effectiveConversations.reduce((sum, c) => sum + c.unreadCount, 0);
  const totalUnread = unreadAlerts + unreadMessages;

  useEffect(() => {
    usePreferencesStore.persist.rehydrate();
    useWishlistStore.persist.rehydrate();
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  }, [language]);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (prefMenuRef.current && !prefMenuRef.current.contains(event.target as Node)) {
        setOpenPrefMenu(null);
      }
      if (actionMenuRef.current && !actionMenuRef.current.contains(event.target as Node)) {
        setOpenActionMenu(null);
      }
      if (searchBoxRef.current && !searchBoxRef.current.contains(event.target as Node)) {
        setSearchFocused(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenPrefMenu(null);
        setOpenActionMenu(null);
        setSearchFocused(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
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
                {t.tagline}
              </span>
            </div>
          </Link>

          {/* Unified Auto-Find Search Bar */}
          <div ref={searchBoxRef} className="hidden md:flex flex-1 max-w-2xl relative">
            <form
              onSubmit={handleSearchSubmit}
              className="flex w-full border border-border rounded-xl overflow-hidden hover:border-primary/50 transition-colors focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20"
            >
              <div className="flex-1 relative">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  type="text"
                  value={searchQuery}
                  onFocus={() => setSearchFocused(true)}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setSearchFocused(true);
                  }}
                  placeholder={t.searchPlaceholder}
                  aria-label="Search products, suppliers, and companies"
                  className="w-full h-full pl-10 pr-16 py-2.5 text-sm bg-transparent outline-none placeholder:text-muted-foreground"
                />
                {searchQuery && (
                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() => setSearchQuery("")}
                    className="absolute right-10 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
                <button
                  type="button"
                  aria-label="Visual product search"
                  title="Search by image (TradeVerse Lens)"
                  onClick={() => {
                    setSearchFocused(false);
                    setVisualSearchOpen(true);
                  }}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-muted-foreground hover:text-primary hover:bg-primary/5 transition-colors"
                >
                  <ScanSearch className="h-4 w-4" />
                </button>
              </div>
              <button
                type="submit"
                className="bg-primary hover:bg-brand-700 text-primary-foreground px-5 py-2.5 text-sm font-medium transition-colors"
              >
                {t.search}
              </button>
            </form>

            {/* Auto-Find Suggestions Dropdown */}
            {searchFocused && normalizedQuery.length > 0 && (
              <div className="absolute left-0 right-0 top-full mt-2 bg-white border border-border rounded-xl shadow-xl z-50 overflow-hidden">
                {!hasAutoResults ? (
                  <div className="p-4 text-center text-xs text-muted-foreground">
                    No instant matches for &ldquo;{searchQuery.trim()}&rdquo; — press Enter to search catalog.
                  </div>
                ) : (
                  <div className="max-h-80 overflow-y-auto divide-y divide-border">
                    {autoFindResults.products.length > 0 && (
                      <div className="p-2">
                        <p className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                          Products
                        </p>
                        {autoFindResults.products.map((product) => (
                          <Link
                            key={product.id}
                            href={`/products/${product.slug}`}
                            onClick={() => setSearchFocused(false)}
                            className="flex items-center gap-3 px-2 py-2 rounded-lg hover:bg-muted transition-colors"
                          >
                            <div className="w-9 h-9 rounded-md bg-muted overflow-hidden shrink-0 flex items-center justify-center">
                              {product.images?.[0] ? (
                                <img src={product.images[0]} alt={product.title} className="w-full h-full object-cover" />
                              ) : (
                                <span className="text-sm opacity-40">📦</span>
                              )}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-xs font-medium text-foreground truncate">{product.title}</p>
                              <p className="text-[11px] text-muted-foreground truncate">{product.category.name}</p>
                            </div>
                            <span className="text-xs font-semibold text-foreground shrink-0">
                              {formatConvertedPrice(product.priceMin, currency)}
                            </span>
                          </Link>
                        ))}
                      </div>
                    )}

                    {autoFindResults.companies.length > 0 && (
                      <div className="p-2">
                        <p className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                          Suppliers &amp; Companies
                        </p>
                        {autoFindResults.companies.map((company) => (
                          <Link
                            key={company.id}
                            href={`/suppliers/${company.slug}`}
                            onClick={() => setSearchFocused(false)}
                            className="flex items-center gap-3 px-2 py-2 rounded-lg hover:bg-muted transition-colors"
                          >
                            <div className="w-9 h-9 rounded-md bg-blue-50 text-blue-700 font-bold text-xs flex items-center justify-center shrink-0">
                              {company.name.slice(0, 2).toUpperCase()}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-xs font-medium text-foreground truncate">{company.name}</p>
                              <p className="text-[11px] text-muted-foreground truncate">
                                {company.countryFlag} {company.city}, {company.country}
                              </p>
                            </div>
                            <span className="text-[10px] font-medium text-blue-600 shrink-0">Supplier</span>
                          </Link>
                        ))}
                      </div>
                    )}

                    {autoFindResults.categories.length > 0 && (
                      <div className="p-2">
                        <p className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                          Categories
                        </p>
                        {autoFindResults.categories.map((cat) => (
                          <Link
                            key={cat.id}
                            href={`/products?category=${cat.slug}`}
                            onClick={() => setSearchFocused(false)}
                            className="flex items-center justify-between px-2 py-1.5 rounded-lg hover:bg-muted transition-colors text-xs text-foreground"
                          >
                            <span>{cat.name}</span>
                            <span className="text-[11px] text-muted-foreground">Category →</span>
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                )}
                <div className="border-t border-border bg-muted/20 px-3 py-2 flex items-center justify-between text-xs">
                  <Link
                    href={`/products?search=${encodeURIComponent(searchQuery.trim())}`}
                    onClick={() => setSearchFocused(false)}
                    className="font-medium text-primary hover:underline truncate"
                  >
                    Search products for &ldquo;{searchQuery.trim()}&rdquo;
                  </Link>
                  <Link
                    href={`/suppliers?search=${encodeURIComponent(searchQuery.trim())}`}
                    onClick={() => setSearchFocused(false)}
                    className="font-medium text-muted-foreground hover:text-foreground shrink-0 ml-3"
                  >
                    Search suppliers →
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Right Actions */}
          <div ref={actionMenuRef} className="flex items-center gap-1 sm:gap-2">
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
              <span className="hidden lg:inline">{t.getQuotes}</span>
            </Link>

            {isAuthenticated && user ? (
              <>
                {/* Wishlist Dropdown */}
                <div className="relative">
                  <button
                    type="button"
                    aria-label="Wishlist"
                    aria-expanded={openActionMenu === "wishlist"}
                    onClick={() => setOpenActionMenu((prev) => (prev === "wishlist" ? null : "wishlist"))}
                    className={cn(
                      "p-2 rounded-lg hover:bg-muted transition-colors relative",
                      openActionMenu === "wishlist" && "bg-muted"
                    )}
                  >
                    <Heart className={cn("h-5 w-5", wishlistItems.length > 0 ? "text-red-500 fill-red-500" : "text-muted-foreground")} />
                    {wishlistItems.length > 0 && (
                      <span className="absolute -top-0.5 -right-0.5 h-4 min-w-4 px-1 bg-red-500 text-white text-[10px] rounded-full flex items-center justify-center font-medium">
                        {wishlistItems.length}
                      </span>
                    )}
                  </button>

                  {openActionMenu === "wishlist" && (
                    <div className="absolute right-0 mt-2 w-80 bg-white border border-border rounded-xl shadow-xl z-50 overflow-hidden">
                      <div className="flex items-center justify-between px-4 py-3 border-b border-border">
                        <span className="text-sm font-semibold text-foreground">
                          Saved Wishlist ({wishlistItems.length})
                        </span>
                        {wishlistItems.length > 0 && (
                          <button
                            type="button"
                            onClick={clearWishlist}
                            className="text-xs text-muted-foreground hover:text-red-600 transition-colors"
                          >
                            Clear all
                          </button>
                        )}
                      </div>
                      {wishlistItems.length === 0 ? (
                        <div className="p-6 text-center">
                          <Heart className="h-8 w-8 text-gray-300 mx-auto mb-2" />
                          <p className="text-sm text-muted-foreground mb-3">No saved products yet</p>
                          <Link
                            href="/products"
                            onClick={() => setOpenActionMenu(null)}
                            className="inline-block text-xs font-semibold text-primary hover:underline"
                          >
                            Browse Products →
                          </Link>
                        </div>
                      ) : (
                        <div className="max-h-72 overflow-y-auto divide-y divide-border">
                          {wishlistItems.map((item) => (
                            <div key={item.id} className="flex items-center gap-3 p-3 hover:bg-muted/40 transition-colors">
                              <div className="w-11 h-11 rounded-lg bg-muted overflow-hidden shrink-0 flex items-center justify-center">
                                {item.image ? (
                                  <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                                ) : (
                                  <span className="text-base opacity-40">📦</span>
                                )}
                              </div>
                              <div className="flex-1 min-w-0">
                                <Link
                                  href={`/products/${item.slug}`}
                                  onClick={() => setOpenActionMenu(null)}
                                  className="text-xs font-semibold text-foreground hover:text-primary line-clamp-1"
                                >
                                  {item.title}
                                </Link>
                                <p className="text-[11px] text-muted-foreground mt-0.5">
                                  {formatConvertedPrice(item.priceMin, currency)} – {formatConvertedPrice(item.priceMax, currency)} / {item.moqUnit}
                                </p>
                              </div>
                              <button
                                type="button"
                                aria-label={`Remove ${item.title} from wishlist`}
                                onClick={() => removeWishlistItem(item.id)}
                                className="p-1.5 rounded-md text-muted-foreground hover:text-red-600 hover:bg-red-50 transition-colors"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Combined Notifications & Messages Bell */}
                <div className="relative">
                  <button
                    type="button"
                    aria-label="Notifications and Messages"
                    aria-expanded={openActionMenu === "bell"}
                    onClick={() => setOpenActionMenu((prev) => (prev === "bell" ? null : "bell"))}
                    className={cn(
                      "p-2 rounded-lg hover:bg-muted transition-colors relative",
                      openActionMenu === "bell" && "bg-muted"
                    )}
                  >
                    <Bell className="h-5 w-5 text-muted-foreground" />
                    {totalUnread > 0 && (
                      <span className="absolute -top-0.5 -right-0.5 h-4 min-w-4 px-1 bg-red-500 text-white text-[10px] rounded-full flex items-center justify-center font-medium">
                        {totalUnread}
                      </span>
                    )}
                  </button>

                  {openActionMenu === "bell" && (
                    <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white border border-border rounded-xl shadow-xl z-50 overflow-hidden">
                      <div className="flex items-center justify-between px-4 py-3 border-b border-border">
                        <span className="text-sm font-semibold text-foreground">
                          Notifications & Inbox
                        </span>
                        {totalUnread > 0 && (
                          <button
                            type="button"
                            onClick={() => {
                              setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
                              setConversations((prev) => prev.map((c) => ({ ...c, unreadCount: 0 })));
                            }}
                            className="inline-flex items-center gap-1 text-xs text-primary hover:underline"
                          >
                            <CheckCheck className="h-3.5 w-3.5" />
                            Mark all read
                          </button>
                        )}
                      </div>

                      {/* Tabs */}
                      <div className="grid grid-cols-2 border-b border-border text-xs font-medium">
                        <button
                          type="button"
                          onClick={() => setBellTab("alerts")}
                          className={cn(
                            "py-2.5 transition-colors",
                            bellTab === "alerts"
                              ? "text-primary border-b-2 border-primary bg-primary/5"
                              : "text-muted-foreground hover:text-foreground"
                          )}
                        >
                          Alerts ({unreadAlerts})
                        </button>
                        <button
                          type="button"
                          onClick={() => setBellTab("messages")}
                          className={cn(
                            "py-2.5 transition-colors flex items-center justify-center gap-1.5",
                            bellTab === "messages"
                              ? "text-primary border-b-2 border-primary bg-primary/5"
                              : "text-muted-foreground hover:text-foreground"
                          )}
                        >
                          <MessageSquare className="h-3.5 w-3.5" />
                          Messages ({unreadMessages})
                        </button>
                      </div>

                      {bellTab === "alerts" ? (
                        <div className="max-h-72 overflow-y-auto divide-y divide-border">
                          {effectiveNotifications.length === 0 ? (
                            <p className="p-6 text-center text-xs text-muted-foreground">No alerts yet</p>
                          ) : (
                            effectiveNotifications.map((note) => (
                            <button
                              key={note.id}
                              type="button"
                              onClick={() =>
                                setNotifications((prev) =>
                                  prev.map((n) => (n.id === note.id ? { ...n, isRead: true } : n))
                                )
                              }
                              className={cn(
                                "w-full text-left p-3 hover:bg-muted/40 transition-colors flex items-start gap-2.5",
                                !note.isRead && "bg-blue-50/40"
                              )}
                            >
                              <span
                                className={cn(
                                  "w-2 h-2 rounded-full mt-1.5 shrink-0",
                                  note.isRead ? "bg-gray-300" : "bg-primary"
                                )}
                              />
                              <div className="flex-1 min-w-0">
                                <p className="text-xs font-semibold text-foreground">{note.title}</p>
                                <p className="text-[11px] text-muted-foreground line-clamp-2 mt-0.5">{note.message}</p>
                                <p className="text-[10px] text-muted-foreground mt-1">{timeAgo(note.createdAt)}</p>
                              </div>
                            </button>
                            ))
                          )}
                        </div>
                      ) : (
                        <div className="max-h-72 overflow-y-auto divide-y divide-border">
                          {effectiveConversations.length === 0 ? (
                            <p className="p-6 text-center text-xs text-muted-foreground">No messages yet</p>
                          ) : (
                            effectiveConversations.map((conv) => {
                            const peer = conv.participants.find((p) => p.userId !== "u1") ?? conv.participants[0];
                            return (
                              <Link
                                key={conv.id}
                                href="/messages"
                                onClick={() => {
                                  setConversations((prev) =>
                                    prev.map((c) => (c.id === conv.id ? { ...c, unreadCount: 0 } : c))
                                  );
                                  setOpenActionMenu(null);
                                }}
                                className={cn(
                                  "flex items-start gap-3 p-3 hover:bg-muted/40 transition-colors",
                                  conv.unreadCount > 0 && "bg-orange-50/40"
                                )}
                              >
                                <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 text-xs font-bold flex items-center justify-center shrink-0">
                                  {peer.name[0]}
                                </div>
                                <div className="flex-1 min-w-0">
                                  <div className="flex items-center justify-between gap-2">
                                    <p className="text-xs font-semibold text-foreground truncate">{peer.name}</p>
                                    {conv.unreadCount > 0 && (
                                      <span className="h-4 min-w-4 px-1 bg-orange-500 text-white text-[10px] rounded-full flex items-center justify-center font-medium">
                                        {conv.unreadCount}
                                      </span>
                                    )}
                                  </div>
                                  <p className="text-[10px] text-muted-foreground truncate">{peer.companyName}</p>
                                  <p className="text-[11px] text-muted-foreground line-clamp-1 mt-0.5">
                                    {conv.lastMessage?.content}
                                  </p>
                                </div>
                              </Link>
                            );
                          })
                          )}
                        </div>
                      )}

                      <div className="border-t border-border px-4 py-2.5 bg-muted/20 flex items-center justify-between">
                        <Link
                          href="/messages"
                          onClick={() => setOpenActionMenu(null)}
                          className="text-xs font-semibold text-primary hover:underline"
                        >
                          Open Messages Inbox →
                        </Link>
                        <Link
                          href={dashboardPath}
                          onClick={() => setOpenActionMenu(null)}
                          className="text-xs text-muted-foreground hover:text-foreground"
                        >
                          Dashboard
                        </Link>
                      </div>
                    </div>
                  )}
                </div>

                {/* User Menu */}
                <div className="relative hidden md:block">
                  <button
                    type="button"
                    onClick={() => setOpenActionMenu((prev) => (prev === "user" ? null : "user"))}
                    className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-muted transition-colors"
                  >
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-blue-700 flex items-center justify-center text-white text-xs font-bold">
                      {user.firstName[0]}{user.lastName[0]}
                    </div>
                    <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
                  </button>
                  {openActionMenu === "user" && (
                    <div className="absolute right-0 mt-1 w-48 bg-white border border-border rounded-xl shadow-lg py-1 z-50">
                      <div className="px-4 py-2 border-b border-border">
                        <p className="text-sm font-medium text-foreground">{user.firstName} {user.lastName}</p>
                        <p className="text-xs text-muted-foreground">{user.email}</p>
                      </div>
                      <Link href={dashboardPath} onClick={() => setOpenActionMenu(null)} className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-muted transition-colors">
                        <LayoutDashboard className="h-4 w-4" /> Dashboard
                      </Link>
                      <button onClick={() => { logout(); setOpenActionMenu(null); router.push('/'); }} className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors">
                        <LogOut className="h-4 w-4" /> Sign Out
                      </button>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <Link href="/login" aria-label="Sign In" className="hidden md:flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-muted transition-colors">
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
                      {t.nav[link.label] ?? link.label}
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
                {t.helpCenter}
              </Link>
              {/* Temporarily hidden while user works on Trade Insights later */}
            </div>

            <div ref={prefMenuRef} className="ml-auto flex items-center gap-1.5 2xl:gap-2.5 text-xs text-muted-foreground shrink-0">
              {/* Language Selector */}
              <div className="relative group">
                <button
                  type="button"
                  aria-expanded={openPrefMenu === "language"}
                  aria-haspopup="menu"
                  onClick={() => setOpenPrefMenu((prev) => (prev === "language" ? null : "language"))}
                  className={cn(
                    "flex items-center gap-1 px-1.5 py-1 rounded-md hover:text-primary hover:bg-muted/60 transition-colors whitespace-nowrap",
                    openPrefMenu === "language" && "text-primary bg-muted/60"
                  )}
                >
                  <Globe className="h-3.5 w-3.5" />
                  <span>{activeLanguage.name}</span>
                  <ChevronDown className={cn("h-3 w-3 transition-transform", openPrefMenu === "language" && "rotate-180")} />
                </button>
                <div
                  role="menu"
                  className={cn(
                    "absolute right-0 top-full pt-1 z-50",
                    openPrefMenu === "language" ? "block" : "hidden group-hover:block"
                  )}
                >
                  <div className="bg-white rounded-lg shadow-lg border border-border p-1 min-w-[140px]">
                    {LANGUAGES.map((lang) => (
                      <button
                        key={lang.code}
                        type="button"
                        role="menuitem"
                        onClick={() => {
                          setLanguage(lang.code as LanguageCode);
                          setOpenPrefMenu(null);
                        }}
                        className={cn(
                          "flex items-center gap-2 w-full px-3 py-1.5 text-xs hover:bg-muted rounded transition-colors text-foreground",
                          language === lang.code && "bg-muted font-medium text-primary"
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
                  aria-expanded={openPrefMenu === "currency"}
                  aria-haspopup="menu"
                  onClick={() => setOpenPrefMenu((prev) => (prev === "currency" ? null : "currency"))}
                  className={cn(
                    "flex items-center gap-1 px-1.5 py-1 rounded-md hover:text-primary hover:bg-muted/60 transition-colors whitespace-nowrap",
                    openPrefMenu === "currency" && "text-primary bg-muted/60"
                  )}
                >
                  <span className="font-semibold">{activeCurrency.symbol}</span>
                  <span>{currency}</span>
                  <ChevronDown className={cn("h-3 w-3 transition-transform", openPrefMenu === "currency" && "rotate-180")} />
                </button>
                <div
                  role="menu"
                  className={cn(
                    "absolute right-0 top-full pt-1 z-50",
                    openPrefMenu === "currency" ? "block" : "hidden group-hover:block"
                  )}
                >
                  <div className="bg-white rounded-lg shadow-lg border border-border p-1 min-w-[155px]">
                    {CURRENCIES.map((cur) => (
                      <button
                        key={cur.code}
                        type="button"
                        role="menuitem"
                        onClick={() => {
                          setCurrency(cur.code as CurrencyCode);
                          setOpenPrefMenu(null);
                        }}
                        className={cn(
                          "flex items-center gap-2 w-full px-3 py-1.5 text-xs hover:bg-muted rounded transition-colors text-foreground",
                          currency === cur.code && "bg-muted font-medium text-primary"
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
                    <LogIn className="h-3.5 w-3.5" /> {t.signIn}
                  </Link>
                  <Link
                    href="/register"
                    className="flex items-center gap-1 bg-primary text-primary-foreground px-2.5 py-1 rounded-full hover:bg-brand-700 transition-colors font-medium whitespace-nowrap"
                  >
                    <UserPlus className="h-3.5 w-3.5" /> {t.joinFree}
                  </Link>
                </>
              )}

              <span className="text-border">|</span>

              <Link
                href="/register?type=supplier"
                className="text-xs 2xl:text-[13px] font-medium text-orange-600 hover:text-orange-700 transition-colors whitespace-nowrap"
              >
                {t.becomeSupplier}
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
              <form
                onSubmit={handleSearchSubmit}
                className="flex border border-border rounded-xl overflow-hidden focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20"
              >
                <Search className="ml-3 mt-2.5 h-4 w-4 text-muted-foreground shrink-0" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t.searchPlaceholder}
                  className="flex-1 px-3 py-2.5 text-sm outline-none"
                  autoFocus
                />
                <button
                  type="button"
                  aria-label="Visual product search"
                  title="Search by image (TradeVerse Lens)"
                  onClick={() => {
                    setSearchOpen(false);
                    setVisualSearchOpen(true);
                  }}
                  className="px-2.5 text-muted-foreground hover:text-primary transition-colors"
                >
                  <ScanSearch className="h-4 w-4" />
                </button>
                <button type="submit" className="bg-primary text-primary-foreground px-4 text-sm font-medium">
                  {t.search}
                </button>
              </form>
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
                  {/* Trade Insights temporarily hidden from menu */}
                </div>

                <hr className="my-4 border-border" />

                {/* Language & Currency */}
                <div className="grid grid-cols-2 gap-2 mb-4">
                  <label className="flex flex-col gap-1 text-xs text-muted-foreground">
                    <span>Language</span>
                    <select
                      value={language}
                      onChange={(e) => setLanguage(e.target.value as LanguageCode)}
                      className="w-full rounded-lg border border-border bg-white px-2.5 py-2 text-xs font-medium text-foreground outline-none focus:border-primary"
                    >
                      {LANGUAGES.map((lang) => (
                        <option key={lang.code} value={lang.code}>
                          {lang.flag} {lang.name}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="flex flex-col gap-1 text-xs text-muted-foreground">
                    <span>Currency</span>
                    <select
                      value={currency}
                      onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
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

      {/* TradeVerse Lens Visual Product Recognition Modal */}
      <VisualSearchModal
        open={visualSearchOpen}
        onClose={() => setVisualSearchOpen(false)}
        onSelectKeyword={(keyword) => {
          setSearchQuery(keyword);
          router.push(`/products?search=${encodeURIComponent(keyword)}`);
        }}
      />
    </header>
  );
}
