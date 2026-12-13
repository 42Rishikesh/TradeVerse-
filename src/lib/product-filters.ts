import { COUNTRIES } from "./constants";
import type { Product } from "./types";

export type ProductSortOption = "newest" | "popular" | "price_asc" | "price_desc" | "rating";

export interface ProductFilterOptions {
  search?: string;
  categories?: string[];
  countries?: string[];
  priceMin?: number | null;
  priceMax?: number | null;
  moqMin?: number | null;
  moqMax?: number | null;
  minRating?: number;
  verifiedOnly?: boolean;
  sortBy?: ProductSortOption;
}

const COUNTRY_NAME_BY_CODE = new Map<string, string>(
  COUNTRIES.map((c) => [c.code.toLowerCase(), c.name.toLowerCase()])
);

const COUNTRY_CODE_BY_NAME = new Map<string, string>(
  COUNTRIES.map((c) => [c.name.toLowerCase(), c.code])
);

/**
 * Filter and sort B2B products across search, category, country of origin, price range, MOQ, rating, and verified status.
 */
export function filterAndSortProducts(
  products: Product[],
  options: ProductFilterOptions
): Product[] {
  const q = options.search?.trim().toLowerCase() ?? "";
  const selectedCategories = new Set((options.categories ?? []).map((c) => c.toLowerCase()));
  const selectedCountryNames = new Set<string>();
  for (const c of options.countries ?? []) {
    const lower = c.toLowerCase();
    selectedCountryNames.add(lower);
    const fullName = COUNTRY_NAME_BY_CODE.get(lower);
    if (fullName) selectedCountryNames.add(fullName);
  }

  const priceMin = options.priceMin ?? null;
  const priceMax = options.priceMax ?? null;
  const moqMin = options.moqMin ?? null;
  const moqMax = options.moqMax ?? null;
  const minRating = options.minRating ?? 0;
  const verifiedOnly = Boolean(options.verifiedOnly);

  const filtered = products.filter((product) => {
    if (q) {
      const matchesSearch =
        product.title.toLowerCase().includes(q) ||
        product.description.toLowerCase().includes(q) ||
        product.category.name.toLowerCase().includes(q) ||
        product.company.name.toLowerCase().includes(q) ||
        product.countryOfOrigin.toLowerCase().includes(q) ||
        product.tags.some((tag) => tag.toLowerCase().includes(q));
      if (!matchesSearch) return false;
    }

    if (selectedCategories.size > 0) {
      const slug = product.category.slug.toLowerCase();
      const name = product.category.name.toLowerCase();
      if (!selectedCategories.has(slug) && !selectedCategories.has(name)) {
        return false;
      }
    }

    if (selectedCountryNames.size > 0) {
      const origin = product.countryOfOrigin.toLowerCase();
      const normalizedOrigin = origin === "uae" ? "united arab emirates" : origin;
      if (!selectedCountryNames.has(origin) && !selectedCountryNames.has(normalizedOrigin)) {
        return false;
      }
    }

    // Price overlap check against [priceMin, priceMax]
    if (priceMin !== null && !Number.isNaN(priceMin) && product.priceMax < priceMin) {
      return false;
    }
    if (priceMax !== null && !Number.isNaN(priceMax) && product.priceMin > priceMax) {
      return false;
    }

    if (moqMin !== null && !Number.isNaN(moqMin) && product.moq < moqMin) {
      return false;
    }
    if (moqMax !== null && !Number.isNaN(moqMax) && product.moq > moqMax) {
      return false;
    }

    if (minRating > 0 && product.rating < minRating) {
      return false;
    }

    if (verifiedOnly && !product.company.isVerified) {
      return false;
    }

    return true;
  });

  const sorted = [...filtered];
  switch (options.sortBy) {
    case "popular":
      sorted.sort((a, b) => b.viewCount - a.viewCount || b.inquiryCount - a.inquiryCount);
      break;
    case "price_asc":
      sorted.sort((a, b) => a.priceMin - b.priceMin);
      break;
    case "price_desc":
      sorted.sort((a, b) => b.priceMax - a.priceMax);
      break;
    case "rating":
      sorted.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
      break;
    case "newest":
    default:
      sorted.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
      break;
  }

  return sorted;
}

/**
 * Compute live product counts per category slug and country code.
 */
export function getProductFacets(products: Product[]) {
  const categoryCounts: Record<string, number> = {};
  const countryCounts: Record<string, number> = {};

  for (const product of products) {
    const slug = product.category.slug.toLowerCase();
    categoryCounts[slug] = (categoryCounts[slug] ?? 0) + 1;

    const origin = product.countryOfOrigin.toLowerCase();
    const code = COUNTRY_CODE_BY_NAME.get(origin === "uae" ? "united arab emirates" : origin);
    if (code) {
      countryCounts[code] = (countryCounts[code] ?? 0) + 1;
    }
  }

  return { categoryCounts, countryCounts };
}
