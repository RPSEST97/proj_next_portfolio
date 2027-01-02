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
      ? "Light / Dark"
      : isDark
        ? content.themeDark
        : content.themeLight;

  return (
    <button
      type="button"
      className={
        variant === "header"
          ? "rounded-full border border-current px-2.5 py-1 text-[0.72rem] tracking-[0.06em] sm:px-3 sm:tracking-[0.14em]"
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
