import { describe, it, expect } from "vitest";
import { MOCK_PRODUCTS } from "@/lib/mock-data";
import { filterAndSortProducts, getProductFacets } from "@/lib/product-filters";

describe("filterAndSortProducts", () => {
  it("returns all products sorted newest first when no filters are active", () => {
    const res = filterAndSortProducts(MOCK_PRODUCTS, {});
    expect(res.length).toBe(MOCK_PRODUCTS.length);
    expect(res[0].createdAt >= res[1].createdAt).toBe(true);
  });

  it("filters by category slug including Energy and Packaging categories", () => {
    const energy = filterAndSortProducts(MOCK_PRODUCTS, { categories: ["energy"] });
    expect(energy.length).toBeGreaterThanOrEqual(1);
    expect(energy.some((p) => p.slug === "monocrystalline-solar-panel-550w")).toBe(true);

    const packaging = filterAndSortProducts(MOCK_PRODUCTS, { categories: ["packaging"] });
    expect(packaging.length).toBeGreaterThanOrEqual(2);
  });

  it("filters by country code and full country name", () => {
    const india = filterAndSortProducts(MOCK_PRODUCTS, { countries: ["IN"] });
    expect(india.length).toBe(3);
    expect(india.every((p) => p.countryOfOrigin === "India")).toBe(true);

    const korea = filterAndSortProducts(MOCK_PRODUCTS, { countries: ["KR"] });
    expect(korea.length).toBe(2);
    expect(korea.every((p) => p.countryOfOrigin === "South Korea")).toBe(true);
  });

  it("filters by price range, MOQ range, minimum rating, and verified status", () => {
    const res = filterAndSortProducts(MOCK_PRODUCTS, {
      priceMin: 100,
      priceMax: 500,
      moqMax: 50,
      minRating: 4.8,
      verifiedOnly: true,
    });
    expect(res.length).toBeGreaterThanOrEqual(2);
    expect(
      res.every(
        (p) => p.priceMax >= 100 && p.priceMin <= 500 && p.moq <= 50 && p.rating >= 4.8 && p.company.isVerified
      )
    ).toBe(true);
  });

  it("sorts correctly by price ascending, price descending, and popularity", () => {
    const asc = filterAndSortProducts(MOCK_PRODUCTS, { sortBy: "price_asc" });
    expect(asc[0].priceMin).toBeLessThanOrEqual(asc[1].priceMin);

    const desc = filterAndSortProducts(MOCK_PRODUCTS, { sortBy: "price_desc" });
    expect(desc[0].priceMax).toBeGreaterThanOrEqual(desc[1].priceMax);

    const pop = filterAndSortProducts(MOCK_PRODUCTS, { sortBy: "popular" });
    expect(pop[0].viewCount).toBeGreaterThanOrEqual(pop[1].viewCount);
  });
});

describe("getProductFacets", () => {
  it("computes accurate category and country counts", () => {
    const facets = getProductFacets(MOCK_PRODUCTS);
    expect(facets.categoryCounts.machinery).toBeGreaterThanOrEqual(3);
    expect(facets.categoryCounts.energy).toBeGreaterThanOrEqual(1);
    expect(facets.countryCounts.IN).toBe(3);
    expect(facets.countryCounts.KR).toBe(2);
  });
});
