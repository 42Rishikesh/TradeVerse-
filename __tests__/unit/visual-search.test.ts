import { describe, it, expect } from "vitest";
import { recognizeProductsFromVisual } from "@/lib/visual-search";

describe("recognizeProductsFromVisual", () => {
  it("recognizes CNC machinery from visual and filename signals", () => {
    const result = recognizeProductsFromVisual({
      avgRgb: [132, 138, 145],
      brightness: 0.54,
      saturation: 0.08,
      edgeDensity: 0.56,
      fileName: "cnc-machine-1.jpg",
    });

    expect(result.matches.length).toBeGreaterThan(0);
    expect(result.matches[0].product.id).toBe("p3");
    expect(result.detectedObject).toMatch(/CNC/i);
    expect(result.confidence).toBeGreaterThanOrEqual(70);
  });

  it("recognizes EV battery pack from dark metallic/orange profile and tags", () => {
    const result = recognizeProductsFromVisual(
      {
        avgRgb: [118, 110, 102],
        brightness: 0.44,
        saturation: 0.24,
        edgeDensity: 0.48,
        fileName: "IMG_20261213.jpg",
      },
      ["battery", "lifepo4"]
    );

    expect(result.matches[0].product.id).toBe("p5");
    expect(result.keywords.length).toBeGreaterThan(0);
  });

  it("recognizes OLED display from vivid blue color signature without filename cues", () => {
    const result = recognizeProductsFromVisual({
      avgRgb: [58, 114, 198],
      brightness: 0.48,
      saturation: 0.62,
      edgeDensity: 0.34,
      fileName: "photo.png",
    });

    expect(result.matches[0].product.id).toBe("p8");
    expect(result.detectedCategory).toBe("Electronics & Electrical");
  });
});
