"use client";

import { Moon, Sun } from "lucide-react";

export default function ThemeToggle() {
  const toggle = () => {
    const root = document.documentElement;
    const next = root.classList.contains("dark") ? "light" : "dark";
    root.classList.remove("light", "dark");
    root.classList.add(next);
    root.style.colorScheme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* storage may be unavailable, but the theme still switches for this session */
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle theme"
      className="inline-flex h-9 w-9 items-center justify-center rounded-full transition-colors hover:bg-muted"
    >
      <Sun className="hidden h-[18px] w-[18px] [html.dark_&]:block" />
      <Moon className="hidden h-[18px] w-[18px] [html.light_&]:block" />
    </button>
  );
}
