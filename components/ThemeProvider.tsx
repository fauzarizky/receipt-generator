"use client";

import { useEffect } from "react";
import { useInvoiceStore } from "@/store/invoice-store";
import { THEMES } from "@/config/themes";

/**
 * ThemeProvider applies the selected theme to CSS variables
 * Works with both predefined themes and custom colors
 */
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const theme = useInvoiceStore((state) => state.theme);
  const customThemeColor = useInvoiceStore((state) => state.customThemeColor);

  useEffect(() => {
    const root = document.documentElement;

    if (theme === "custom" && customThemeColor) {
      // Apply custom color
      root.style.setProperty("--primary", customThemeColor);
      root.style.setProperty("--ring", customThemeColor);
    } else if (theme && theme !== "custom") {
      // Apply predefined theme (type guard ensures theme is a valid THEMES key)
      const themeConfig = THEMES[theme];
      root.style.setProperty("--primary", themeConfig.primary);
      root.style.setProperty("--ring", themeConfig.ring);
    }
  }, [theme, customThemeColor]);

  return <>{children}</>;
}
