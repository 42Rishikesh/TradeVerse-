"use client";

import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { MOCK_PRODUCTS } from "@/lib/mock-data";
import { CATEGORIES, COUNTRIES } from "@/lib/constants";
import {
  filterAndSortProducts,
  getProductFacets,
  type ProductSortOption,
} from "@/lib/product-filters";
import { ProductCard } from "@/components/products/product-card";
import {
  ProductFilters,
  EMPTY_PRODUCT_FILTERS,
  type ProductFiltersValue,
} from "@/components/products/product-filters";
import {
  Search, SlidersHorizontal, Grid3X3, List, ChevronDown, X,
  ChevronLeft, ChevronRight, Home, Loader2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { Product, CompanyBrief } from "@/lib/types";

interface ApiProductRecord {
  id: string;
  companyId?: string;
  company_id?: string;
  company?: CompanyBrief;
  categoryId?: string;
  category_id?: string;
  title: string;
  slug: string;
  description?: string;
  priceMin?: number;
  price_min?: number;
  priceMax?: number;
  price_max?: number;
  currency?: string;
  moq?: number;
  moqUnit?: string;
  moq_unit?: string;
  leadTime?: string;
  lead_time?: string;
  countryOfOrigin?: string;
  country_of_origin?: string;
  countryFlag?: string;
  country_flag?: string;
  images?: string | string[] | null;
  viewCount?: number;
  view_count?: number;
  inquiryCount?: number;
  inquiry_count?: number;
  rating?: number;
  reviewCount?: number;
  review_count?: number;
  isFeatured?: boolean;
  is_featured?: boolean;
  tags?: string | string[] | null;
  createdAt?: string;
  created_at?: string;
  updatedAt?: string;
  updated_at?: string;
}

export default function ProductsPage() {
  const [view, setView] = useState<"grid" | "list">("grid");
  const [sortBy, setSortBy] = useState<ProductSortOption>("newest");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [filters, setFilters] = useState<ProductFiltersValue>(EMPTY_PRODUCT_FILTERS);
  const [currentPage, setCurrentPage] = useState(1);
  const [apiProducts, setApiProducts] = useState<ApiProductRecord[] | null>(null);
  const [loadedKey, setLoadedKey] = useState("");
  const perPage = 24;
  const requestKey = `${debouncedSearch}|${sortBy}`;
  const loading = loadedKey !== requestKey;

  // Sync initial ?search=, ?category=, ?country= params from URL
  useEffect(() => {
    const sp = new URLSearchParams(window.location.search);
    const initialSearch = sp.get("search");
    const initialCategory = sp.get("category");
    const initialCountry = sp.get("country");
    if (!initialSearch && !initialCategory && !initialCountry) return;

    const id = setTimeout(() => {
      if (initialSearch) {
        setSearchQuery(initialSearch);
        setDebouncedSearch(initialSearch);
      }
      if (initialCategory || initialCountry) {
        setFilters((prev) => ({
          ...prev,
          categories: initialCategory ? [initialCategory.toLowerCase()] : prev.categories,
          countries: initialCountry ? [initialCountry.toUpperCase()] : prev.countries,
        }));
      }
    }, 0);
    return () => clearTimeout(id);
  }, []);

  // Debounce search
  useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(searchQuery), 300);
    return () => clearTimeout(t);
  }, [searchQuery]);

  // Fetch products from API
  useEffect(() => {
    let active = true;
    const sp = new URLSearchParams();
    if (debouncedSearch) sp.set("search", debouncedSearch);
    sp.set("sort", sortBy);
    sp.set("page", "1");
    sp.set("limit", String(perPage));

    fetch(`/api/products?${sp.toString()}`)
      .then((r) => r.json())
      .then((data) => {
        if (!active) return;
        setApiProducts(data.products || []);
        setLoadedKey(requestKey);
      })
      .catch(() => {
        if (!active) return;
        setApiProducts(null);
        setLoadedKey(requestKey);
      });

    return () => {
      active = false;
    };
  }, [debouncedSearch, sortBy, requestKey]);

  // Build unified catalog from API + curated MOCK_PRODUCTS
  const catalogProducts: Product[] = useMemo(() => {
    if (apiProducts && apiProducts.length > 0) {
      const mappedApi: Product[] = apiProducts
        .map((p: ApiProductRecord) => {
          const mockMatch = MOCK_PRODUCTS.find((m) => m.slug === p.slug);
          const parsedImages = p.images
            ? typeof p.images === "string"
              ? (JSON.parse(p.images) as string[])
              : p.images
            : [];
          const resolvedImages = parsedImages.length > 0 ? parsedImages : mockMatch?.images ?? [];
          if (resolvedImages.length === 0) return null;

          const parsedTags = p.tags
            ? typeof p.tags === "string"
              ? (JSON.parse(p.tags) as string[])
              : p.tags
            : [];
          return {
            id: p.id,
            companyId: p.companyId || p.company_id || mockMatch?.companyId || "",
            company:
              p.company ||
              mockMatch?.company || {
                id: p.companyId || p.company_id || "",
                name: "Verified Supplier",
                slug: "supplier",
                logoUrl: "",
                country: p.countryOfOrigin || p.country_of_origin || "",
                countryFlag: p.countryFlag || p.country_flag || "🌍",
                isVerified: true,
                isPremium: false,
                verificationLevel: "verified",
                responseRate: 95,
                rating: 4.5,
              },
            categoryId: p.categoryId || p.category_id || mockMatch?.categoryId || "",
            category: mockMatch?.category || {
              id: p.categoryId || p.category_id || "",
              name: "Industrial Supply",
              slug: "industrial",
            },
            title: p.title,
            slug: p.slug,
            description: p.description || mockMatch?.description || "",
            priceMin: p.priceMin ?? p.price_min ?? 0,
            priceMax: p.priceMax ?? p.price_max ?? 0,
            currency: p.currency || "USD",
            moq: p.moq || 1,
            moqUnit: p.moqUnit || p.moq_unit || "pieces",
            leadTime: p.leadTime || p.lead_time || "7-14 days",
            countryOfOrigin: p.countryOfOrigin || p.country_of_origin || "",
            countryFlag: p.countryFlag || p.country_flag || "🌍",
            images: resolvedImages,
            isActive: true,
            viewCount: p.viewCount ?? p.view_count ?? 0,
            inquiryCount: p.inquiryCount ?? p.inquiry_count ?? 0,
            rating: p.rating ?? mockMatch?.rating ?? 4.5,
            reviewCount: p.reviewCount ?? p.review_count ?? 0,
            isFeatured: p.isFeatured ?? p.is_featured ?? false,
            isTrending: mockMatch?.isTrending ?? false,
            tags: parsedTags.length > 0 ? parsedTags : mockMatch?.tags ?? [],
            createdAt: p.createdAt || p.created_at || "",
            updatedAt: p.updatedAt || p.updated_at || "",
          };
        })
        .filter((item): item is Product => item !== null);

      const seenSlugs = new Set(mappedApi.map((item) => item.slug));
      const additionalCatalog = MOCK_PRODUCTS.filter((m) => !seenSlugs.has(m.slug));
      return [...mappedApi, ...additionalCatalog];
    }

    return MOCK_PRODUCTS;
  }, [apiProducts]);

  const facets = useMemo(() => getProductFacets(catalogProducts), [catalogProducts]);

  // Apply search, sidebar filters, and sorting cleanly
  const products: Product[] = useMemo(() => {
    const parsedPriceMin = filters.priceMin.trim() ? Number(filters.priceMin) : null;
    const parsedPriceMax = filters.priceMax.trim() ? Number(filters.priceMax) : null;
    const parsedMoqMin = filters.moqMin.trim() ? Number(filters.moqMin) : null;
    const parsedMoqMax = filters.moqMax.trim() ? Number(filters.moqMax) : null;

    return filterAndSortProducts(catalogProducts, {
      search: debouncedSearch,
      categories: filters.categories,
      countries: filters.countries,
      priceMin: parsedPriceMin,
      priceMax: parsedPriceMax,
      moqMin: parsedMoqMin,
      moqMax: parsedMoqMax,
      minRating: filters.minRating,
      verifiedOnly: filters.verifiedOnly,
      sortBy,
    });
  }, [catalogProducts, debouncedSearch, filters, sortBy]);

  const totalProducts = products.length;
  const totalPages = Math.max(1, Math.ceil(totalProducts / perPage));
  const safePage = Math.min(currentPage, totalPages);
  const startItem = totalProducts === 0 ? 0 : (safePage - 1) * perPage + 1;
  const endItem = Math.min(safePage * perPage, totalProducts);
  const pagedProducts = products.slice((safePage - 1) * perPage, safePage * perPage);

  const handleFilterChange = (next: ProductFiltersValue) => {
    setFilters(next);
    setCurrentPage(1);
  };

  const resetAllFilters = () => {
    setSearchQuery("");
    setDebouncedSearch("");
    setFilters(EMPTY_PRODUCT_FILTERS);
    setCurrentPage(1);
  };

  const activeFilterCount =
    filters.categories.length +
    filters.countries.length +
    (filters.priceMin ? 1 : 0) +
    (filters.priceMax ? 1 : 0) +
    (filters.moqMin ? 1 : 0) +
    (filters.moqMax ? 1 : 0) +
    (filters.minRating > 0 ? 1 : 0) +
    (filters.verifiedOnly ? 1 : 0);

  // Build page numbers
  const pageNumbers = useMemo(() => {
    const pages: number[] = [];
    const maxButtons = 5;
    let start = Math.max(1, safePage - Math.floor(maxButtons / 2));
    const end = Math.min(totalPages, start + maxButtons - 1);
    start = Math.max(1, end - maxButtons + 1);
    for (let i = start; i <= end; i++) pages.push(i);
    return pages;
  }, [safePage, totalPages]);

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
                placeholder="Search products by title, category, supplier, country, or keyword..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full pl-11 pr-4 py-2.5 border border-border rounded-xl text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
              />
            </div>
            {searchQuery && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setDebouncedSearch("");
                  setCurrentPage(1);
                }}
                className="px-4 py-2.5 border border-border rounded-xl text-sm font-medium hover:bg-muted transition-colors"
              >
                Clear
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="container-wide py-6">
        <div className="flex gap-6">
          {/* Sidebar Filters - Desktop */}
          <div className="hidden lg:block w-72 shrink-0">
            <div className="sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto pr-1">
              <ProductFilters
                filters={filters}
                onFilterChange={handleFilterChange}
                categoryCounts={facets.categoryCounts}
                countryCounts={facets.countryCounts}
              />
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 min-w-0">
            {/* Toolbar */}
            <div className="flex items-center justify-between mb-4 bg-white rounded-xl border border-border p-3">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setFiltersOpen(true)}
                  className="lg:hidden flex items-center gap-1.5 px-3 py-2 border border-border rounded-lg text-sm font-medium hover:bg-muted transition-colors"
                >
                  <SlidersHorizontal className="h-4 w-4" /> Filters
                  {activeFilterCount > 0 && (
                    <span className="bg-primary text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                      {activeFilterCount}
                    </span>
                  )}
                </button>
                <span className="text-sm text-muted-foreground">
                  {loading ? (
                    <span className="flex items-center gap-1.5">
                      <Loader2 className="h-3.5 w-3.5 animate-spin" /> Loading...
                    </span>
                  ) : (
                    <>
                      Showing{" "}
                      <span className="font-semibold text-foreground">
                        {startItem}-{endItem}
                      </span>{" "}
                      of <span className="font-semibold text-foreground">{totalProducts}</span> products
                    </>
                  )}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="relative">
                  <select
                    aria-label="Sort products"
                    value={sortBy}
                    onChange={(e) => {
                      setSortBy(e.target.value as ProductSortOption);
                      setCurrentPage(1);
                    }}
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
                  <button
                    type="button"
                    aria-label="Grid view"
                    onClick={() => setView("grid")}
                    className={cn(
                      "p-2 transition-colors",
                      view === "grid" ? "bg-primary text-white" : "hover:bg-muted"
                    )}
                  >
                    <Grid3X3 className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="List view"
                    onClick={() => setView("list")}
                    className={cn(
                      "p-2 transition-colors",
                      view === "list" ? "bg-primary text-white" : "hover:bg-muted"
                    )}
                  >
                    <List className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Active Filter Chips */}
            {(activeFilterCount > 0 || debouncedSearch) && (
              <div className="flex flex-wrap items-center gap-2 mb-4">
                {debouncedSearch && (
                  <span className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-700 border border-blue-200 px-3 py-1 rounded-full text-xs font-medium">
                    Search: &ldquo;{debouncedSearch}&rdquo;
                    <button
                      type="button"
                      onClick={() => {
                        setSearchQuery("");
                        setDebouncedSearch("");
                      }}
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                )}
                {filters.categories.map((catSlug) => {
                  const catName = CATEGORIES.find((c) => c.slug === catSlug)?.name || catSlug;
                  return (
                    <span
                      key={catSlug}
                      className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-700 border border-blue-200 px-3 py-1 rounded-full text-xs font-medium"
                    >
                      {catName}
                      <button
                        type="button"
                        onClick={() =>
                          handleFilterChange({
                            ...filters,
                            categories: filters.categories.filter((c) => c !== catSlug),
                          })
                        }
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </span>
                  );
                })}
                {filters.countries.map((code) => {
                  const cName = COUNTRIES.find((c) => c.code === code)?.name || code;
                  return (
                    <span
                      key={code}
                      className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-700 border border-emerald-200 px-3 py-1 rounded-full text-xs font-medium"
                    >
                      Origin: {cName}
                      <button
                        type="button"
                        onClick={() =>
                          handleFilterChange({
                            ...filters,
                            countries: filters.countries.filter((c) => c !== code),
                          })
                        }
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </span>
                  );
                })}
                {(filters.priceMin || filters.priceMax) && (
                  <span className="inline-flex items-center gap-1.5 bg-purple-50 text-purple-700 border border-purple-200 px-3 py-1 rounded-full text-xs font-medium">
                    Price: ${filters.priceMin || "0"} – ${filters.priceMax || "∞"}
                    <button
                      type="button"
                      onClick={() =>
                        handleFilterChange({ ...filters, priceMin: "", priceMax: "" })
                      }
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                )}
                {(filters.moqMin || filters.moqMax) && (
                  <span className="inline-flex items-center gap-1.5 bg-orange-50 text-orange-700 border border-orange-200 px-3 py-1 rounded-full text-xs font-medium">
                    MOQ: {filters.moqMin || "1"} – {filters.moqMax || "∞"}
                    <button
                      type="button"
                      onClick={() => handleFilterChange({ ...filters, moqMin: "", moqMax: "" })}
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                )}
                {filters.minRating > 0 && (
                  <span className="inline-flex items-center gap-1.5 bg-amber-50 text-amber-700 border border-amber-200 px-3 py-1 rounded-full text-xs font-medium">
                    Rating: {filters.minRating}★+
                    <button
                      type="button"
                      onClick={() => handleFilterChange({ ...filters, minRating: 0 })}
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                )}
                {filters.verifiedOnly && (
                  <span className="inline-flex items-center gap-1.5 bg-green-50 text-green-700 border border-green-200 px-3 py-1 rounded-full text-xs font-medium">
                    Verified Only
                    <button
                      type="button"
                      onClick={() => handleFilterChange({ ...filters, verifiedOnly: false })}
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                )}
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="text-xs font-semibold text-primary hover:underline ml-1"
                >
                  Clear All
                </button>
              </div>
            )}

            {/* Product Grid/List */}
            {loading ? (
              <div className="flex items-center justify-center py-20">
                <div className="text-center">
                  <Loader2 className="h-8 w-8 animate-spin text-primary mx-auto mb-3" />
                  <p className="text-sm text-muted-foreground">Loading products...</p>
                </div>
              </div>
            ) : pagedProducts.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-2xl border border-border">
                <p className="text-lg font-semibold text-foreground">No products found</p>
                <p className="text-sm text-muted-foreground mt-1 mb-4">
                  Try adjusting your search or sidebar filters
                </p>
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="bg-primary hover:bg-primary/90 text-white px-5 py-2 rounded-xl text-sm font-semibold transition-colors"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div
                className={cn(
                  view === "grid"
                    ? "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5"
                    : "flex flex-col gap-4"
                )}
              >
                {pagedProducts.map((product, index) => (
                  <ProductCard key={product.id} product={product} index={index} view={view} />
                ))}
              </div>
            )}

            {/* Pagination */}
            {!loading && totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 mt-10">
                <button
                  type="button"
                  onClick={() => setCurrentPage(Math.max(1, safePage - 1))}
                  disabled={safePage === 1}
                  className="p-2 rounded-lg border border-border hover:bg-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                {pageNumbers.map((page) => (
                  <button
                    type="button"
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={cn(
                      "w-10 h-10 rounded-lg text-sm font-medium transition-colors",
                      page === safePage
                        ? "bg-primary text-white"
                        : "border border-border hover:bg-white"
                    )}
                  >
                    {page}
                  </button>
                ))}
                {totalPages > pageNumbers[pageNumbers.length - 1] && (
                  <span className="text-muted-foreground px-2">...</span>
                )}
                <button
                  type="button"
                  onClick={() => setCurrentPage(Math.min(totalPages, safePage + 1))}
                  disabled={safePage === totalPages}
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
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 lg:hidden"
          >
            <div className="absolute inset-0 bg-black/30" onClick={() => setFiltersOpen(false)} />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="absolute left-0 top-0 bottom-0 w-[320px] bg-white overflow-y-auto"
            >
              <div className="p-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold">Filters</h3>
                  <button
                    type="button"
                    onClick={() => setFiltersOpen(false)}
                    className="p-2 hover:bg-muted rounded-lg transition-colors"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
                <ProductFilters
                  filters={filters}
                  onFilterChange={handleFilterChange}
                  categoryCounts={facets.categoryCounts}
                  countryCounts={facets.countryCounts}
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
