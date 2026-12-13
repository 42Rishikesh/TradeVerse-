"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { CATEGORIES, COUNTRIES } from "@/lib/constants";
import { ChevronDown, X, SlidersHorizontal, Star } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ProductFiltersValue {
  categories: string[];
  countries: string[];
  priceMin: string;
  priceMax: string;
  moqMin: string;
  moqMax: string;
  minRating: number;
  verifiedOnly: boolean;
}

export const EMPTY_PRODUCT_FILTERS: ProductFiltersValue = {
  categories: [],
  countries: [],
  priceMin: "",
  priceMax: "",
  moqMin: "",
  moqMax: "",
  minRating: 0,
  verifiedOnly: false,
};

interface ProductFiltersProps {
  filters?: ProductFiltersValue;
  onFilterChange?: (filters: ProductFiltersValue) => void;
  categoryCounts?: Record<string, number>;
  countryCounts?: Record<string, number>;
}

export function ProductFilters({
  filters,
  onFilterChange,
  categoryCounts,
  countryCounts,
}: ProductFiltersProps) {
  const [expandedSections, setExpandedSections] = useState<Set<string>>(
    new Set(["category", "country", "price", "moq", "rating"])
  );
  const [internalFilters, setInternalFilters] = useState<ProductFiltersValue>(EMPTY_PRODUCT_FILTERS);

  const activeFilters = filters ?? internalFilters;

  const updateFilters = (next: ProductFiltersValue) => {
    if (!filters) setInternalFilters(next);
    onFilterChange?.(next);
  };

  const toggleSection = (section: string) => {
    setExpandedSections((prev) => {
      const next = new Set(prev);
      if (next.has(section)) next.delete(section);
      else next.add(section);
      return next;
    });
  };

  const toggleCategory = (slug: string) => {
    const exists = activeFilters.categories.includes(slug);
    const categories = exists
      ? activeFilters.categories.filter((c) => c !== slug)
      : [...activeFilters.categories, slug];
    updateFilters({ ...activeFilters, categories });
  };

  const toggleCountry = (code: string) => {
    const exists = activeFilters.countries.includes(code);
    const countries = exists
      ? activeFilters.countries.filter((c) => c !== code)
      : [...activeFilters.countries, code];
    updateFilters({ ...activeFilters, countries });
  };

  const clearAll = () => {
    updateFilters({ ...EMPTY_PRODUCT_FILTERS });
  };

  const hasFilters =
    activeFilters.categories.length > 0 ||
    activeFilters.countries.length > 0 ||
    Boolean(activeFilters.priceMin) ||
    Boolean(activeFilters.priceMax) ||
    Boolean(activeFilters.moqMin) ||
    Boolean(activeFilters.moqMax) ||
    activeFilters.verifiedOnly ||
    activeFilters.minRating > 0;

  return (
    <div className="bg-white rounded-2xl border border-border p-5">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-primary" />
          <h3 className="font-semibold text-foreground">Filters</h3>
        </div>
        {hasFilters && (
          <button
            type="button"
            onClick={clearAll}
            className="text-xs text-primary hover:text-primary/80 font-medium flex items-center gap-1"
          >
            <X className="h-3 w-3" /> Clear All
          </button>
        )}
      </div>

      {/* Category Filter */}
      <FilterSection
        title="Category"
        isOpen={expandedSections.has("category")}
        onToggle={() => toggleSection("category")}
      >
        <div className="space-y-1.5 max-h-56 overflow-y-auto pr-1">
          {CATEGORIES.map((cat) => {
            const count = categoryCounts
              ? categoryCounts[cat.slug] ?? 0
              : Math.round(cat.productCount / 1000);
            const suffix = categoryCounts ? "" : "K";
            return (
              <label key={cat.id} className="flex items-center gap-2.5 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={activeFilters.categories.includes(cat.slug)}
                  onChange={() => toggleCategory(cat.slug)}
                  className="w-4 h-4 rounded border-border text-primary focus:ring-primary/20"
                />
                <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors flex-1 truncate">
                  {cat.name}
                </span>
                <span className="text-xs text-muted-foreground font-medium">
                  {count}
                  {suffix}
                </span>
              </label>
            );
          })}
        </div>
      </FilterSection>

      {/* Country Filter */}
      <FilterSection
        title="Country / Origin"
        isOpen={expandedSections.has("country")}
        onToggle={() => toggleSection("country")}
      >
        <div className="space-y-1.5 max-h-56 overflow-y-auto pr-1">
          {COUNTRIES.map((country) => {
            const count = countryCounts ? countryCounts[country.code] ?? 0 : null;
            return (
              <label key={country.code} className="flex items-center gap-2.5 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={activeFilters.countries.includes(country.code)}
                  onChange={() => toggleCountry(country.code)}
                  className="w-4 h-4 rounded border-border text-primary focus:ring-primary/20"
                />
                <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors flex-1">
                  {country.flag} {country.name}
                </span>
                {count !== null && (
                  <span className="text-xs text-muted-foreground font-medium">{count}</span>
                )}
              </label>
            );
          })}
        </div>
      </FilterSection>

      {/* Price Range */}
      <FilterSection
        title="Price (USD)"
        isOpen={expandedSections.has("price")}
        onToggle={() => toggleSection("price")}
      >
        <div className="flex gap-2">
          <input
            type="number"
            min="0"
            aria-label="Minimum price USD"
            placeholder="Min"
            value={activeFilters.priceMin}
            onChange={(e) => updateFilters({ ...activeFilters, priceMin: e.target.value })}
            className="w-full px-3 py-2 border border-border rounded-lg text-sm outline-none focus:border-primary"
          />
          <span className="text-muted-foreground self-center">—</span>
          <input
            type="number"
            min="0"
            aria-label="Maximum price USD"
            placeholder="Max"
            value={activeFilters.priceMax}
            onChange={(e) => updateFilters({ ...activeFilters, priceMax: e.target.value })}
            className="w-full px-3 py-2 border border-border rounded-lg text-sm outline-none focus:border-primary"
          />
        </div>
      </FilterSection>

      {/* MOQ Range */}
      <FilterSection
        title="MOQ"
        isOpen={expandedSections.has("moq")}
        onToggle={() => toggleSection("moq")}
      >
        <div className="flex gap-2">
          <input
            type="number"
            min="1"
            aria-label="Minimum MOQ"
            placeholder="Min"
            value={activeFilters.moqMin}
            onChange={(e) => updateFilters({ ...activeFilters, moqMin: e.target.value })}
            className="w-full px-3 py-2 border border-border rounded-lg text-sm outline-none focus:border-primary"
          />
          <span className="text-muted-foreground self-center">—</span>
          <input
            type="number"
            min="1"
            aria-label="Maximum MOQ"
            placeholder="Max"
            value={activeFilters.moqMax}
            onChange={(e) => updateFilters({ ...activeFilters, moqMax: e.target.value })}
            className="w-full px-3 py-2 border border-border rounded-lg text-sm outline-none focus:border-primary"
          />
        </div>
      </FilterSection>

      {/* Rating */}
      <FilterSection
        title="Rating"
        isOpen={expandedSections.has("rating")}
        onToggle={() => toggleSection("rating")}
      >
        <div className="flex items-center gap-1">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              aria-label={`Minimum ${star} stars`}
              onClick={() =>
                updateFilters({
                  ...activeFilters,
                  minRating: star === activeFilters.minRating ? 0 : star,
                })
              }
              className="p-1"
            >
              <Star
                className={cn(
                  "h-5 w-5 transition-colors",
                  star <= activeFilters.minRating ? "text-amber-400 fill-amber-400" : "text-gray-300"
                )}
              />
            </button>
          ))}
          {activeFilters.minRating > 0 && (
            <span className="text-xs text-muted-foreground self-center ml-1">&amp; up</span>
          )}
        </div>
      </FilterSection>

      {/* Verified Only */}
      <div className="py-3 border-t border-border">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-foreground">Verified Only</span>
          <button
            type="button"
            role="switch"
            aria-checked={activeFilters.verifiedOnly}
            aria-label="Toggle verified suppliers only"
            onClick={() =>
              updateFilters({ ...activeFilters, verifiedOnly: !activeFilters.verifiedOnly })
            }
            className={cn(
              "w-10 h-5.5 rounded-full transition-colors relative",
              activeFilters.verifiedOnly ? "bg-primary" : "bg-gray-200"
            )}
          >
            <span
              className={cn(
                "absolute top-0.5 left-0.5 w-4.5 h-4.5 bg-white rounded-full shadow-sm transition-transform",
                activeFilters.verifiedOnly ? "translate-x-[18px]" : "translate-x-0"
              )}
              style={{ width: 18, height: 18, top: 2 }}
            />
          </button>
        </div>
      </div>
    </div>
  );
}

function FilterSection({
  title,
  isOpen,
  onToggle,
  children,
}: {
  title: string;
  isOpen: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="py-3 border-t border-border">
      <button type="button" onClick={onToggle} className="flex items-center justify-between w-full group">
        <span className="text-sm font-medium text-foreground">{title}</span>
        <ChevronDown className={cn("h-4 w-4 text-muted-foreground transition-transform", isOpen && "rotate-180")} />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="pt-3">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
