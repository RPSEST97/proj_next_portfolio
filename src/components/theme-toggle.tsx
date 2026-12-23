"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { useLanguage } from "@/components/providers/language-provider";

export function ThemeToggle() {
  const { content } = useLanguage();
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = mounted && resolvedTheme === "dark";
  const currentLabel = isDark ? content.theme.dark : content.theme.light;
  const actionLabel = isDark
    ? content.theme.switchToLight
    : content.theme.switchToDark;

  return (
    <button
      type="button"
      className="border border-border px-3 py-1.5 font-mono text-xs uppercase tracking-[0.16em] text-foreground hover:border-accent-text hover:text-accent-text"
      aria-label={actionLabel}
      aria-pressed={isDark}
      onClick={() => setTheme(isDark ? "light" : "dark")}
    >
      {mounted ? currentLabel : content.theme.light}
    </button>
  );
}
