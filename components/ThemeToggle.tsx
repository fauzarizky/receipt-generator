"use client";

import { useRef } from "react";
import { useInvoiceStore } from "@/store/invoice-store";
import { THEMES, getAllThemeNames } from "@/config/themes";
import { hexToOKLCH } from "@/lib/colors";
import { Button } from "@/components/ui/button";
import { Icon } from "@iconify/react";
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

export function ThemeToggle() {
  const theme = useInvoiceStore((state) => state.theme);
  const customThemeColor = useInvoiceStore((state) => state.customThemeColor);
  const setTheme = useInvoiceStore((state) => state.setTheme);
  const setCustomThemeColor = useInvoiceStore((state) => state.setCustomThemeColor);

  const colorInputRef = useRef<HTMLInputElement>(null);

  const handleColorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const hexColor = e.target.value;
    const oklchColor = hexToOKLCH(hexColor);
    setCustomThemeColor(oklchColor);
  };

  const handleCustomColorClick = () => {
    colorInputRef.current?.click();
  };

  const themeNames = getAllThemeNames();

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="icon" className="h-10 w-10" aria-label="Change theme">
          <Icon icon="lucide:palette" className="h-5 w-5" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto" align="end">
        <div className="space-y-3">
          <Label className="text-sm font-medium">Theme Color</Label>

          {/* Color Grid */}
          <div className="grid grid-cols-5 gap-2">
            {/* Predefined Theme Colors */}
            {themeNames.map((themeName) => {
              const themeConfig = THEMES[themeName];
              const isActive = theme === themeName && !customThemeColor;

              return (
                <button
                  key={themeName}
                  onClick={() => setTheme(themeName)}
                  className={`
                    relative w-6 h-6 rounded-full border-2 transition-all
                    hover:scale-110 hover:ring-2 hover:ring-ring/30
                    ${isActive ? "border-foreground ring-2 ring-ring/30" : "border-border"}
                  `}
                  style={{
                    background: themeConfig.primary,
                  }}
                  aria-label={themeConfig.label}
                  title={themeConfig.label}>
                  {isActive && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Icon icon="lucide:check" className="w-3 h-3 text-white drop-shadow-md" />
                    </div>
                  )}
                </button>
              );
            })}

            {/* Custom Color Picker Button */}
            <button
              onClick={handleCustomColorClick}
              className={`
                relative w-6 h-6 rounded-full border-2 transition-all
                hover:scale-110 hover:ring-2 hover:ring-ring/30
                ${theme === "custom" ? "border-foreground ring-2 ring-ring/30" : "border-border"}
              `}
              style={{
                background: "conic-gradient(from 90deg, #ef4444, #f97316, #eab308, #22c55e, #3b82f6, #8b5cf6, #ef4444)",
              }}
              aria-label="Custom color"
              title="Custom color">
              {theme === "custom" && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <Icon icon="lucide:check" className="w-3 h-3 text-white drop-shadow-md" />
                </div>
              )}
              {theme !== "custom" && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <Icon icon="lucide:plus" className="w-3 h-3 text-white drop-shadow-md" />
                </div>
              )}
            </button>

            {/* Hidden color input */}
            <input ref={colorInputRef} type="color" className="sr-only" onChange={handleColorChange} aria-label="Pick custom color" />
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}
