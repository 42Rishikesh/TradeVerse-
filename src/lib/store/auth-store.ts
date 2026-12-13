/* ============================================
   TradeVerse — Zustand Auth Store
   ============================================ */

import { create } from "zustand";
import { persist } from "zustand/middleware";

interface AuthUser {
  id: string;
  email: string;
  phone?: string | null;
  firstName: string;
  lastName: string;
  role: string;
  company?: string | null;
  country?: string | null;
  avatar?: string | null;
}

interface AuthState {
  user: AuthUser | null;
  token: string | null;
  isLoading: boolean;
  isAuthenticated: boolean;

  setAuth: (user: AuthUser, token: string) => void;
  logout: () => Promise<void>;
  fetchUser: () => Promise<void>;
  login: (
    identifier: string,
    password: string,
    method?: "email" | "phone"
  ) => Promise<{ success: boolean; error?: string }>;
  register: (data: {
    email: string; phone?: string; password: string; firstName: string; lastName: string;
    role: "buyer" | "supplier"; company?: string; country?: string;
    emailVerificationToken?: string; phoneVerificationToken?: string;
  }) => Promise<{ success: boolean; error?: string }>;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isLoading: false,
      isAuthenticated: false,

      setAuth: (user, token) => set({ user, token, isAuthenticated: true }),

      logout: async () => {
        try {
          await fetch("/api/auth/logout", { method: "POST" });
        } catch { /* ignore */ }
        set({ user: null, token: null, isAuthenticated: false });
      },

      fetchUser: async () => {
        set({ isLoading: true });
        try {
          const res = await fetch("/api/auth/me");
          if (res.ok) {
            const data = await res.json();
            set({ user: data.user, isAuthenticated: true, isLoading: false });
          } else {
            set({ user: null, token: null, isAuthenticated: false, isLoading: false });
          }
        } catch {
          set({ isLoading: false });
        }
      },

      login: async (identifier, password, method = "email") => {
        try {
          const payload =
            method === "phone"
              ? { phone: identifier, password }
              : { email: identifier, password };
          const res = await fetch("/api/auth/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          });
          const data = await res.json();
          if (res.ok) {
            set({ user: data.user, token: data.token, isAuthenticated: true });
            return { success: true };
          }
          return { success: false, error: data.error };
        } catch {
          return { success: false, error: "Network error" };
        }
      },

      register: async (input) => {
        try {
          const res = await fetch("/api/auth/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(input),
          });
          const data = await res.json();
          if (res.ok) {
            set({ user: data.user, token: data.token, isAuthenticated: true });
            return { success: true };
          }
          return { success: false, error: data.error };
        } catch {
          return { success: false, error: "Network error" };
        }
      },
    }),
    {
      name: "tradeverse-auth",
      partialize: (state) => ({ user: state.user, token: state.token, isAuthenticated: state.isAuthenticated }),
    }
  )
);
