"use client";

import { Moon, Sun } from "lucide-react";

/**
 * Class-based light/dark theme toggle.
 * Renders both icons via CSS (`dark:` variant) so there is zero hydration
 * mismatch and zero flash on initial paint.
 */
export function ThemeToggle() {
  const toggleTheme = () => {
    const isDark = document.documentElement.classList.contains("dark");
    const next = isDark ? "light" : "dark";
    document.documentElement.classList.toggle("dark", next === "dark");
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Ignore storage restrictions
    }
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle color theme"
      title="Toggle light / dark mode"
      className="border-border bg-card text-foreground-muted hover:border-border-hover hover:bg-card-hover hover:text-foreground inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border transition-colors"
    >
      <Moon size={16} strokeWidth={1.8} className="dark:hidden" />
      <Sun size={16} strokeWidth={1.8} className="hidden dark:block" />
    </button>
  );
}
