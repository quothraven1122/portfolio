import { create } from "zustand";

type Language = "ko" | "en";
type LanguageState = {
  language: Language;
  switchLanguage: () => void;
};

const useLanguage = create<LanguageState>((set) => ({
  language: "ko",
  switchLanguage: () =>
    set((state) => ({
      language: state.language === "ko" ? "en" : "ko",
    })),
}));

export default useLanguage;
