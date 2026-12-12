import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { HeroSection } from "@/components/home/hero-section";

describe("HeroSection Carousel", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("renders the first slide initially", () => {
    render(<HeroSection />);
    expect(screen.getByText("Industrial Design & Global Sourcing")).toBeInTheDocument();
    expect(screen.getByText(/Verified Manufacturers/i)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Explore Products/i })).toHaveAttribute("href", "/products");
    expect(screen.getByRole("img")).toHaveAttribute("src", "/images/hero/slide-1-industrial-design.jpg");
  });

  it("navigates to next and previous slides via arrow buttons", () => {
    render(<HeroSection />);
    const nextButtons = screen.getAllByRole("button", { name: /Next slide/i });
    fireEvent.click(nextButtons[0]);
    expect(screen.getByText("Smart UI/UX RFQ Matching")).toBeInTheDocument();
    expect(screen.getByRole("img")).toHaveAttribute("src", "/images/hero/slide-2-uiux-rfq.jpg");

    const prevButtons = screen.getAllByRole("button", { name: /Previous slide/i });
    fireEvent.click(prevButtons[0]);
    expect(screen.getByText("Industrial Design & Global Sourcing")).toBeInTheDocument();
  });

  it("jumps directly to a slide using the indicator dots", () => {
    render(<HeroSection />);
    const thirdDot = screen.getByRole("tab", { name: /Go to slide 3/i });
    fireEvent.click(thirdDot);
    expect(screen.getByText("End-to-End Protection")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Trade Services/i })).toHaveAttribute("href", "/trade-services");
  });

  it("removes the old static hero search input and trust stats text", () => {
    render(<HeroSection />);
    expect(screen.queryByText(/Trusted by 150,000\+ businesses worldwide/i)).not.toBeInTheDocument();
    expect(screen.queryByPlaceholderText(/Search products\.\.\./i)).not.toBeInTheDocument();
  });
});
