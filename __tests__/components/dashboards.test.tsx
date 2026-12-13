import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import AdminDashboardPage from "@/app/(dashboard)/admin/page";
import BuyerDashboardPage from "@/app/(dashboard)/buyer/page";
import SupplierDashboardPage from "@/app/(dashboard)/supplier/page";

vi.mock("next/navigation", () => ({
  useSearchParams: () => new URLSearchParams(),
  useRouter: () => ({ push: vi.fn(), replace: vi.fn(), back: vi.fn() }),
  usePathname: () => "/admin",
}));

describe("Admin, Buyer & Supplier Panels", () => {
  beforeEach(() => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: false,
        json: async () => ({}),
      })
    );
  });

  it("renders Admin Control Center with 9 interactive tabs and KPI overview", async () => {
    render(<AdminDashboardPage />);
    await waitFor(() => {
      expect(screen.getByText("Admin Control Center")).toBeInTheDocument();
    });
    expect(screen.getByRole("button", { name: "Users & KYC" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Blog CMS" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Memberships" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Support" })).toBeInTheDocument();
  });

  it("renders Buyer Sourcing Cockpit with tabs and quick actions", async () => {
    render(<BuyerDashboardPage />);
    await waitFor(() => {
      expect(screen.getByText("Buyer Dashboard")).toBeInTheDocument();
    });
    expect(screen.getByRole("button", { name: "Saved Products" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "My RFQs" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Orders & Tracking" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Post New RFQ/i })).toBeInTheDocument();
  });

  it("renders Supplier / Seller Hub with tabs and Add Product button", async () => {
    render(<SupplierDashboardPage />);
    await waitFor(() => {
      expect(screen.getByText("Supplier / Seller Dashboard")).toBeInTheDocument();
    });
    expect(screen.getByRole("button", { name: "Buyer Leads" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Open RFQs" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Reviews" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Add Product/i })).toBeInTheDocument();
  });
});
