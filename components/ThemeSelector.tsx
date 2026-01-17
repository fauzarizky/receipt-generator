"use client";

import { useRef } from "react";
import { useInvoiceStore } from "@/store/invoice-store";
import { THEMES, getAllThemeNames } from "@/config/themes";
import { hexToHSL } from "@/lib/colors";
import { Button } from "@/components/ui/button";
import { Icon } from "@iconify/react";
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

export function ThemeSelector() {
  const theme = useInvoiceStore((state) => state.theme);
  const customThemeColor = useInvoiceStore((state) => state.customThemeColor);
  const setTheme = useInvoiceStore((state) => state.setTheme);
  const setCustomThemeColor = useInvoiceStore((state) => state.setCustomThemeColor);

  const colorInputRef = useRef<HTMLInputElement>(null);

  const handleColorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const hexColor = e.target.value;
    const hslColor = hexToHSL(hexColor);
    setCustomThemeColor(hslColor);
  };

  const handleCustomColorClick = () => {
    colorInputRef.current?.click();
  };

  const themeNames = getAllThemeNames();

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="icon" aria-label="Change theme">
          <Icon icon="mdi:palette" className="w-5 h-5" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-64" align="end">
        <div className="space-y-3">
          <div>
            <Label className="text-sm font-medium">Theme Color</Label>
            <p className="text-xs text-muted-foreground">Choose a color for your invoice</p>
          </div>

          {/* Predefined Theme Colors */}
          <div className="grid grid-cols-4 gap-2">
            {themeNames.map((themeName) => {
              const themeConfig = THEMES[themeName];
              const isActive = theme === themeName && !customThemeColor;

              return (
                <button
                  key={themeName}
                  onClick={() => setTheme(themeName)}
                  className={`
                    relative h-10 w-full rounded-md border-2 transition-all
                    hover:scale-105 hover:shadow-md
                    ${isActive ? "border-ring ring-2 ring-ring/20" : "border-border"}
                  `}
                  style={{
                    background: themeConfig.primary,
                  }}
                  aria-label={themeConfig.label}
                  title={themeConfig.label}>
                  {isActive && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Icon icon="mdi:check" className="w-5 h-5 text-white drop-shadow-md" />
                    </div>
                  )}
                </button>
              );
            })}

            {/* Custom Color Picker Button */}
            <button
              onClick={handleCustomColorClick}
              className={`
                relative h-10 w-full rounded-md border-2 transition-all
                hover:scale-105 hover:shadow-md
                ${theme === "custom" ? "border-ring ring-2 ring-ring/20" : "border-border"}
                bg-gradient-to-br from-red-500 via-yellow-500 via-green-500 via-blue-500 to-purple-500
              `}
              aria-label="Custom color"
              title="Custom color">
              {theme === "custom" && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <Icon icon="mdi:check" className="w-5 h-5 text-white drop-shadow-md" />
                </div>
              )}
              <div className="absolute inset-0 flex items-center justify-center">
                <Icon icon="mdi:palette" className="w-5 h-5 text-white drop-shadow-md" />
              </div>
            </button>

            {/* Hidden color input */}
            <input ref={colorInputRef} type="color" className="sr-only" onChange={handleColorChange} aria-label="Pick custom color" />
          </div>

          {/* Show current custom color if selected */}
          {theme === "custom" && customThemeColor && <div className="text-xs text-muted-foreground text-center">Custom color: HSL({customThemeColor})</div>}
        </div>
      </PopoverContent>
    </Popover>
  );
}
