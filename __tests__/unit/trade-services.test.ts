import { describe, it, expect } from "vitest";
import { TRADE_SERVICES } from "@/lib/constants";
import {
  TRADE_SERVICE_DETAILS,
  getTradeServiceBySlug,
  estimateTradeServiceCost,
} from "@/lib/trade-services-data";

describe("Trade Services Catalog & Estimator", () => {
  it("provides full feature detail pages for every TRADE_SERVICES slug", () => {
    expect(TRADE_SERVICE_DETAILS.length).toBe(TRADE_SERVICES.length);
    for (const item of TRADE_SERVICES) {
      const detail = getTradeServiceBySlug(item.slug);
      expect(detail).toBeDefined();
      expect(detail?.deliverables.length).toBeGreaterThanOrEqual(4);
      expect(detail?.packages.length).toBe(3);
      expect(detail?.processSteps.length).toBe(4);
      expect(detail?.faqs.length).toBeGreaterThanOrEqual(3);
    }
  });

  it("returns undefined for unknown service slug", () => {
    expect(getTradeServiceBySlug("unknown-service")).toBeUndefined();
  });

  it("calculates reasonable minimum and scaled estimates per service", () => {
    const minInspection = estimateTradeServiceCost({
      slug: "inspection",
      cargoValueUsd: 5000,
    });
    expect(minInspection.estimatedFeeUsd).toBeGreaterThanOrEqual(249);
    expect(minInspection.turnaround).toBe("24–48 Hours");

    const largeLogistics = estimateTradeServiceCost({
      slug: "logistics",
      cargoValueUsd: 80000,
      destinationRegion: "Europe",
    });
    expect(largeLogistics.estimatedFeeUsd).toBeGreaterThan(350);

    const insurance = estimateTradeServiceCost({
      slug: "insurance",
      cargoValueUsd: 50000,
    });
    expect(insurance.estimatedFeeUsd).toBeGreaterThanOrEqual(75);
  });
});
