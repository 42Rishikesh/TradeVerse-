import type { Company } from "./types";

export type SupplierSortOption = "rating" | "products" | "response" | "established" | "reviews";

export interface SupplierFilterOptions {
  search?: string;
  categories?: string[];
  countries?: string[];
  city?: string;
  verificationLevels?: string[];
  minRating?: number;
  minResponseRate?: number;
  certifications?: string[];
  minYearsInBusiness?: number;
  businessType?: string;
  incoterm?: string;
  sortBy?: SupplierSortOption;
}

const CURRENT_YEAR = 2026;

/**
 * Filter and sort verified B2B suppliers by category, location, tier, certifications, and SLA metrics.
 */
export function filterAndSortSuppliers(
  companies: Company[],
  options: SupplierFilterOptions
): Company[] {
  const q = options.search?.trim().toLowerCase() ?? "";
  const cityQ = options.city?.trim().toLowerCase() ?? "";
  const selectedCats = new Set((options.categories ?? []).map((c) => c.toLowerCase()));
  const selectedCountries = new Set((options.countries ?? []).map((c) => c.toLowerCase()));
  const selectedTiers = new Set((options.verificationLevels ?? []).map((t) => t.toLowerCase()));
  const selectedCerts = (options.certifications ?? []).map((c) => c.toLowerCase());
  const minRating = options.minRating ?? 0;
  const minResponse = options.minResponseRate ?? 0;
  const minYears = options.minYearsInBusiness ?? 0;
  const businessTypeQ = options.businessType?.trim().toLowerCase() ?? "";
  const incotermQ = options.incoterm?.trim().toLowerCase() ?? "";

  const filtered = companies.filter((company) => {
    if (q) {
      const matchesText =
        company.name.toLowerCase().includes(q) ||
        company.description.toLowerCase().includes(q) ||
        company.country.toLowerCase().includes(q) ||
        (company.city?.toLowerCase().includes(q) ?? false) ||
        (company.businessType?.toLowerCase().includes(q) ?? false) ||
        company.mainProducts.some((item) => item.toLowerCase().includes(q)) ||
        company.certifications.some((cert) => cert.toLowerCase().includes(q)) ||
        (company.categories?.some((cat) => cat.toLowerCase().includes(q)) ?? false);
      if (!matchesText) return false;
    }

    if (selectedCats.size > 0) {
      const companyCats = (company.categories ?? []).map((c) => c.toLowerCase());
      if (!companyCats.some((c) => selectedCats.has(c))) return false;
    }

    if (selectedCountries.size > 0) {
      const code = company.countryCode?.toLowerCase() ?? "";
      const name = company.country.toLowerCase();
      if (!selectedCountries.has(code) && !selectedCountries.has(name)) return false;
    }

    if (cityQ) {
      const cityMatch =
        (company.city?.toLowerCase().includes(cityQ) ?? false) ||
        company.country.toLowerCase().includes(cityQ);
      if (!cityMatch) return false;
    }

    if (selectedTiers.size > 0) {
      if (!selectedTiers.has(company.verificationLevel.toLowerCase())) return false;
    }

    if (minRating > 0 && company.rating < minRating) return false;
    if (minResponse > 0 && company.responseRate < minResponse) return false;

    if (minYears > 0 && CURRENT_YEAR - company.yearEstablished < minYears) {
      return false;
    }

    if (selectedCerts.length > 0) {
      const certsLower = company.certifications.map((c) => c.toLowerCase());
      const hasAnyCert = selectedCerts.some((wanted) =>
        certsLower.some((c) => c.includes(wanted))
      );
      if (!hasAnyCert) return false;
    }

    if (businessTypeQ) {
      if (!(company.businessType?.toLowerCase().includes(businessTypeQ) ?? false)) {
        return false;
      }
    }

    if (incotermQ) {
      const terms = (company.incoterms ?? []).map((t) => t.toLowerCase());
      if (!terms.includes(incotermQ)) return false;
    }

    return true;
  });

  const sorted = [...filtered];
  switch (options.sortBy) {
    case "products":
      sorted.sort((a, b) => b.productCount - a.productCount || b.rating - a.rating);
      break;
    case "response":
      sorted.sort((a, b) => b.responseRate - a.responseRate || b.rating - a.rating);
      break;
    case "established":
      sorted.sort((a, b) => a.yearEstablished - b.yearEstablished);
      break;
    case "reviews":
      sorted.sort((a, b) => b.reviewCount - a.reviewCount);
      break;
    case "rating":
    default:
      sorted.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
      break;
  }

  return sorted;
}

/**
 * Compute dynamic filter facets (category counts, cities, certifications, incoterms) from suppliers.
 */
export function getSupplierFacets(companies: Company[]) {
  const categoryCounts: Record<string, number> = {};
  const countryCounts: Record<string, number> = {};
  const cities = new Set<string>();
  const businessTypes = new Set<string>();
  const incoterms = new Set<string>();

  for (const company of companies) {
    for (const cat of company.categories ?? []) {
      categoryCounts[cat] = (categoryCounts[cat] ?? 0) + 1;
    }
    if (company.countryCode) {
      countryCounts[company.countryCode] = (countryCounts[company.countryCode] ?? 0) + 1;
    }
    if (company.city) cities.add(company.city);
    if (company.businessType) businessTypes.add(company.businessType);
    for (const term of company.incoterms ?? []) incoterms.add(term);
  }

  return {
    categoryCounts,
    countryCounts,
    cities: Array.from(cities).sort(),
    businessTypes: Array.from(businessTypes).sort(),
    incoterms: Array.from(incoterms).sort(),
  };
}
