"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

export type ThemeId = "aura" | "luxe" | "signal";

type ThemeContextValue = {
  theme: ThemeId;
  setTheme: (theme: ThemeId) => void;
  themes: { id: ThemeId; label: string; blurb: string }[];
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

export const THEME_OPTIONS = [
  {
    id: "aura" as const,
    label: "Aura",
    blurb: "New · lukebaffait-inspired · red aurora",
  },
  {
    id: "luxe" as const,
    label: "Luxe",
    blurb: "Saved · warm black · champagne gold",
  },
  {
    id: "signal" as const,
    label: "Signal",
    blurb: "Saved · cinematic · Syne typography",
  },
];

const STORAGE_KEY = "nk-portfolio-theme-v2";
const VALID: ThemeId[] = ["aura", "luxe", "signal"];

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeId>("aura");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY) as ThemeId | null;
    const initial = saved && VALID.includes(saved) ? saved : "aura";
    document.documentElement.setAttribute("data-theme", initial);
    setThemeState(initial);
    setReady(true);
  }, []);

  const setTheme = useCallback((next: ThemeId) => {
    setThemeState(next);
    document.documentElement.setAttribute("data-theme", next);
    window.localStorage.setItem(STORAGE_KEY, next);
  }, []);

  const value = useMemo(
    () => ({ theme, setTheme, themes: THEME_OPTIONS }),
    [theme, setTheme]
  );

  return (
    <ThemeContext.Provider value={value}>
      <div style={{ opacity: ready ? 1 : 0, transition: "opacity 0.25s ease" }}>
        {children}
      </div>
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}
