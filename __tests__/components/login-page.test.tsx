import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import LoginPage from "@/app/(auth)/login/page";

// Mock the auth store
vi.mock("@/lib/store/auth-store", () => ({
  useAuthStore: Object.assign(
    () => ({
      user: null,
      isAuthenticated: false,
      login: vi.fn().mockResolvedValue({ success: false, error: "Invalid credentials" }),
      logout: vi.fn(),
    }),
    {
      getState: () => ({
        user: null,
        isAuthenticated: false,
      }),
    }
  ),
}));

// ============================================
// Login Page Tests
// ============================================
describe("LoginPage", () => {
  it("renders the login form", () => {
    render(<LoginPage />);
    expect(screen.getByText("Welcome Back")).toBeInTheDocument();
    expect(screen.getByText(/Sign in to your TradeVerse account/i)).toBeInTheDocument();
  });

  it("renders email input with correct placeholder", () => {
    render(<LoginPage />);
    expect(screen.getByPlaceholderText("you@company.com")).toBeInTheDocument();
  });

  it("renders password input", () => {
    render(<LoginPage />);
    // Password placeholder is bullet characters
    const passwordInput = screen.getByPlaceholderText("••••••••");
    expect(passwordInput).toBeInTheDocument();
  });

  it("renders the Sign In button", () => {
    render(<LoginPage />);
    expect(screen.getByText("Sign In")).toBeInTheDocument();
  });

  it("renders the forgot password link", () => {
    render(<LoginPage />);
    const link = screen.getByText("Forgot password?");
    expect(link).toBeInTheDocument();
    expect(link.closest("a")).toHaveAttribute("href", "/forgot-password");
  });

  it("renders the Create Account link", () => {
    render(<LoginPage />);
    const link = screen.getByText("Create Account");
    expect(link).toBeInTheDocument();
    expect(link.closest("a")).toHaveAttribute("href", "/register");
  });

  it("renders social login buttons (Google, Apple, Facebook, LinkedIn) without Microsoft", () => {
    render(<LoginPage />);
    expect(screen.getByText("Google")).toBeInTheDocument();
    expect(screen.getByText("Apple")).toBeInTheDocument();
    expect(screen.getByText("Facebook")).toBeInTheDocument();
    expect(screen.getByText("LinkedIn")).toBeInTheDocument();
    expect(screen.queryByText("Microsoft")).not.toBeInTheDocument();
  });

  it("allows switching between Email and Mobile No. login inputs", () => {
    render(<LoginPage />);
    fireEvent.click(screen.getByRole("tab", { name: /Mobile No\./i }));
    const mobileInput = screen.getByPlaceholderText("+91 98765 43210");
    expect(mobileInput).toBeInTheDocument();
    fireEvent.change(mobileInput, { target: { value: "+91 98765 43210" } });
    expect(mobileInput).toHaveValue("+91 98765 43210");

    fireEvent.click(screen.getByRole("tab", { name: /^Email$/i }));
    expect(screen.getByPlaceholderText("you@company.com")).toBeInTheDocument();
  });

  it("allows typing in email input", () => {
    render(<LoginPage />);
    const emailInput = screen.getByPlaceholderText("you@company.com");
    fireEvent.change(emailInput, { target: { value: "test@example.com" } });
    expect(emailInput).toHaveValue("test@example.com");
  });

  it("allows typing in password input", () => {
    render(<LoginPage />);
    const passwordInput = screen.getByPlaceholderText("••••••••");
    fireEvent.change(passwordInput, { target: { value: "mypassword123" } });
    expect(passwordInput).toHaveValue("mypassword123");
  });

  it("password input is of type password by default", () => {
    render(<LoginPage />);
    const passwordInput = screen.getByPlaceholderText("••••••••");
    expect(passwordInput).toHaveAttribute("type", "password");
  });

  it("renders the Remember me checkbox", () => {
    render(<LoginPage />);
    expect(screen.getByText("Remember me")).toBeInTheDocument();
    expect(screen.getByRole("checkbox")).toBeInTheDocument();
  });

  it("does not expose default or demo credentials on login page", () => {
    const { container } = render(<LoginPage />);
    expect(screen.queryByText(/Demo accounts:/i)).not.toBeInTheDocument();
    expect(container.textContent).not.toMatch(/demo account/i);
  });
});
