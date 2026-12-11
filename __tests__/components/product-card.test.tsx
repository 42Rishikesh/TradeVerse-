import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { ProductCard } from "@/components/products/product-card";
import type { Product } from "@/lib/types";

const mockProduct: Product = {
  id: "prod-1",
  companyId: "comp-1",
  company: {
    id: "comp-1",
    name: "SolarTech Global",
    slug: "solartech-global",
    logoUrl: "/logos/solartech.png",
    country: "China",
    countryFlag: "🇨🇳",
    isVerified: true,
    isPremium: false,
    verificationLevel: "verified",
    responseRate: 95,
    rating: 4.8,
  },
  categoryId: "cat-1",
  category: {
    id: "cat-1",
    name: "Solar Energy",
    slug: "solar-energy",
  },
  title: "High Efficiency Monocrystalline Solar Panel 550W",
  slug: "high-efficiency-monocrystalline-solar-panel-550w",
  description: "Premium monocrystalline solar panel with 21.5% efficiency",
  priceMin: 45,
  priceMax: 89,
  currency: "USD",
  moq: 100,
  moqUnit: "pieces",
  leadTime: "15-20 days",
  countryOfOrigin: "China",
  countryFlag: "🇨🇳",
  images: ["/products/solar1.jpg"],
  isActive: true,
  viewCount: 1200,
  inquiryCount: 45,
  rating: 4.5,
  reviewCount: 23,
  isFeatured: true,
  isTrending: true,
  tags: ["solar", "energy", "renewable"],
  createdAt: "2024-01-15T00:00:00Z",
  updatedAt: "2024-06-01T00:00:00Z",
};

// ============================================
// ProductCard Component Tests
// ============================================
describe("ProductCard", () => {
  it("renders the product title", () => {
    render(<ProductCard product={mockProduct} />);
    expect(screen.getByText(mockProduct.title)).toBeInTheDocument();
  });

  it("renders the price range", () => {
    render(<ProductCard product={mockProduct} />);
    expect(screen.getByText(/\$45/)).toBeInTheDocument();
    expect(screen.getByText(/\$89/)).toBeInTheDocument();
  });

  it("renders MOQ information", () => {
    render(<ProductCard product={mockProduct} />);
    expect(screen.getByText(/100/)).toBeInTheDocument();
  });

  it("renders the supplier name", () => {
    render(<ProductCard product={mockProduct} />);
    expect(screen.getByText("SolarTech Global")).toBeInTheDocument();
  });

  it("renders the category name", () => {
    render(<ProductCard product={mockProduct} />);
    expect(screen.getByText("Solar Energy")).toBeInTheDocument();
  });

  it("renders the country", () => {
    render(<ProductCard product={mockProduct} />);
    expect(screen.getByText(/China/)).toBeInTheDocument();
  });

  it("renders a link to the product detail page", () => {
    render(<ProductCard product={mockProduct} />);
    const link = screen.getByRole("link", { name: mockProduct.title });
    expect(link).toHaveAttribute("href", `/products/${mockProduct.slug}`);
  });

  it("renders trending badge for trending products", () => {
    render(<ProductCard product={mockProduct} />);
    expect(screen.getByText(/Trending/)).toBeInTheDocument();
  });

  it("does not render trending badge for non-trending products", () => {
    const nonTrending = { ...mockProduct, isTrending: false };
    render(<ProductCard product={nonTrending} />);
    expect(screen.queryByText(/Trending/)).not.toBeInTheDocument();
  });

  it("renders at least one interactive button", () => {
    render(<ProductCard product={mockProduct} />);
    const buttons = screen.getAllByRole("button");
    expect(buttons.length).toBeGreaterThan(0);
  });

  it("handles favorite toggle without error", () => {
    const { container } = render(<ProductCard product={mockProduct} />);
    const buttons = container.querySelectorAll("button");
    expect(buttons.length).toBeGreaterThan(0);
    // Click the first button (heart toggle)
    fireEvent.click(buttons[0]);
    // Re-query after re-render
    const updatedButtons = container.querySelectorAll("button");
    expect(updatedButtons.length).toBeGreaterThan(0);
  });

  it("renders in list view", () => {
    render(<ProductCard product={mockProduct} view="list" />);
    expect(screen.getByText(mockProduct.title)).toBeInTheDocument();
  });

  it("renders in grid view by default", () => {
    render(<ProductCard product={mockProduct} />);
    expect(screen.getByText(mockProduct.title)).toBeInTheDocument();
  });
});
