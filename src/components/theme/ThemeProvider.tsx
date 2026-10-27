"use client";

import React, {
  createContext,
  useContext,
  useSyncExternalStore,
  useCallback,
} from "react";

export type Theme = "dark" | "light" | "system";

interface ThemeContextType {
  theme: Theme;
  resolvedTheme: "dark" | "light";
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const listeners = new Set<() => void>();

function emitChange() {
  listeners.forEach((listener) => listener());
}

function getStoredTheme(): Theme {
  if (typeof window === "undefined") return "dark";
  try {
    const val = localStorage.getItem("theme");
    if (val === "light" || val === "dark" || val === "system") {
      return val;
    }
    return "dark";
  } catch {
    return "dark";
  }
}

function resolveTheme(t: Theme): "dark" | "light" {
  if (typeof window === "undefined") return "dark";
  if (t === "system") {
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }
  return t;
}

function applyThemeToDOM(resolved: "dark" | "light") {
  if (typeof window === "undefined") return;
  const root = document.documentElement;
  root.classList.remove("light", "dark");
  root.classList.add(resolved);
  root.setAttribute("data-theme", resolved);
  root.style.colorScheme = resolved;
}

function subscribe(callback: () => void) {
  listeners.add(callback);

  const mediaQuery =
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-color-scheme: dark)")
      : null;

  const handleMediaChange = () => {
    if (getStoredTheme() === "system") {
      applyThemeToDOM(resolveTheme("system"));
      emitChange();
    }
  };

  const handleStorageChange = (e: StorageEvent) => {
    if (e.key === "theme") {
      const val = e.newValue;
      const newT: Theme =
        val === "light" || val === "dark" || val === "system" ? val : "dark";
      applyThemeToDOM(resolveTheme(newT));
      emitChange();
    }
  };

  mediaQuery?.addEventListener("change", handleMediaChange);
  window.addEventListener("storage", handleStorageChange);

  return () => {
    listeners.delete(callback);
    mediaQuery?.removeEventListener("change", handleMediaChange);
    window.removeEventListener("storage", handleStorageChange);
  };
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const theme: Theme = useSyncExternalStore(
    subscribe,
    getStoredTheme,
    (): Theme => "dark"
  );

  const resolvedTheme = resolveTheme(theme);

  const setTheme = useCallback((newTheme: Theme) => {
    try {
      localStorage.setItem("theme", newTheme);
    } catch {
      // Storage unavailable
    }
    const resolved = resolveTheme(newTheme);
    applyThemeToDOM(resolved);
    emitChange();
  }, []);

  const toggleTheme = useCallback(() => {
    const nextTheme = resolvedTheme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
  }, [resolvedTheme, setTheme]);

  return (
    <ThemeContext.Provider
      value={{
        theme,
        resolvedTheme,
        setTheme,
        toggleTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
