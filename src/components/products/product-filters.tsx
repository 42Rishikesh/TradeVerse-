"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { CATEGORIES, COUNTRIES } from "@/lib/constants";
import { ChevronDown, X, SlidersHorizontal, Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface ProductFiltersProps {
  onFilterChange?: (filters: Record<string, unknown>) => void;
}

export function ProductFilters({ onFilterChange }: ProductFiltersProps) {
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set(["category", "country"]));
  const [selectedCategories, setSelectedCategories] = useState<Set<string>>(new Set());
  const [selectedCountries, setSelectedCountries] = useState<Set<string>>(new Set());
  const [priceRange, setPriceRange] = useState({ min: "", max: "" });
  const [moqRange, setMoqRange] = useState({ min: "", max: "" });
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [minRating, setMinRating] = useState(0);

  const toggleSection = (section: string) => {
    setExpandedSections((prev) => {
      const next = new Set(prev);
      next.has(section) ? next.delete(section) : next.add(section);
      return next;
    });
  };

  const toggleCategory = (slug: string) => {
    setSelectedCategories((prev) => {
      const next = new Set(prev);
      next.has(slug) ? next.delete(slug) : next.add(slug);
      return next;
    });
  };

  const toggleCountry = (code: string) => {
    setSelectedCountries((prev) => {
      const next = new Set(prev);
      next.has(code) ? next.delete(code) : next.add(code);
      return next;
    });
  };

  const clearAll = () => {
    setSelectedCategories(new Set());
    setSelectedCountries(new Set());
    setPriceRange({ min: "", max: "" });
    setMoqRange({ min: "", max: "" });
    setVerifiedOnly(false);
    setMinRating(0);
  };

  const hasFilters = selectedCategories.size > 0 || selectedCountries.size > 0 || priceRange.min || priceRange.max || moqRange.min || moqRange.max || verifiedOnly || minRating > 0;

  return (
    <div className="bg-white rounded-2xl border border-border p-5">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-primary" />
          <h3 className="font-semibold text-foreground">Filters</h3>
        </div>
        {hasFilters && (
          <button onClick={clearAll} className="text-xs text-primary hover:text-primary/80 font-medium flex items-center gap-1">
            <X className="h-3 w-3" /> Clear All
          </button>
        )}
      </div>

      {/* Category Filter */}
      <FilterSection title="Category" isOpen={expandedSections.has("category")} onToggle={() => toggleSection("category")}>
        <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
          {CATEGORIES.slice(0, 8).map((cat) => (
            <label key={cat.id} className="flex items-center gap-2.5 cursor-pointer group">
              <input
                type="checkbox"
                checked={selectedCategories.has(cat.slug)}
                onChange={() => toggleCategory(cat.slug)}
                className="w-4 h-4 rounded border-border text-primary focus:ring-primary/20"
              />
              <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors flex-1">
                {cat.name}
              </span>
              <span className="text-xs text-muted-foreground">
                {(cat.productCount / 1000).toFixed(0)}K
              </span>
            </label>
          ))}
        </div>
      </FilterSection>

      {/* Country Filter */}
      <FilterSection title="Country" isOpen={expandedSections.has("country")} onToggle={() => toggleSection("country")}>
        <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
          {COUNTRIES.slice(0, 8).map((country) => (
            <label key={country.code} className="flex items-center gap-2.5 cursor-pointer group">
              <input
                type="checkbox"
                checked={selectedCountries.has(country.code)}
                onChange={() => toggleCountry(country.code)}
                className="w-4 h-4 rounded border-border text-primary focus:ring-primary/20"
              />
              <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors flex-1">
                {country.flag} {country.name}
              </span>
            </label>
          ))}
        </div>
      </FilterSection>

      {/* Price Range */}
      <FilterSection title="Price (USD)" isOpen={expandedSections.has("price")} onToggle={() => toggleSection("price")}>
        <div className="flex gap-2">
          <input
            type="number"
            placeholder="Min"
            value={priceRange.min}
            onChange={(e) => setPriceRange((p) => ({ ...p, min: e.target.value }))}
            className="w-full px-3 py-2 border border-border rounded-lg text-sm outline-none focus:border-primary"
          />
          <span className="text-muted-foreground self-center">—</span>
          <input
            type="number"
            placeholder="Max"
            value={priceRange.max}
            onChange={(e) => setPriceRange((p) => ({ ...p, max: e.target.value }))}
            className="w-full px-3 py-2 border border-border rounded-lg text-sm outline-none focus:border-primary"
          />
        </div>
      </FilterSection>

      {/* MOQ Range */}
      <FilterSection title="MOQ" isOpen={expandedSections.has("moq")} onToggle={() => toggleSection("moq")}>
        <div className="flex gap-2">
          <input
            type="number"
            placeholder="Min"
            value={moqRange.min}
            onChange={(e) => setMoqRange((p) => ({ ...p, min: e.target.value }))}
            className="w-full px-3 py-2 border border-border rounded-lg text-sm outline-none focus:border-primary"
          />
          <span className="text-muted-foreground self-center">—</span>
          <input
            type="number"
            placeholder="Max"
            value={moqRange.max}
            onChange={(e) => setMoqRange((p) => ({ ...p, max: e.target.value }))}
            className="w-full px-3 py-2 border border-border rounded-lg text-sm outline-none focus:border-primary"
          />
        </div>
      </FilterSection>

      {/* Rating */}
      <FilterSection title="Rating" isOpen={expandedSections.has("rating")} onToggle={() => toggleSection("rating")}>
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              onClick={() => setMinRating(star === minRating ? 0 : star)}
              className="p-1"
            >
              <Star
                className={cn(
                  "h-5 w-5 transition-colors",
                  star <= minRating ? "text-amber-400 fill-amber-400" : "text-gray-300"
                )}
              />
            </button>
          ))}
          {minRating > 0 && (
            <span className="text-xs text-muted-foreground self-center ml-1">& up</span>
          )}
        </div>
      </FilterSection>

      {/* Verified Only */}
      <div className="py-3 border-t border-border">
        <label className="flex items-center justify-between cursor-pointer">
          <span className="text-sm font-medium text-foreground">Verified Only</span>
          <button
            onClick={() => setVerifiedOnly(!verifiedOnly)}
            className={cn(
              "w-10 h-5.5 rounded-full transition-colors relative",
              verifiedOnly ? "bg-primary" : "bg-gray-200"
            )}
          >
            <span
              className={cn(
                "absolute top-0.5 left-0.5 w-4.5 h-4.5 bg-white rounded-full shadow-sm transition-transform",
                verifiedOnly ? "translate-x-[18px]" : "translate-x-0"
              )}
              style={{ width: 18, height: 18, top: 2 }}
            />
          </button>
        </label>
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
      <button onClick={onToggle} className="flex items-center justify-between w-full group">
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
