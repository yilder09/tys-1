"use client";
import React, { createContext, useContext, useState, useEffect } from "react";

type Theme = "light" | "dark";

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
  setThemeMode: (mode: Theme) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>("light");
  const [mounted, setMounted] = useState(false);

  // Sincroniza clases y atributos en <html> y <body>
  const applyThemeToDOM = (newTheme: Theme) => {
    const root = document.documentElement;
    if (newTheme === "dark") {
      root.classList.add("dark");
      root.setAttribute("data-theme", "dark");
      document.body?.classList.add("dark");
    } else {
      root.classList.remove("dark");
      root.setAttribute("data-theme", "light");
      document.body?.classList.remove("dark");
    }
  };

  useEffect(() => {
    try {
      const saved = localStorage.getItem("tys_theme") as Theme | null;
      if (saved === "dark" || saved === "light") {
        setTheme(saved);
        applyThemeToDOM(saved);
      } else {
        const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
        const initialTheme: Theme = prefersDark ? "dark" : "light";
        setTheme(initialTheme);
        applyThemeToDOM(initialTheme);
      }
    } catch {
      // Ignorar errores en entornos sin localStorage
    }
    setMounted(true);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => {
      const nextTheme: Theme = prev === "dark" ? "light" : "dark";
      applyThemeToDOM(nextTheme);
      try {
        localStorage.setItem("tys_theme", nextTheme);
      } catch {
        // Ignorar
      }
      return nextTheme;
    });
  };

  const setThemeMode = (mode: Theme) => {
    setTheme(mode);
    applyThemeToDOM(mode);
    try {
      localStorage.setItem("tys_theme", mode);
    } catch {
      // Ignorar
    }
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setThemeMode }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme debe usarse dentro de un ThemeProvider");
  }
  return context;
}
