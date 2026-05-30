import { create } from "zustand";

type Language = "es" | "en";

interface LanguageState {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
}

export const useLanguage = create<LanguageState>((set) => ({
  language: "es",
  setLanguage: (language) => set({ language }),
  toggleLanguage: () => set((state) => ({ language: state.language === "es" ? "en" : "es" })),
}));
