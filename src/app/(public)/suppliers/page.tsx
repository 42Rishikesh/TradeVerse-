"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { MOCK_COMPANIES } from "@/lib/mock-data";
import { CATEGORIES, COUNTRIES } from "@/lib/constants";
import {
  filterAndSortSuppliers,
  getSupplierFacets,
  type SupplierSortOption,
} from "@/lib/supplier-filters";
import type { Company } from "@/lib/types";
import {
  Search, Home, ChevronRight, ShieldCheck, Award, Star, MapPin,
  Clock, Users, MessageSquare, Grid3X3, List, ChevronDown,
  SlidersHorizontal, X, CheckCircle2, Globe, Factory, Send,
} from "lucide-react";
import { cn } from "@/lib/utils";

const CERTIFICATION_OPTIONS = [
  "ISO 9001",
  "ISO 14001",
  "CE",
  "RoHS",
  "ISO 13485",
  "FSC",
  "HACCP",
  "GOTS",
  "UL",
  "API 600",
];

const VERIFICATION_OPTIONS = [
  { id: "gold", label: "Gold Verified" },
  { id: "premium", label: "Premium" },
  { id: "verified", label: "Verified" },
];

export default function SuppliersPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedCountries, setSelectedCountries] = useState<string[]>([]);
  const [cityFilter, setCityFilter] = useState("");
  const [selectedTiers, setSelectedTiers] = useState<string[]>([]);
  const [selectedCerts, setSelectedCerts] = useState<string[]>([]);
  const [minRating, setMinRating] = useState(0);
  const [minResponseRate, setMinResponseRate] = useState(0);
  const [minYearsInBusiness, setMinYearsInBusiness] = useState(0);
  const [selectedBusinessType, setSelectedBusinessType] = useState("");
  const [selectedIncoterm, setSelectedIncoterm] = useState("");
  const [sortBy, setSortBy] = useState<SupplierSortOption>("rating");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Quick Inquiry modal state
  const [inquirySupplier, setInquirySupplier] = useState<Company | null>(null);
  const [inquiryMessage, setInquiryMessage] = useState("");
  const [inquirySent, setInquirySent] = useState(false);

  // Sync URL query params (?search=, ?country=, ?category=) on mount
  useEffect(() => {
    const sp = new URLSearchParams(window.location.search);
    const initialSearch = sp.get("search");
    const initialCountry = sp.get("country");
    const initialCategory = sp.get("category");
    if (!initialSearch && !initialCountry && !initialCategory) return;

    const id = setTimeout(() => {
      if (initialSearch) setSearchQuery(initialSearch);
      if (initialCountry) setSelectedCountries([initialCountry.toUpperCase()]);
      if (initialCategory) setSelectedCategories([initialCategory.toLowerCase()]);
    }, 0);
    return () => clearTimeout(id);
  }, []);

  const facets = useMemo(() => getSupplierFacets(MOCK_COMPANIES), []);

  const suppliers = useMemo(
    () =>
      filterAndSortSuppliers(MOCK_COMPANIES, {
        search: searchQuery,
        categories: selectedCategories,
        countries: selectedCountries,
        city: cityFilter,
        verificationLevels: selectedTiers,
        minRating,
        minResponseRate,
        certifications: selectedCerts,
        minYearsInBusiness,
        businessType: selectedBusinessType,
        incoterm: selectedIncoterm,
        sortBy,
      }),
    [
      searchQuery,
      selectedCategories,
      selectedCountries,
      cityFilter,
      selectedTiers,
      minRating,
      minResponseRate,
      selectedCerts,
      minYearsInBusiness,
      selectedBusinessType,
      selectedIncoterm,
      sortBy,
    ]
  );

  const toggleItem = (list: string[], setter: (val: string[]) => void, value: string) => {
    setter(list.includes(value) ? list.filter((item) => item !== value) : [...list, value]);
  };

  const activeFilterCount =
    selectedCategories.length +
    selectedCountries.length +
    (cityFilter ? 1 : 0) +
    selectedTiers.length +
    selectedCerts.length +
    (minRating > 0 ? 1 : 0) +
    (minResponseRate > 0 ? 1 : 0) +
    (minYearsInBusiness > 0 ? 1 : 0) +
    (selectedBusinessType ? 1 : 0) +
    (selectedIncoterm ? 1 : 0);

  const clearAllFilters = () => {
    setSearchQuery("");
    setSelectedCategories([]);
    setSelectedCountries([]);
    setCityFilter("");
    setSelectedTiers([]);
    setSelectedCerts([]);
    setMinRating(0);
    setMinResponseRate(0);
    setMinYearsInBusiness(0);
    setSelectedBusinessType("");
    setSelectedIncoterm("");
  };

  const renderFilterPanel = () => (
    <div className="bg-white rounded-2xl border border-border p-5 space-y-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-primary" />
          <h2 className="font-semibold text-foreground text-base">Find Suppliers By</h2>
        </div>
        {(activeFilterCount > 0 || searchQuery) && (
          <button
            type="button"
            onClick={clearAllFilters}
            className="text-xs text-primary hover:text-primary/80 font-medium flex items-center gap-1"
          >
            <X className="h-3 w-3" /> Clear All
          </button>
        )}
      </div>

      {/* Category */}
      <div className="border-t border-border pt-4">
        <h3 className="text-sm font-semibold text-foreground mb-2.5">Industry Category</h3>
        <div className="space-y-1.5 max-h-52 overflow-y-auto pr-1">
          {CATEGORIES.filter((cat) => (facets.categoryCounts[cat.slug] ?? 0) > 0).map((cat) => (
            <label key={cat.id} className="flex items-center gap-2.5 cursor-pointer group">
              <input
                type="checkbox"
                checked={selectedCategories.includes(cat.slug)}
                onChange={() => toggleItem(selectedCategories, setSelectedCategories, cat.slug)}
                className="w-4 h-4 rounded border-border text-primary focus:ring-primary/20"
              />
              <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors flex-1 truncate">
                {cat.name}
              </span>
              <span className="text-xs text-muted-foreground font-medium">
                {facets.categoryCounts[cat.slug] ?? 0}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Location: Country + City */}
      <div className="border-t border-border pt-4">
        <h3 className="text-sm font-semibold text-foreground mb-2.5">Location (Country & City)</h3>
        <div className="mb-2.5">
          <select
            aria-label="Filter by City"
            value={cityFilter}
            onChange={(e) => setCityFilter(e.target.value)}
            className="w-full bg-muted/40 border border-border rounded-lg px-3 py-2 text-xs text-foreground outline-none focus:border-primary"
          >
            <option value="">All Manufacturing Hubs / Cities</option>
            {facets.cities.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
        </div>
        <div className="space-y-1.5 max-h-52 overflow-y-auto pr-1">
          {COUNTRIES.map((country) => (
            <label key={country.code} className="flex items-center gap-2.5 cursor-pointer group">
              <input
                type="checkbox"
                checked={selectedCountries.includes(country.code)}
                onChange={() => toggleItem(selectedCountries, setSelectedCountries, country.code)}
                className="w-4 h-4 rounded border-border text-primary focus:ring-primary/20"
              />
              <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors flex-1">
                {country.flag} {country.name}
              </span>
              <span className="text-xs text-muted-foreground">
                {facets.countryCounts[country.code] ?? 0}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Verification Tier */}
      <div className="border-t border-border pt-4">
        <h3 className="text-sm font-semibold text-foreground mb-2.5">Verification Level</h3>
        <div className="flex flex-wrap gap-2">
          {VERIFICATION_OPTIONS.map((tier) => {
            const active = selectedTiers.includes(tier.id);
            return (
              <button
                key={tier.id}
                type="button"
                onClick={() => toggleItem(selectedTiers, setSelectedTiers, tier.id)}
                className={cn(
                  "px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors",
                  active
                    ? "bg-primary text-white border-primary"
                    : "bg-muted/40 text-muted-foreground border-border hover:border-primary/40"
                )}
              >
                {tier.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Business Type & Trade Terms */}
      <div className="border-t border-border pt-4 space-y-3">
        <div>
          <label htmlFor="business-type-select" className="block text-sm font-semibold text-foreground mb-1.5">
            Business Type
          </label>
          <select
            id="business-type-select"
            value={selectedBusinessType}
            onChange={(e) => setSelectedBusinessType(e.target.value)}
            className="w-full bg-muted/40 border border-border rounded-lg px-3 py-2 text-xs text-foreground outline-none focus:border-primary"
          >
            <option value="">All Supplier Types</option>
            {facets.businessTypes.map((bt) => (
              <option key={bt} value={bt}>
                {bt}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="incoterm-select" className="block text-sm font-semibold text-foreground mb-1.5">
            Accepted Incoterms
          </label>
          <select
            id="incoterm-select"
            value={selectedIncoterm}
            onChange={(e) => setSelectedIncoterm(e.target.value)}
            className="w-full bg-muted/40 border border-border rounded-lg px-3 py-2 text-xs text-foreground outline-none focus:border-primary"
          >
            <option value="">Any Trade Terms</option>
            {facets.incoterms.map((term) => (
              <option key={term} value={term}>
                {term}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Response Rate & Experience */}
      <div className="border-t border-border pt-4 space-y-3">
        <div>
          <h3 className="text-sm font-semibold text-foreground mb-2">Minimum Response Rate</h3>
          <div className="flex flex-wrap gap-1.5">
            {[0, 90, 95, 98].map((rate) => (
              <button
                key={rate}
                type="button"
                onClick={() => setMinResponseRate(rate)}
                className={cn(
                  "px-2.5 py-1 rounded-md text-xs font-medium border transition-colors",
                  minResponseRate === rate
                    ? "bg-green-600 text-white border-green-600"
                    : "bg-white text-muted-foreground border-border hover:border-green-400"
                )}
              >
                {rate === 0 ? "Any" : `${rate}%+`}
              </button>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-foreground mb-2">Years Established</h3>
          <div className="flex flex-wrap gap-1.5">
            {[0, 10, 15, 20].map((yrs) => (
              <button
                key={yrs}
                type="button"
                onClick={() => setMinYearsInBusiness(yrs)}
                className={cn(
                  "px-2.5 py-1 rounded-md text-xs font-medium border transition-colors",
                  minYearsInBusiness === yrs
                    ? "bg-primary text-white border-primary"
                    : "bg-white text-muted-foreground border-border hover:border-primary/40"
                )}
              >
                {yrs === 0 ? "Any" : `${yrs}+ Yrs`}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Minimum Rating */}
      <div className="border-t border-border pt-4">
        <h3 className="text-sm font-semibold text-foreground mb-2">Minimum Rating</h3>
        <div className="flex flex-wrap gap-1.5">
          {[0, 4.5, 4.7, 4.8, 4.9].map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setMinRating(r)}
              className={cn(
                "px-2.5 py-1 rounded-md text-xs font-medium border flex items-center gap-1 transition-colors",
                minRating === r
                  ? "bg-amber-500 text-white border-amber-500"
                  : "bg-white text-muted-foreground border-border hover:border-amber-400"
              )}
            >
              {r === 0 ? (
                "All"
              ) : (
                <>
                  <Star className="h-3 w-3 fill-current" />
                  {r}+
                </>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Certifications */}
      <div className="border-t border-border pt-4">
        <h3 className="text-sm font-semibold text-foreground mb-2">Certifications</h3>
        <div className="flex flex-wrap gap-1.5">
          {CERTIFICATION_OPTIONS.map((cert) => {
            const active = selectedCerts.includes(cert);
            return (
              <button
                key={cert}
                type="button"
                onClick={() => toggleItem(selectedCerts, setSelectedCerts, cert)}
                className={cn(
                  "px-2.5 py-1 rounded-md text-xs font-medium border transition-colors",
                  active
                    ? "bg-blue-600 text-white border-blue-600"
                    : "bg-muted/40 text-muted-foreground border-border hover:border-blue-400"
                )}
              >
                {cert}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="bg-white border-b border-border">
        <div className="container-wide py-3">
          <nav className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-primary transition-colors flex items-center gap-1">
              <Home className="h-3.5 w-3.5" /> Home
            </Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-foreground font-medium">Suppliers</span>
          </nav>
        </div>
      </div>

      {/* Hero */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-10">
        <div className="container-wide text-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-2.5">Find Verified Industry Suppliers</h1>
          <p className="text-blue-100 mb-6 max-w-2xl mx-auto text-sm md:text-base">
            Filter certified manufacturers, OEM factories, and exporters by industry category, country, city, certifications, and response performance.
          </p>
          <div className="max-w-2xl mx-auto flex gap-2">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by supplier name, product, country, city, or ISO/CE certification..."
                className="w-full pl-11 pr-4 py-3 rounded-xl bg-white text-gray-900 text-sm outline-none shadow-sm"
              />
            </div>
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="bg-white/15 hover:bg-white/25 text-white px-4 py-3 rounded-xl text-sm font-medium transition-colors"
              >
                Clear
              </button>
            )}
          </div>

          {/* Quick Discovery Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-5 text-xs">
            <span className="text-blue-200 font-medium">Quick Find:</span>
            {[
              { label: "Machinery & Industrial", type: "cat" as const, value: "machinery" },
              { label: "Electronics", type: "cat" as const, value: "electronics" },
              { label: "Healthcare & Medical", type: "cat" as const, value: "healthcare" },
              { label: "🇮🇳 India", type: "country" as const, value: "IN" },
              { label: "🇩🇪 Germany", type: "country" as const, value: "DE" },
              { label: "🇺🇸 USA", type: "country" as const, value: "US" },
              { label: "🏆 Gold Tier", type: "tier" as const, value: "gold" },
            ].map((pill) => {
              const isActive =
                (pill.type === "cat" && selectedCategories.includes(pill.value)) ||
                (pill.type === "country" && selectedCountries.includes(pill.value)) ||
                (pill.type === "tier" && selectedTiers.includes(pill.value));
              return (
                <button
                  key={pill.label}
                  type="button"
                  onClick={() => {
                    if (pill.type === "cat") toggleItem(selectedCategories, setSelectedCategories, pill.value);
                    else if (pill.type === "country") toggleItem(selectedCountries, setSelectedCountries, pill.value);
                    else toggleItem(selectedTiers, setSelectedTiers, pill.value);
                  }}
                  className={cn(
                    "px-3 py-1 rounded-full transition-colors border",
                    isActive
                      ? "bg-orange-500 text-white border-orange-400 font-semibold"
                      : "bg-white/10 text-blue-100 border-white/20 hover:bg-white/20"
                  )}
                >
                  {pill.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="container-wide py-8">
        <div className="flex gap-8">
          {/* Desktop Sidebar Filters */}
          <aside className="hidden lg:block w-72 shrink-0">{renderFilterPanel()}</aside>

          {/* Main Directory */}
          <div className="flex-1 min-w-0">
            {/* Toolbar */}
            <div className="bg-white rounded-xl border border-border p-4 mb-5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(true)}
                  className="lg:hidden flex items-center gap-2 px-3 py-2 border border-border rounded-lg text-sm font-medium hover:bg-muted"
                >
                  <SlidersHorizontal className="h-4 w-4" />
                  Filters
                  {activeFilterCount > 0 && (
                    <span className="bg-primary text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                      {activeFilterCount}
                    </span>
                  )}
                </button>
                <span className="text-sm text-muted-foreground">
                  Showing <span className="font-semibold text-foreground">{suppliers.length}</span> of{" "}
                  <span className="font-semibold text-foreground">{MOCK_COMPANIES.length}</span> verified suppliers
                </span>
              </div>

              <div className="flex items-center gap-3">
                <div className="relative">
                  <select
                    aria-label="Sort suppliers"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SupplierSortOption)}
                    className="appearance-none bg-white border border-border rounded-lg px-3 py-2 pr-8 text-sm outline-none focus:border-primary cursor-pointer"
                  >
                    <option value="rating">Highest Rated</option>
                    <option value="products">Most Products</option>
                    <option value="response">Fastest Response</option>
                    <option value="reviews">Most Reviewed</option>
                    <option value="established">Longest Established</option>
                  </select>
                  <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground pointer-events-none" />
                </div>

                <div className="hidden sm:flex border border-border rounded-lg overflow-hidden">
                  <button
                    type="button"
                    aria-label="Grid view"
                    onClick={() => setView("grid")}
                    className={cn("p-2 transition-colors", view === "grid" ? "bg-primary text-white" : "hover:bg-muted")}
                  >
                    <Grid3X3 className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="List view"
                    onClick={() => setView("list")}
                    className={cn("p-2 transition-colors", view === "list" ? "bg-primary text-white" : "hover:bg-muted")}
                  >
                    <List className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Active Filter Chips */}
            {(activeFilterCount > 0 || searchQuery) && (
              <div className="flex flex-wrap items-center gap-2 mb-5">
                {searchQuery && (
                  <span className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-700 border border-blue-200 px-3 py-1 rounded-full text-xs font-medium">
                    Search: &ldquo;{searchQuery}&rdquo;
                    <button type="button" onClick={() => setSearchQuery("")} aria-label="Remove search filter">
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                )}
                {selectedCategories.map((catSlug) => {
                  const catName = CATEGORIES.find((c) => c.slug === catSlug)?.name || catSlug;
                  return (
                    <span
                      key={catSlug}
                      className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-700 border border-blue-200 px-3 py-1 rounded-full text-xs font-medium"
                    >
                      Category: {catName}
                      <button
                        type="button"
                        onClick={() => toggleItem(selectedCategories, setSelectedCategories, catSlug)}
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </span>
                  );
                })}
                {selectedCountries.map((code) => {
                  const cName = COUNTRIES.find((c) => c.code === code)?.name || code;
                  return (
                    <span
                      key={code}
                      className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-700 border border-emerald-200 px-3 py-1 rounded-full text-xs font-medium"
                    >
                      Country: {cName}
                      <button
                        type="button"
                        onClick={() => toggleItem(selectedCountries, setSelectedCountries, code)}
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </span>
                  );
                })}
                {cityFilter && (
                  <span className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-700 border border-emerald-200 px-3 py-1 rounded-full text-xs font-medium">
                    City: {cityFilter}
                    <button type="button" onClick={() => setCityFilter("")}>
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                )}
                {selectedTiers.map((tier) => (
                  <span
                    key={tier}
                    className="inline-flex items-center gap-1.5 bg-amber-50 text-amber-700 border border-amber-200 px-3 py-1 rounded-full text-xs font-medium capitalize"
                  >
                    {tier} Tier
                    <button type="button" onClick={() => toggleItem(selectedTiers, setSelectedTiers, tier)}>
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                ))}
                {selectedCerts.map((cert) => (
                  <span
                    key={cert}
                    className="inline-flex items-center gap-1.5 bg-indigo-50 text-indigo-700 border border-indigo-200 px-3 py-1 rounded-full text-xs font-medium"
                  >
                    Cert: {cert}
                    <button type="button" onClick={() => toggleItem(selectedCerts, setSelectedCerts, cert)}>
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                ))}
              </div>
            )}

            {/* Empty State or Supplier Cards */}
            {suppliers.length === 0 ? (
              <div className="bg-white rounded-2xl border border-border p-12 text-center">
                <Globe className="h-10 w-10 text-muted-foreground/50 mx-auto mb-3" />
                <h3 className="text-lg font-semibold text-foreground">No suppliers match your selected filters</h3>
                <p className="text-sm text-muted-foreground mt-1 mb-5">
                  Try removing a certification, location, or category constraint to widen your results.
                </p>
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="bg-primary hover:bg-primary/90 text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div
                className={cn(
                  view === "grid" ? "grid grid-cols-1 xl:grid-cols-2 gap-5" : "flex flex-col gap-4"
                )}
              >
                {suppliers.map((company, index) => (
                  <motion.div
                    key={company.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: Math.min(index * 0.04, 0.25) }}
                  >
                    <div className="group bg-white rounded-2xl border border-border p-6 hover:shadow-xl hover:border-primary/20 transition-all duration-300 h-full flex flex-col justify-between">
                      <div className="flex gap-4">
                        <div className="shrink-0">
                          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center border border-blue-100">
                            <span className="text-xl font-bold text-blue-700">
                              {company.name
                                .split(" ")
                                .map((w) => w[0])
                                .slice(0, 2)
                                .join("")}
                            </span>
                          </div>
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                                <Link href={`/suppliers/${company.slug}`}>{company.name}</Link>
                              </h3>
                              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1 text-xs md:text-sm text-muted-foreground">
                                <span className="flex items-center gap-1">
                                  <MapPin className="h-3.5 w-3.5 text-primary/70" />
                                  {company.countryFlag} {company.city}, {company.country}
                                </span>
                                {company.businessType && (
                                  <span className="flex items-center gap-1 text-xs bg-muted px-2 py-0.5 rounded-md">
                                    <Factory className="h-3 w-3" /> {company.businessType}
                                  </span>
                                )}
                              </div>
                            </div>
                            <div className="flex items-center gap-1 shrink-0">
                              <Star className="h-4 w-4 text-amber-400 fill-amber-400" />
                              <span className="text-sm font-semibold">{company.rating}</span>
                              <span className="text-xs text-muted-foreground">({company.reviewCount})</span>
                            </div>
                          </div>

                          <div className="flex flex-wrap gap-1.5 mt-3">
                            {company.isVerified && (
                              <span className="inline-flex items-center gap-1 bg-blue-50 text-blue-700 text-xs font-medium px-2 py-0.5 rounded-full">
                                <ShieldCheck className="h-3 w-3" /> Verified
                              </span>
                            )}
                            {company.isPremium && (
                              <span className="inline-flex items-center gap-1 bg-amber-50 text-amber-700 text-xs font-medium px-2 py-0.5 rounded-full">
                                <Award className="h-3 w-3" /> Premium
                              </span>
                            )}
                            {company.verificationLevel === "gold" && (
                              <span className="inline-flex items-center gap-1 bg-yellow-50 text-yellow-700 text-xs font-medium px-2 py-0.5 rounded-full">
                                🏆 Gold
                              </span>
                            )}
                            {(company.categories ?? []).map((catSlug) => {
                              const label = CATEGORIES.find((c) => c.slug === catSlug)?.name || catSlug;
                              return (
                                <span
                                  key={catSlug}
                                  className="inline-flex items-center bg-slate-100 text-slate-700 text-xs font-medium px-2 py-0.5 rounded-full"
                                >
                                  {label}
                                </span>
                              );
                            })}
                          </div>

                          <p className="text-xs text-muted-foreground mt-2.5 line-clamp-2">
                            {company.description}
                          </p>

                          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-3 text-xs text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Clock className="h-3.5 w-3.5" /> Est. {company.yearEstablished}
                            </span>
                            <span className="flex items-center gap-1">
                              <Users className="h-3.5 w-3.5" /> {company.employeeCount}
                            </span>
                            <span className="text-green-600 font-medium">{company.responseRate}% Response</span>
                            <span className="font-medium text-foreground">{company.productCount} products</span>
                          </div>

                          <div className="flex flex-wrap gap-1.5 mt-3">
                            {company.mainProducts.slice(0, 4).map((prod) => (
                              <span key={prod} className="bg-muted text-xs px-2 py-0.5 rounded-md text-muted-foreground">
                                {prod}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="flex gap-2 mt-5 pt-4 border-t border-border/60">
                        <Link
                          href={`/suppliers/${company.slug}`}
                          className="flex-1 text-center py-2 text-xs font-semibold text-primary border border-primary/20 rounded-lg hover:bg-primary hover:text-white transition-colors"
                        >
                          View Profile
                        </Link>
                        <button
                          type="button"
                          onClick={() => {
                            setInquirySupplier(company);
                            setInquirySent(false);
                            setInquiryMessage(
                              `Hello ${company.name}, we would like to request OEM pricing and MOQ details for ${company.mainProducts[0] || "your products"}.`
                            );
                          }}
                          className="flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-orange-50 text-orange-600 text-xs font-semibold hover:bg-orange-100 transition-colors"
                        >
                          <MessageSquare className="h-3.5 w-3.5" /> Contact
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filters Drawer */}
      <AnimatePresence>
        {mobileFiltersOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50"
              onClick={() => setMobileFiltersOpen(false)}
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25 }}
              className="fixed left-0 top-0 bottom-0 w-80 max-w-full bg-white z-50 overflow-y-auto p-4"
            >
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-bold text-foreground">Filter Suppliers</h2>
                <button type="button" onClick={() => setMobileFiltersOpen(false)} className="p-2">
                  <X className="h-5 w-5" />
                </button>
              </div>
              {renderFilterPanel()}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Quick Inquiry Modal */}
      <AnimatePresence>
        {inquirySupplier && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50"
              onClick={() => setInquirySupplier(null)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="relative z-10 w-full max-w-md bg-white rounded-2xl border border-border shadow-2xl p-6"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-bold text-foreground">Contact {inquirySupplier.name}</h3>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {inquirySupplier.countryFlag} {inquirySupplier.city}, {inquirySupplier.country} · Avg. response{" "}
                    {inquirySupplier.responseTime}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setInquirySupplier(null)}
                  className="p-1 text-muted-foreground hover:text-foreground"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {inquirySent ? (
                <div className="text-center py-6 space-y-3">
                  <CheckCircle2 className="h-10 w-10 text-green-600 mx-auto" />
                  <p className="font-semibold text-foreground">Inquiry Sent to {inquirySupplier.name}</p>
                  <p className="text-xs text-muted-foreground">
                    Expect a quotation reply in your TradeVerse inbox {inquirySupplier.responseTime?.toLowerCase() || "shortly"}.
                  </p>
                  <button
                    type="button"
                    onClick={() => setInquirySupplier(null)}
                    className="mt-2 px-5 py-2 bg-primary text-white text-xs font-semibold rounded-xl"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form
                  className="space-y-3"
                  onSubmit={(e) => {
                    e.preventDefault();
                    setInquirySent(true);
                  }}
                >
                  <input
                    required
                    type="text"
                    placeholder="Your Company Name"
                    className="w-full px-3 py-2.5 border border-border rounded-xl text-sm outline-none focus:border-primary"
                  />
                  <input
                    required
                    type="email"
                    placeholder="Business Email"
                    className="w-full px-3 py-2.5 border border-border rounded-xl text-sm outline-none focus:border-primary"
                  />
                  <textarea
                    required
                    rows={4}
                    value={inquiryMessage}
                    onChange={(e) => setInquiryMessage(e.target.value)}
                    className="w-full px-3 py-2.5 border border-border rounded-xl text-sm outline-none focus:border-primary resize-none"
                  />
                  <button
                    type="submit"
                    className="w-full py-2.5 bg-orange-500 hover:bg-orange-600 text-white rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
                  >
                    <Send className="h-4 w-4" /> Send Sourcing Inquiry
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
