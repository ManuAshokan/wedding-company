"use client";

import { useCallback, useEffect, useRef } from "react";

import { Moon, Sun } from "@/components/ui/icons";

const STORAGE_KEY = "vesper-theme";
type Theme = "dawn" | "dusk";

export function ThemeToggle() {
  const timeout = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeout.current) window.clearTimeout(timeout.current);
    };
  }, []);

  const toggle = useCallback(() => {
    const root = document.documentElement;
    const next: Theme = root.dataset.theme === "dusk" ? "dawn" : "dusk";

    root.classList.add("theme-anim");
    root.dataset.theme = next;

    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Storage can be unavailable in private modes; the theme still applies.
    }

    if (timeout.current) window.clearTimeout(timeout.current);
    timeout.current = window.setTimeout(() => {
      root.classList.remove("theme-anim");
    }, 520);
  }, []);

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle between dawn and dusk appearance"
      title="Toggle between dawn and dusk appearance"
      className="group relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink transition-colors hover:border-clay hover:text-clay"
    >
      <Sun className="theme-icon theme-icon-sun absolute" />
      <Moon className="theme-icon theme-icon-moon absolute" />
    </button>
  );
}
