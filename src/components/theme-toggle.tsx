"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { useLanguage } from "@/components/providers/language-provider";

export function ThemeToggle({
  variant = "header",
}: {
  variant?: "header" | "footer";
}) {
  const { content } = useLanguage();
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = mounted && resolvedTheme === "dark";
  const label =
    variant === "footer"
      ? content.themeToggle
      : isDark
        ? content.themeDark
        : content.themeLight;

  return (
    <button
      type="button"
      className={
        variant === "header"
          ? "header-btn"
          : undefined
      }
      aria-label={isDark ? content.switchToLight : content.switchToDark}
      aria-pressed={isDark}
      onClick={() => setTheme(isDark ? "light" : "dark")}
    >
      {label}
    </button>
  );
}
