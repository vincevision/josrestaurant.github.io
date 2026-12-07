"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/theme-provider";

export function ThemeToggle({ className = "" }: { className?: string }) {
  const { toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle light and dark mode"
      title="Toggle light and dark mode"
      className={`theme-toggle inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-current/20 text-current transition-colors hover:bg-gold/15 hover:text-gold ${className}`}
    >
      <Sun size={18} className="theme-icon-sun" aria-hidden="true" />
      <Moon size={18} className="theme-icon-moon" aria-hidden="true" />
    </button>
  );
}
