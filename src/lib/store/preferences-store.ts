/* ============================================
   TradeVerse — Language & Currency Preferences Store
   ============================================ */

import { create } from "zustand";
import { persist } from "zustand/middleware";

export type LanguageCode = "en" | "zh" | "es" | "fr" | "ar" | "hi";
export type CurrencyCode = "USD" | "EUR" | "GBP" | "INR" | "AED";

interface PreferencesState {
  language: LanguageCode;
  currency: CurrencyCode;
  setLanguage: (language: LanguageCode) => void;
  setCurrency: (currency: CurrencyCode) => void;
}

export const usePreferencesStore = create<PreferencesState>()(
  persist(
    (set) => ({
      language: "en",
      currency: "USD",
      setLanguage: (language) => set({ language }),
      setCurrency: (currency) => set({ currency }),
    }),
    {
      name: "tradeverse-preferences",
      skipHydration: true,
    }
  )
);
