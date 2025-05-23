import { createContext, useContext, useState, useEffect, ReactNode } from "react";

type Theme = "light" | "dark";

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType>({
  theme: "light",
  toggleTheme: () => {},
});

export const useTheme = () => useContext(ThemeContext);

interface ThemeProviderProps {
  children: ReactNode;
}

export const ThemeProvider = ({ children }: ThemeProviderProps) => {
  const [theme, setTheme] = useState<Theme>(() => {
    try {
      // Try to get the theme from localStorage
      const savedTheme = localStorage.getItem("theme") as Theme | null;
      
      // Check if the user has a system preference
      const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      
      // Return the saved theme, or the system preference, or "light" as default
      return savedTheme || (systemPrefersDark ? "dark" : "light");
    } catch (error) {
      console.error("Failed to get theme from localStorage:", error);
      return "light";
    }
  });

  // Effect to handle theme changes
  useEffect(() => {
    // Toggle the dark class on the document element based on the theme
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    
    // Save the theme to localStorage
    try {
      localStorage.setItem("theme", theme);
    } catch (error) {
      console.error("Failed to save theme to localStorage:", error);
    }
  }, [theme]);

  // Function to toggle the theme
  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
