import { createContext, useContext } from "react";
import { enTranslations } from "./translations/en";
import { zhTranslations } from "./translations/zh";

export type Language = "en" | "zh";

export type Translations = {
  [key: string]: string | Translations;
};

export const translations: Record<Language, Translations> = {
  en: enTranslations,
  zh: zhTranslations,
};

export interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: string) => string;
}

export const LanguageContext = createContext<LanguageContextType>({
  language: "en",
  setLanguage: () => {},
  t: (key) => key,
});

export const useLanguage = () => useContext(LanguageContext);

export const useTranslation = () => {
  const { t } = useContext(LanguageContext);
  return { t };
};

// Helper function to get a translation by key path
export function getTranslation(obj: Translations, path: string): string {
  const keys = path.split(".");
  let current: string | Translations = obj;

  for (const key of keys) {
    if (typeof current !== "object") {
      return path; // Return the path if we hit a leaf before the end of the path
    }
    
    if (!(key in current)) {
      return path; // Key not found, return the path
    }
    
    current = current[key];
  }

  if (typeof current !== "string") {
    return path; // Return the path if the result is not a string
  }

  return current;
}

// Helper function to save the language preference to localStorage
export function saveLanguagePreference(language: Language): void {
  try {
    localStorage.setItem("language", language);
  } catch (error) {
    console.error("Failed to save language preference to localStorage:", error);
  }
}

// Helper function to get the saved language preference from localStorage
export function getSavedLanguagePreference(): Language | null {
  try {
    const savedLanguage = localStorage.getItem("language") as Language | null;
    return savedLanguage;
  } catch (error) {
    console.error("Failed to get language preference from localStorage:", error);
    return null;
  }
}
