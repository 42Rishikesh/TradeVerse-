import { describe, it, expect } from "vitest";
import { MOCK_COMPANIES } from "@/lib/mock-data";
import { filterAndSortSuppliers, getSupplierFacets } from "@/lib/supplier-filters";

describe("filterAndSortSuppliers", () => {
  it("returns all verified industry suppliers when no filters are applied", () => {
    const res = filterAndSortSuppliers(MOCK_COMPANIES, {});
    expect(res.length).toBe(MOCK_COMPANIES.length);
    expect(res.length).toBeGreaterThanOrEqual(13);
  });

  it("filters suppliers by industry category slug", () => {
    const machinery = filterAndSortSuppliers(MOCK_COMPANIES, {
      categories: ["machinery"],
    });
    expect(machinery.length).toBeGreaterThanOrEqual(2);
    expect(machinery.every((c) => c.categories?.includes("machinery"))).toBe(true);
  });

  it("filters suppliers by country code, country name, and city location", () => {
    const byCode = filterAndSortSuppliers(MOCK_COMPANIES, { countries: ["IN"] });
    expect(byCode.length).toBe(2);
    expect(byCode.every((c) => c.country === "India")).toBe(true);

    const byCity = filterAndSortSuppliers(MOCK_COMPANIES, { city: "Pune" });
    expect(byCity).toHaveLength(1);
    expect(byCity[0].slug).toBe("bharat-precision-forge");
  });

  it("combines certification, verification tier, response rate, and incoterm filters", () => {
    const filtered = filterAndSortSuppliers(MOCK_COMPANIES, {
      verificationLevels: ["gold"],
      certifications: ["ISO 13485"],
      minResponseRate: 98,
      incoterm: "DDP",
    });
    expect(filtered.length).toBe(2);
    expect(filtered.map((s) => s.slug).sort()).toEqual(["thames-medtech", "tokyo-electronics"]);
  });

  it("filters by years in business and sorts by product count or establishment year", () => {
    const veterans = filterAndSortSuppliers(MOCK_COMPANIES, {
      minYearsInBusiness: 20,
      sortBy: "established",
    });
    expect(veterans.length).toBeGreaterThanOrEqual(3);
    expect(veterans[0].yearEstablished).toBeLessThanOrEqual(veterans[1].yearEstablished);
  });
});

describe("getSupplierFacets", () => {
  it("computes accurate category counts, cities, and business types", () => {
    const facets = getSupplierFacets(MOCK_COMPANIES);
    expect(facets.categoryCounts.machinery).toBeGreaterThanOrEqual(2);
    expect(facets.cities).toContain("Shenzhen");
    expect(facets.cities).toContain("Pune");
    expect(facets.incoterms).toContain("FOB");
    expect(facets.businessTypes.length).toBeGreaterThan(0);
  });
});
