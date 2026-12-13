import { MOCK_PRODUCTS } from "./mock-data";
import type { Product } from "./types";

export interface VisualFeatures {
  avgRgb: [number, number, number];
  brightness: number;
  saturation: number;
  edgeDensity: number;
  fileName?: string;
}

export interface VisualProductMatch {
  product: Product;
  score: number;
  matchReasons: string[];
}

export interface VisualRecognitionResponse {
  detectedObject: string;
  detectedCategory: string;
  confidence: number;
  keywords: string[];
  matches: VisualProductMatch[];
  engine: "visual-signature" | "gemini-vision";
}

interface ProductVisualProfile {
  productId: string;
  objectLabel: string;
  rgb: [number, number, number];
  brightness: number;
  saturation: number;
  edgeDensity: number;
  synonyms: string[];
}

const PRODUCT_VISUAL_PROFILES: ProductVisualProfile[] = [
  {
    productId: "p1",
    objectLabel: "Industrial IoT Gateway / Wireless Router",
    rgb: [158, 165, 174],
    brightness: 0.64,
    saturation: 0.09,
    edgeDensity: 0.42,
    synonyms: ["iot", "gateway", "router", "wifi", "5g", "modem", "network", "electronics", "antenna", "hardware"],
  },
  {
    productId: "p2",
    objectLabel: "Woven Organic Cotton Fabric Rolls",
    rgb: [176, 173, 155],
    brightness: 0.67,
    saturation: 0.16,
    edgeDensity: 0.22,
    synonyms: ["cotton", "fabric", "textile", "cloth", "linen", "roll", "garment", "apparel", "woven"],
  },
  {
    productId: "p3",
    objectLabel: "5-Axis CNC Industrial Milling Machine",
    rgb: [132, 138, 145],
    brightness: 0.54,
    saturation: 0.08,
    edgeDensity: 0.56,
    synonyms: ["cnc", "machine", "milling", "lathe", "machinery", "industrial", "factory", "metal", "equipment"],
  },
  {
    productId: "p4",
    objectLabel: "Polished Calacatta Gold Marble Slabs",
    rgb: [212, 204, 189],
    brightness: 0.81,
    saturation: 0.14,
    edgeDensity: 0.25,
    synonyms: ["marble", "stone", "slab", "granite", "tile", "calacatta", "construction", "interior"],
  },
  {
    productId: "p5",
    objectLabel: "72V LiFePO4 EV Battery Pack Module",
    rgb: [118, 110, 102],
    brightness: 0.44,
    saturation: 0.24,
    edgeDensity: 0.48,
    synonyms: ["ev", "battery", "lithium", "lifepo4", "pack", "cell", "power", "automotive", "energy", "charger"],
  },
  {
    productId: "p6",
    objectLabel: "Export-Grade Medjool Dates Box",
    rgb: [138, 92, 58],
    brightness: 0.39,
    saturation: 0.44,
    edgeDensity: 0.36,
    synonyms: ["dates", "medjool", "fruit", "food", "organic", "dry fruit", "agriculture", "snack"],
  },
  {
    productId: "p7",
    objectLabel: "Grade 1 Robusta Green Coffee Beans",
    rgb: [165, 176, 122],
    brightness: 0.63,
    saturation: 0.31,
    edgeDensity: 0.38,
    synonyms: ["coffee", "beans", "robusta", "arabica", "green", "grain", "sack", "agriculture"],
  },
  {
    productId: "p8",
    objectLabel: "Flexible 4K OLED Display Module",
    rgb: [58, 114, 198],
    brightness: 0.48,
    saturation: 0.62,
    edgeDensity: 0.34,
    synonyms: ["oled", "display", "screen", "monitor", "panel", "4k", "led", "tv", "ui", "ux"],
  },
  {
    productId: "p9",
    objectLabel: "550W Monocrystalline Solar Panel",
    rgb: [24, 58, 128],
    brightness: 0.36,
    saturation: 0.64,
    edgeDensity: 0.5,
    synonyms: ["solar", "panel", "pv", "solar-module", "renewable", "energy", "topcon"],
  },
  {
    productId: "p10",
    objectLabel: "6-Axis Industrial Robotic Arm",
    rgb: [216, 118, 52],
    brightness: 0.58,
    saturation: 0.52,
    edgeDensity: 0.52,
    synonyms: ["robot", "robotic", "arm", "automation", "6-axis", "welding", "machinery"],
  },
  {
    productId: "p11",
    objectLabel: "Multiparameter ICU Patient Monitor",
    rgb: [215, 228, 238],
    brightness: 0.82,
    saturation: 0.18,
    edgeDensity: 0.44,
    synonyms: ["medical", "patient", "monitor", "icu", "ecg", "hospital", "healthcare"],
  },
  {
    productId: "p12",
    objectLabel: "Custom Corrugated Kraft Shipping Box",
    rgb: [204, 162, 108],
    brightness: 0.64,
    saturation: 0.41,
    edgeDensity: 0.32,
    synonyms: ["box", "carton", "kraft", "packaging", "corrugated", "shipping", "cardboard"],
  },
  {
    productId: "p13",
    objectLabel: "Battery-Grade Lithium Carbonate Drum",
    rgb: [68, 92, 186],
    brightness: 0.49,
    saturation: 0.46,
    edgeDensity: 0.36,
    synonyms: ["lithium", "carbonate", "chemical", "powder", "drum", "battery", "material"],
  },
  {
    productId: "p14",
    objectLabel: "Industrial RS485 Air & Temp Sensor",
    rgb: [194, 212, 216],
    brightness: 0.78,
    saturation: 0.16,
    edgeDensity: 0.41,
    synonyms: ["sensor", "rs485", "modbus", "temperature", "air", "iot", "probe"],
  },
  {
    productId: "p15",
    objectLabel: "Forged Stainless Steel Gate Valve",
    rgb: [148, 162, 178],
    brightness: 0.62,
    saturation: 0.14,
    edgeDensity: 0.54,
    synonyms: ["valve", "gate", "flanged", "stainless", "steel", "pipe", "pn40"],
  },
  {
    productId: "p16",
    objectLabel: "3-Phase Industrial Electric Motor 15kW",
    rgb: [42, 86, 175],
    brightness: 0.44,
    saturation: 0.48,
    edgeDensity: 0.58,
    synonyms: ["motor", "electric", "induction", "ie3", "15kw", "stator", "pump"],
  },
  {
    productId: "p17",
    objectLabel: "Food-Grade Virgin HDPE Granules Bag",
    rgb: [198, 226, 244],
    brightness: 0.84,
    saturation: 0.24,
    edgeDensity: 0.29,
    synonyms: ["hdpe", "granules", "resin", "pellet", "polymer", "plastic", "bag"],
  },
  {
    productId: "p18",
    objectLabel: "Compostable Eco Courier Mailer Bag",
    rgb: [46, 168, 120],
    brightness: 0.56,
    saturation: 0.54,
    edgeDensity: 0.27,
    synonyms: ["mailer", "bag", "compostable", "biodegradable", "courier", "packaging"],
  },
  {
    productId: "p19",
    objectLabel: "Forged Alloy Truck Wheel Hub",
    rgb: [170, 178, 188],
    brightness: 0.68,
    saturation: 0.08,
    edgeDensity: 0.61,
    synonyms: ["wheel", "hub", "rim", "truck", "alloy", "forged", "axle"],
  },
  {
    productId: "p20",
    objectLabel: "Medical Nitrile Examination Gloves",
    rgb: [76, 146, 232],
    brightness: 0.64,
    saturation: 0.55,
    edgeDensity: 0.31,
    synonyms: ["gloves", "nitrile", "medical", "exam", "ppe", "hospital", "disposable"],
  },
  {
    productId: "p21",
    objectLabel: "Marine-Grade Hardwood Plywood Sheets",
    rgb: [186, 124, 48],
    brightness: 0.54,
    saturation: 0.58,
    edgeDensity: 0.45,
    synonyms: ["plywood", "wood", "timber", "sheet", "lumber", "board", "marine"],
  },
  {
    productId: "p22",
    objectLabel: "Flame-Retardant Jacquard Upholstery Fabric",
    rgb: [164, 42, 88],
    brightness: 0.41,
    saturation: 0.61,
    edgeDensity: 0.43,
    synonyms: ["fabric", "upholstery", "textile", "jacquard", "roll", "cloth"],
  },
];

