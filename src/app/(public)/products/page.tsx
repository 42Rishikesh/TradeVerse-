"use client";

import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { MOCK_PRODUCTS } from "@/lib/mock-data";
import { ProductCard } from "@/components/products/product-card";
import { ProductFilters } from "@/components/products/product-filters";
import {
  Search, SlidersHorizontal, Grid3X3, List, ChevronDown, X,
  ChevronLeft, ChevronRight, Home, Loader2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { Product } from "@/lib/types";

export default function ProductsPage() {
  const [view, setView] = useState<"grid" | "list">("grid");
  const [sortBy, setSortBy] = useState("newest");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [apiProducts, setApiProducts] = useState<any[] | null>(null);
  const [apiPagination, setApiPagination] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const perPage = 12;

  // Debounce search
  useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(searchQuery), 400);
    return () => clearTimeout(t);
  }, [searchQuery]);

  // Fetch products from API
  useEffect(() => {
    setLoading(true);
    const sp = new URLSearchParams();
    if (debouncedSearch) sp.set("search", debouncedSearch);
    sp.set("sort", sortBy);
    sp.set("page", String(currentPage));
    sp.set("limit", String(perPage));

    fetch(`/api/products?${sp.toString()}`)
      .then((r) => r.json())
      .then((data) => {
        setApiProducts(data.products || []);
        setApiPagination(data.pagination || null);
        setLoading(false);
      })
      .catch(() => {
        setApiProducts(null); // fallback to mock
        setLoading(false);
      });
  }, [debouncedSearch, sortBy, currentPage]);

  // Map API products to the Product type the card expects, with fallback
  const products: Product[] = useMemo(() => {
    if (apiProducts && apiProducts.length > 0) {
      return apiProducts.map((p: any) => ({
        id: p.id,
        companyId: p.companyId || p.company_id,
        company: p.company || { id: p.companyId || p.company_id, name: "Supplier", slug: "supplier", country: p.countryOfOrigin || p.country_of_origin || "", countryFlag: p.countryFlag || p.country_flag || "🌍", isVerified: true, isPremium: false, responseRate: 95, rating: 4.5 },
        categoryId: p.categoryId || p.category_id || "",
        category: { id: p.categoryId || p.category_id || "", name: "Category", slug: "category" },
        title: p.title,
        slug: p.slug,
        description: p.description || "",
        priceMin: p.priceMin ?? p.price_min ?? 0,
        priceMax: p.priceMax ?? p.price_max ?? 0,
        currency: p.currency || "USD",
        moq: p.moq || 1,
        moqUnit: p.moqUnit || p.moq_unit || "pieces",
        leadTime: p.leadTime || p.lead_time || "7-14 days",
        countryOfOrigin: p.countryOfOrigin || p.country_of_origin || "",
        countryFlag: p.countryFlag || p.country_flag || "🌍",
        images: p.images ? (typeof p.images === "string" ? JSON.parse(p.images) : p.images) : [],
        isActive: true,
        viewCount: p.viewCount ?? p.view_count ?? 0,
        inquiryCount: p.inquiryCount ?? p.inquiry_count ?? 0,
        rating: p.rating ?? 4.5,
        reviewCount: p.reviewCount ?? p.review_count ?? 0,
        isFeatured: p.isFeatured ?? p.is_featured ?? false,
        isTrending: false,
        tags: p.tags ? (typeof p.tags === "string" ? JSON.parse(p.tags) : p.tags) : [],
        createdAt: p.createdAt || p.created_at || "",
        updatedAt: p.updatedAt || p.updated_at || "",
      }));
    }
    // Fallback to mock data
    return MOCK_PRODUCTS;
  }, [apiProducts]);

  const totalProducts = apiPagination?.total ?? products.length;
  const totalPages = apiPagination?.totalPages ?? Math.ceil(totalProducts / perPage);
  const startItem = (currentPage - 1) * perPage + 1;
  const endItem = Math.min(currentPage * perPage, totalProducts);

  // Build page numbers
  const pageNumbers = useMemo(() => {
    const pages: number[] = [];
    const maxButtons = 5;
    let start = Math.max(1, currentPage - Math.floor(maxButtons / 2));
    const end = Math.min(totalPages, start + maxButtons - 1);
    start = Math.max(1, end - maxButtons + 1);
    for (let i = start; i <= end; i++) pages.push(i);
    return pages;
  }, [currentPage, totalPages]);

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-border">
        <div className="container-wide py-3">
          <nav className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-primary transition-colors flex items-center gap-1">
              <Home className="h-3.5 w-3.5" /> Home
            </Link>
            <span>/</span>
            <span className="text-foreground font-medium">Products</span>
          </nav>
        </div>
      </div>

      {/* Search Bar */}
      <div className="bg-white border-b border-border">
        <div className="container-wide py-4">
          <div className="flex items-center gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
                className="w-full pl-11 pr-4 py-2.5 border border-border rounded-xl text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
              />
            </div>
            <button
              onClick={() => setCurrentPage(1)}
              className="bg-primary hover:bg-primary/90 text-white px-6 py-2.5 rounded-xl text-sm font-semibold transition-colors"
            >
              Search
            </button>
          </div>
        </div>
      </div>

      <div className="container-wide py-6">
        <div className="flex gap-6">
          {/* Sidebar Filters - Desktop */}
          <div className="hidden lg:block w-72 shrink-0">
            <div className="sticky top-40">
              <ProductFilters />
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 min-w-0">
            {/* Toolbar */}
            <div className="flex items-center justify-between mb-5 bg-white rounded-xl border border-border p-3">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setFiltersOpen(true)}
                  className="lg:hidden flex items-center gap-1.5 px-3 py-2 border border-border rounded-lg text-sm font-medium hover:bg-muted transition-colors"
                >
                  <SlidersHorizontal className="h-4 w-4" /> Filters
                </button>
                <span className="text-sm text-muted-foreground">
                  {loading ? (
                    <span className="flex items-center gap-1.5"><Loader2 className="h-3.5 w-3.5 animate-spin" /> Loading...</span>
                  ) : (
                    <>Showing <span className="font-semibold text-foreground">{startItem}-{endItem}</span> of{" "}
                    <span className="font-semibold text-foreground">{totalProducts.toLocaleString("en-US")}</span> products</>
                  )}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="relative">
                  <select
                    value={sortBy}
                    onChange={(e) => { setSortBy(e.target.value); setCurrentPage(1); }}
                    className="appearance-none bg-white border border-border rounded-lg px-3 py-2 pr-8 text-sm outline-none focus:border-primary cursor-pointer"
                  >
                    <option value="newest">Newest</option>
                    <option value="popular">Most Popular</option>
                    <option value="price_asc">Price: Low to High</option>
                    <option value="price_desc">Price: High to Low</option>
                    <option value="rating">Highest Rating</option>
                  </select>
                  <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground pointer-events-none" />
                </div>
                <div className="hidden sm:flex border border-border rounded-lg overflow-hidden">
                  <button onClick={() => setView("grid")} className={cn("p-2 transition-colors", view === "grid" ? "bg-primary text-white" : "hover:bg-muted")}>
                    <Grid3X3 className="h-4 w-4" />
                  </button>
                  <button onClick={() => setView("list")} className={cn("p-2 transition-colors", view === "list" ? "bg-primary text-white" : "hover:bg-muted")}>
                    <List className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Product Grid/List */}
            {loading ? (
              <div className="flex items-center justify-center py-20">
                <div className="text-center">
                  <Loader2 className="h-8 w-8 animate-spin text-primary mx-auto mb-3" />
                  <p className="text-sm text-muted-foreground">Loading products...</p>
                </div>
              </div>
            ) : products.length === 0 ? (
              <div className="text-center py-20 bg-white rounded-2xl border border-border">
                <p className="text-lg font-semibold text-foreground">No products found</p>
                <p className="text-sm text-muted-foreground mt-1">Try adjusting your search or filters</p>
              </div>
            ) : (
              <div className={cn(
                view === "grid"
                  ? "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5"
                  : "flex flex-col gap-4"
              )}>
                {products.map((product, index) => (
                  <ProductCard key={product.id} product={product} index={index} view={view} />
                ))}
              </div>
            )}

            {/* Pagination */}
            {!loading && totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 mt-10">
                <button
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                  className="p-2 rounded-lg border border-border hover:bg-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                {pageNumbers.map((page) => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={cn(
                      "w-10 h-10 rounded-lg text-sm font-medium transition-colors",
                      page === currentPage ? "bg-primary text-white" : "border border-border hover:bg-white"
                    )}
                  >
                    {page}
                  </button>
                ))}
                {totalPages > pageNumbers[pageNumbers.length - 1] && (
                  <span className="text-muted-foreground px-2">...</span>
                )}
                <button
                  onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                  disabled={currentPage === totalPages}
                  className="p-2 rounded-lg border border-border hover:bg-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filters Drawer */}
      <AnimatePresence>
        {filtersOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 lg:hidden">
            <div className="absolute inset-0 bg-black/30" onClick={() => setFiltersOpen(false)} />
            <motion.div
              initial={{ x: "-100%" }} animate={{ x: 0 }} exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="absolute left-0 top-0 bottom-0 w-[320px] bg-white overflow-y-auto"
            >
              <div className="p-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold">Filters</h3>
                  <button onClick={() => setFiltersOpen(false)} className="p-2 hover:bg-muted rounded-lg transition-colors">
                    <X className="h-5 w-5" />
                  </button>
                </div>
                <ProductFilters />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
