// context/ThemeContext.js
import { createContext, useContext, useState, useEffect } from "react";
import { countryThemes, defaultTheme } from "../config/countryThemes";
import { useUserNationality } from "../hooks/useUserNationality";

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const { nationality, loading, refreshNationality } = useUserNationality(); // 🔥 Ajouté refreshNationality
  const [theme, setTheme] = useState(defaultTheme);

  useEffect(() => {
    if (!loading) {
      const selectedTheme = countryThemes[nationality] || defaultTheme;
      setTheme(selectedTheme);
    }
  }, [nationality, loading]);

  // 🔥 Fonction pour forcer la mise à jour du thème
  const updateTheme = () => {
    refreshNationality(); // Recharge la nationalité
  };

  return (
    <ThemeContext.Provider value={{ theme, updateTheme, refreshTheme: updateTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);