export function recognizeProductsFromVisual(
  features: VisualFeatures,
  extraKeywords: string[] = [],
  catalog: Product[] = MOCK_PRODUCTS,
  detectedObjectOverride?: string
): VisualRecognitionResponse {
  const GENERIC_FILE_TOKENS = new Set([
    "img", "image", "photo", "pic", "picture", "png", "jpg", "jpeg", "webp", "svg",
  ]);
  const fileTokens = (features.fileName || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .split(/\s+/)
    .filter((t) => t.length >= 2 && !GENERIC_FILE_TOKENS.has(t));
  const queryTokens = [...new Set([...fileTokens, ...extraKeywords.map((k) => k.toLowerCase())])];

  const scored: VisualProductMatch[] = catalog.map((product) => {
    const profile = PRODUCT_VISUAL_PROFILES.find((p) => p.productId === product.id);
    const reasons: string[] = [];

    // 1. Visual color/brightness/texture similarity (0..65)
    let visualScore = 40;
    if (profile) {
      const dr = (features.avgRgb[0] - profile.rgb[0]) / 255;
      const dg = (features.avgRgb[1] - profile.rgb[1]) / 255;
      const db = (features.avgRgb[2] - profile.rgb[2]) / 255;
      const colorDist = Math.sqrt((dr * dr + dg * dg + db * db) / 3);
      const brightDiff = Math.abs(features.brightness - profile.brightness);
      const satDiff = Math.abs(features.saturation - profile.saturation);
      const edgeDiff = Math.abs(features.edgeDensity - profile.edgeDensity);

      const colorSim = Math.max(0, 1 - colorDist * 1.8);
      const toneSim = Math.max(0, 1 - (brightDiff * 0.8 + satDiff * 0.7 + edgeDiff * 0.6));
      visualScore = Math.round(colorSim * 40 + toneSim * 25);

      if (colorSim > 0.72) reasons.push("Color palette match");
      if (toneSim > 0.7) reasons.push("Material & texture match");
    }

    // 2. Semantic / filename / AI keyword alignment (0..35)
    let semanticHits = 0;
    const searchable = [
      product.title.toLowerCase(),
      product.category.name.toLowerCase(),
      ...product.tags.map((t) => t.toLowerCase()),
      ...(profile?.synonyms ?? []),
    ];

    for (const token of queryTokens) {
      if (searchable.some((entry) => entry.includes(token) || token.includes(entry))) {
        semanticHits += 1;
      }
    }

    const semanticScore = Math.min(35, semanticHits * 18);
    if (semanticHits > 0) reasons.push("Object & category signal");
    if (reasons.length === 0) reasons.push("Catalog visual match");

    const totalScore = Math.min(98, Math.max(42, visualScore + semanticScore + 18));
    return { product, score: totalScore, matchReasons: reasons };
  });

  scored.sort((a, b) => b.score - a.score);
  const top = scored[0];
  const topProfile = PRODUCT_VISUAL_PROFILES.find((p) => p.productId === top?.product.id);

  const keywords = Array.from(
    new Set([
      ...(top?.product.tags.slice(0, 3) ?? []),
      ...(extraKeywords.slice(0, 2)),
      top?.product.category.name.split(" ")[0] ?? "Industrial",
    ])
  ).slice(0, 4);

  return {
    detectedObject: detectedObjectOverride || topProfile?.objectLabel || top?.product.title || "B2B Product",
    detectedCategory: top?.product.category.name || "Industrial Goods",
    confidence: top?.score ?? 82,
    keywords,
    matches: scored.slice(0, 4),
    engine: extraKeywords.length > 0 && detectedObjectOverride ? "gemini-vision" : "visual-signature",
  };
}

export async function extractImageVisualFeatures(
  src: string,
  fileName?: string
): Promise<VisualFeatures> {
  if (typeof window === "undefined") {
    return { avgRgb: [140, 148, 160], brightness: 0.56, saturation: 0.15, edgeDensity: 0.35, fileName };
  }

  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      try {
        const size = 32;
        const canvas = document.createElement("canvas");
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve({ avgRgb: [140, 148, 160], brightness: 0.56, saturation: 0.15, edgeDensity: 0.35, fileName });
          return;
        }
        ctx.drawImage(img, 0, 0, size, size);
        const { data } = ctx.getImageData(0, 0, size, size);

        let rSum = 0;
        let gSum = 0;
        let bSum = 0;
        let satSum = 0;
        let edgeSum = 0;
        const count = size * size;

        for (let i = 0; i < data.length; i += 4) {
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          rSum += r;
          gSum += g;
          bSum += b;

          const max = Math.max(r, g, b);
          const min = Math.min(r, g, b);
          satSum += max === 0 ? 0 : (max - min) / max;

          if (i >= 4) {
            const diff =
              Math.abs(r - data[i - 4]) +
              Math.abs(g - data[i - 3]) +
              Math.abs(b - data[i - 2]);
            if (diff > 75) edgeSum += 1;
          }
        }

        const avgRgb: [number, number, number] = [
          Math.round(rSum / count),
          Math.round(gSum / count),
          Math.round(bSum / count),
        ];
        const brightness = Number(
          ((avgRgb[0] * 0.299 + avgRgb[1] * 0.587 + avgRgb[2] * 0.114) / 255).toFixed(2)
        );
        const saturation = Number((satSum / count).toFixed(2));
        const edgeDensity = Number((edgeSum / count).toFixed(2));

        resolve({ avgRgb, brightness, saturation, edgeDensity, fileName });
      } catch {
        resolve({ avgRgb: [140, 148, 160], brightness: 0.56, saturation: 0.15, edgeDensity: 0.35, fileName });
      }
    };
    img.onerror = () => {
      resolve({ avgRgb: [140, 148, 160], brightness: 0.56, saturation: 0.15, edgeDensity: 0.35, fileName });
    };
    img.src = src;
  });
}
