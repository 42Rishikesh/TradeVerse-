import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import AdminDashboardPage from "@/app/(dashboard)/admin/page";
import BuyerDashboardPage from "@/app/(dashboard)/buyer/page";
import SupplierDashboardPage from "@/app/(dashboard)/supplier/page";
import { useAuthStore } from "@/lib/store/auth-store";

vi.mock("next/navigation", () => ({
  useSearchParams: () => new URLSearchParams(),
  useRouter: () => ({ push: vi.fn(), replace: vi.fn(), back: vi.fn() }),
  usePathname: () => "/admin",
}));

describe("Admin, Buyer & Supplier Panels", () => {
  beforeEach(() => {
    useAuthStore.setState({ user: null, token: null, isAuthenticated: false, isLoading: false });
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: false,
        json: async () => ({}),
      })
    );
  });

  it("blocks unauthenticated visitors with Sign-In Required gates", async () => {
    render(<AdminDashboardPage />);
    await waitFor(() => {
      expect(screen.getByText("Admin Sign-In Required")).toBeInTheDocument();
    });

    render(<BuyerDashboardPage />);
    await waitFor(() => {
      expect(screen.getByText("Buyer Sign-In Required")).toBeInTheDocument();
    });

    render(<SupplierDashboardPage />);
    await waitFor(() => {
      expect(screen.getByText("Supplier Sign-In Required")).toBeInTheDocument();
    });
  });

  it("renders Admin Control Center with 9 interactive tabs when signed in as admin", async () => {
    useAuthStore.setState({
      isAuthenticated: true,
      token: "admin-token",
      isLoading: false,
      user: {
        id: "admin-1",
        email: "ops-admin@example.com",
        firstName: "Platform",
        lastName: "Admin",
        role: "admin",
      },
    });

    render(<AdminDashboardPage />);
    await waitFor(() => {
      expect(screen.getByText("Admin Control Center")).toBeInTheDocument();
    });
    expect(screen.getByRole("button", { name: "Users & KYC" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Blog CMS" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Memberships" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Support" })).toBeInTheDocument();
  });

  it("renders Buyer Sourcing Cockpit when signed in as buyer", async () => {
    useAuthStore.setState({
      isAuthenticated: true,
      token: "buyer-token",
      isLoading: false,
      user: {
        id: "buyer-1",
        email: "procurement@example.com",
        firstName: "John",
        lastName: "Doe",
        role: "buyer",
      },
    });

    render(<BuyerDashboardPage />);
    await waitFor(() => {
      expect(screen.getByText("Buyer Dashboard")).toBeInTheDocument();
    });
    expect(screen.getByRole("button", { name: "Saved Products" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "My RFQs" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Orders & Tracking" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Post New RFQ/i })).toBeInTheDocument();
  });

  it("renders Supplier / Seller Hub when signed in as supplier", async () => {
    useAuthStore.setState({
      isAuthenticated: true,
      token: "supplier-token",
      isLoading: false,
      user: {
        id: "supplier-1",
        email: "export@example.com",
        firstName: "Wei",
        lastName: "Zhang",
        role: "supplier",
      },
    });

    render(<SupplierDashboardPage />);
    await waitFor(() => {
      expect(screen.getByText("Supplier / Seller Dashboard")).toBeInTheDocument();
    });
    expect(screen.getByRole("button", { name: "Buyer Leads" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Open RFQs" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Reviews" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Add Product/i })).toBeInTheDocument();
  });

  it("allows dual-role user ('both') to access both Buyer and Supplier panels with zero starter activity", async () => {
    useAuthStore.setState({
      isAuthenticated: true,
      token: "dual-token",
      isLoading: false,
      user: {
        id: "dual-1",
        email: "trade.member@tradeverse.in",
        firstName: "Trade",
        lastName: "Member",
        role: "both",
      },
    });

    const { unmount } = render(<BuyerDashboardPage />);
    await waitFor(() => {
      expect(screen.getByText("Buyer Dashboard")).toBeInTheDocument();
    });
    expect(screen.getAllByText("0").length).toBeGreaterThanOrEqual(3);
    unmount();

    render(<SupplierDashboardPage />);
    await waitFor(() => {
      expect(screen.getByText("Supplier / Seller Dashboard")).toBeInTheDocument();
    });
    expect(screen.getByText("$0")).toBeInTheDocument();
  });
});
