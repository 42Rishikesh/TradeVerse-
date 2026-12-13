import { describe, it, expect, beforeEach } from "vitest";
import { render, screen, fireEvent, within } from "@testing-library/react";
import { Header } from "@/components/layout/header";
import { usePreferencesStore } from "@/lib/store/preferences-store";
import { useAuthStore } from "@/lib/store/auth-store";
import { useWishlistStore } from "@/lib/store/wishlist-store";

// ============================================
// Header Component Tests
// ============================================
describe("Header", () => {
  beforeEach(() => {
    usePreferencesStore.setState({ language: "en", currency: "USD" });
    useAuthStore.setState({ user: null, token: null, isAuthenticated: false });
    useWishlistStore.setState({ items: [] });
  });

  it("renders without crashing", () => {
    render(<Header />);
    const tradeTexts = screen.getAllByText(/Trade/);
    expect(tradeTexts.length).toBeGreaterThan(0);
  });

  it("removes the top announcement bar from the header", () => {
    render(<Header />);
    expect(screen.queryByText(/World's Leading B2B Marketplace/i)).not.toBeInTheDocument();
  });

  it("renders Help Center, Language, Currency, and Auth links inside the menu nav", () => {
    render(<Header />);
    const nav = screen.getByRole("navigation");
    expect(within(nav).getByText("Help Center")).toBeInTheDocument();
    expect(within(nav).queryByText("Trade Insights")).not.toBeInTheDocument();
    expect(within(nav).queryByText("Trade Intelligence")).not.toBeInTheDocument();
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

  it("temporarily hides Trade Intelligence and Trade Insights from header nav", () => {
    render(<Header />);
    expect(screen.queryByText("Trade Insights")).not.toBeInTheDocument();
    expect(screen.queryByText("Trade Intelligence")).not.toBeInTheDocument();
  });

  it("renders the Sign In button when not authenticated", () => {
    render(<Header />);
    expect(screen.getByText(/Sign In/i)).toBeInTheDocument();
  });

  it("renders the Join Free button when not authenticated", () => {
    render(<Header />);
    expect(screen.getByText(/Join Free/i)).toBeInTheDocument();
  });

  it("opens language and currency menus on click and updates selection", () => {
    render(<Header />);
    const nav = screen.getByRole("navigation");

    const langTrigger = within(nav).getByRole("button", { name: /English/i });
    expect(langTrigger).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(langTrigger);
    expect(langTrigger).toHaveAttribute("aria-expanded", "true");

    fireEvent.click(within(nav).getByRole("menuitem", { name: /Español/i }));
    expect(within(nav).getByRole("button", { name: /Español/i })).toHaveAttribute("aria-expanded", "false");
    expect(within(nav).getByText("Ayuda")).toBeInTheDocument();

    const curTrigger = within(nav).getByRole("button", { name: /USD/i });
    expect(curTrigger).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(curTrigger);
    expect(curTrigger).toHaveAttribute("aria-expanded", "true");

    fireEvent.click(within(nav).getByRole("menuitem", { name: /EUR — Euro/i }));
    expect(within(nav).getByText("EUR")).toBeInTheDocument();
    expect(usePreferencesStore.getState().currency).toBe("EUR");
  });

  it("renders multiple navigation elements", () => {
    const { container } = render(<Header />);
    const links = container.querySelectorAll("a");
    expect(links.length).toBeGreaterThan(3);
  });

  it("hides wishlist and notification icons when signed out", () => {
    render(<Header />);
    expect(screen.queryByRole("button", { name: "Wishlist" })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Notifications and Messages" })).not.toBeInTheDocument();
  });

  it("shows interactive wishlist and combined bell inbox when signed in", () => {
    useAuthStore.setState({
      isAuthenticated: true,
      token: "test-token",
      user: {
        id: "u1",
        email: "test-buyer@example.com",
        firstName: "Alex",
        lastName: "Buyer",
        role: "buyer",
      },
    });
    useWishlistStore.setState({
      items: [
        {
          id: "p1",
          slug: "industrial-iot-gateway-module",
          title: "Industrial IoT Gateway Module",
          priceMin: 45,
          priceMax: 89,
          moqUnit: "pieces",
          companyName: "Shenzhen TechPro",
        },
      ],
    });

    render(<Header />);

    fireEvent.click(screen.getByRole("button", { name: "Wishlist" }));
    expect(screen.getByText(/Saved Wishlist \(1\)/i)).toBeInTheDocument();
    expect(screen.getByText("Industrial IoT Gateway Module")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Notifications and Messages" }));
    expect(screen.getByText("Notifications & Inbox")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Alerts/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /^Messages \(/i }));
    expect(screen.getByRole("link", { name: /Open Messages Inbox/i })).toHaveAttribute("href", "/messages");
  });

  it("uses unified auto-find search without separate product/supplier/company tabs", () => {
    render(<Header />);
    expect(screen.queryByRole("button", { name: /^products$/i })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /^suppliers$/i })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /^companies$/i })).not.toBeInTheDocument();

    const searchInput = screen.getByRole("textbox", {
      name: /Search products, suppliers, and companies/i,
    });
    fireEvent.focus(searchInput);
    fireEvent.change(searchInput, { target: { value: "Shenzhen" } });

    expect(screen.getByText("Shenzhen TechPro Electronics Co.")).toBeInTheDocument();
    expect(screen.getByText(/Industrial IoT Gateway Module/i)).toBeInTheDocument();
  });

  it("opens the TradeVerse Lens visual product search modal from the search bar", () => {
    render(<Header />);
    const lensButton = screen.getByRole("button", { name: /Visual product search/i });
    fireEvent.click(lensButton);
    expect(
      screen.getByRole("dialog", { name: /TradeVerse Lens Visual Product Search/i })
    ).toBeInTheDocument();
    expect(screen.getByText(/Upload Image/i)).toBeInTheDocument();
    expect(screen.getByText(/CNC Machine/i)).toBeInTheDocument();
  });
});
