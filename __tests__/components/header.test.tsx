import { describe, it, expect } from "vitest";
import { render, screen, fireEvent, within } from "@testing-library/react";
import { Header } from "@/components/layout/header";

// ============================================
// Header Component Tests
// ============================================
describe("Header", () => {
  it("renders without crashing", () => {
    render(<Header />);
    // The header should contain "Trade" brand text (appears multiple times)
    const tradeTexts = screen.getAllByText(/Trade/);
    expect(tradeTexts.length).toBeGreaterThan(0);
  });

  it("removes the top announcement bar from the header", () => {
    render(<Header />);
    expect(screen.queryByText(/World's Leading B2B Marketplace/i)).not.toBeInTheDocument();
  });

  it("renders Help Center, Trade Insights, Language, Currency, and Auth links inside the menu nav", () => {
    render(<Header />);
    const nav = screen.getByRole("navigation");
    expect(within(nav).getByText("Help Center")).toBeInTheDocument();
    expect(within(nav).getByText("Trade Insights")).toBeInTheDocument();
    expect(within(nav).getAllByText("English").length).toBeGreaterThan(0);
    expect(within(nav).getByText("USD")).toBeInTheDocument();
    expect(within(nav).getByText(/Sign In/i)).toBeInTheDocument();
    expect(within(nav).getByText(/Join Free/i)).toBeInTheDocument();
  });

  it("renders the Help Center link", () => {
    render(<Header />);
    const helpLinks = screen.getAllByText("Help Center");
    expect(helpLinks.length).toBeGreaterThan(0);
  });

  it("renders the Trade Insights link", () => {
    render(<Header />);
    const blogLinks = screen.getAllByText("Trade Insights");
    expect(blogLinks.length).toBeGreaterThan(0);
  });

  it("renders the Sign In button when not authenticated", () => {
    render(<Header />);
    expect(screen.getByText(/Sign In/i)).toBeInTheDocument();
  });

  it("renders the Join Free button when not authenticated", () => {
    render(<Header />);
    expect(screen.getByText(/Join Free/i)).toBeInTheDocument();
  });

  it("updates selected language and currency in the menu", () => {
    render(<Header />);
    const nav = screen.getByRole("navigation");
    fireEvent.click(within(nav).getByText("Español"));
    expect(within(nav).getAllByText("Español").length).toBeGreaterThan(1);

    fireEvent.click(within(nav).getByText(/EUR — Euro/));
    expect(within(nav).getByText("EUR")).toBeInTheDocument();
  });

  it("renders multiple navigation elements", () => {
    const { container } = render(<Header />);
    const links = container.querySelectorAll("a");
    expect(links.length).toBeGreaterThan(3);
  });
});
