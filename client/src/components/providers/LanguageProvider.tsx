import { useState, useEffect, ReactNode } from "react";
import { 
  LanguageContext, 
  Language, 
  getTranslation, 
  translations,
  saveLanguagePreference,
  getSavedLanguagePreference
} from "@/lib/i18n";

interface LanguageProviderProps {
  children: ReactNode;
}

export const LanguageProvider = ({ children }: LanguageProviderProps) => {
  // Check for saved preference in localStorage, fall back to "en"
  const [language, setLanguage] = useState<Language>(() => {
    const savedLang = getSavedLanguagePreference();
    // Check if the user's browser is set to Mandarin Chinese
    const browserLang = navigator.language.toLowerCase();
    if (savedLang) return savedLang;
    if (browserLang.startsWith("zh")) return "zh";
    return "en";
  });

  // Save language preference to localStorage when it changes
  useEffect(() => {
    saveLanguagePreference(language);
    document.documentElement.setAttribute("lang", language);
  }, [language]);

  // Translation function
  const t = (key: string): string => {
    // If no translation is found, return the key
    return getTranslation(translations[language], key) || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};
