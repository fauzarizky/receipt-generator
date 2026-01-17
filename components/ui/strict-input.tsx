import * as React from "react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export interface StrictInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "onChange"> {
  /** Input mode: 'number' for price/quantity, 'tel' for phone numbers */
  mode?: "number" | "tel";
  /** Callback when value changes - always receives sanitized value */
  onChange?: (value: string) => void;
  /** Allow decimal values (only for number mode) */
  allowDecimal?: boolean;
}

/**
 * StrictInput Component
 *
 * A wrapper around ShadCN Input that enforces strict numeric/tel input validation.
 *
 * Features:
 * - Prevents non-numeric characters from being typed
 * - Sanitizes pasted content
 * - Supports decimal numbers (optional)
 * - Phone mode allows optional + prefix
 * - Looks identical to standard ShadCN Input
 */
export const StrictInput = React.forwardRef<HTMLInputElement, StrictInputProps>(({ className, mode = "number", onChange, allowDecimal = false, onKeyDown, onPaste, ...props }, ref) => {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    const key = e.key;
    const currentValue = (e.target as HTMLInputElement).value;

    // Allow control keys
    const controlKeys = ["Backspace", "Delete", "Tab", "Escape", "Enter", "ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"];
    if (controlKeys.includes(key)) {
      onKeyDown?.(e);
      return;
    }

    // Allow Ctrl/Cmd combinations (copy, paste, select all, etc.)
    if (e.ctrlKey || e.metaKey) {
      onKeyDown?.(e);
      return;
    }

    if (mode === "tel") {
      // Allow + only at the beginning
      if (key === "+" && currentValue.length === 0) {
        onKeyDown?.(e);
        return;
      }
      // Allow only numbers after that
      if (!/^\d$/.test(key)) {
        e.preventDefault();
        return;
      }
    } else if (mode === "number") {
      // Block e, E, -, + which are valid in HTML number inputs but we don't want
      if (["e", "E", "-", "+"].includes(key)) {
        e.preventDefault();
        return;
      }

      // Allow decimal point only once and only if allowDecimal is true
      if (key === "." || key === ",") {
        if (!allowDecimal || currentValue.includes(".")) {
          e.preventDefault();
          return;
        }
        onKeyDown?.(e);
        return;
      }

      // Allow only numbers
      if (!/^\d$/.test(key)) {
        e.preventDefault();
        return;
      }
    }

    onKeyDown?.(e);
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();

    const pastedText = e.clipboardData.getData("text");
    let sanitized = "";

    if (mode === "tel") {
      // Allow + only at start, then only digits
      const cleaned = pastedText.replace(/[^\d+]/g, "");
      if (cleaned.startsWith("+")) {
        sanitized = "+" + cleaned.slice(1).replace(/\+/g, "");
      } else {
        sanitized = cleaned.replace(/\+/g, "");
      }
    } else if (mode === "number") {
      // Remove everything except digits and decimal point
      let cleaned = pastedText.replace(/[^\d.]/g, "");

      if (allowDecimal) {
        // Keep only the first decimal point
        const parts = cleaned.split(".");
        sanitized = parts[0] + (parts.length > 1 ? "." + parts.slice(1).join("") : "");
      } else {
        // Remove all decimal points
        sanitized = cleaned.replace(/\./g, "");
      }
    }

    // Update the input value
    const input = e.target as HTMLInputElement;
    const start = input.selectionStart || 0;
    const end = input.selectionEnd || 0;
    const currentValue = input.value;
    const newValue = currentValue.slice(0, start) + sanitized + currentValue.slice(end);

    // Trigger onChange with sanitized value
    onChange?.(newValue);

    onPaste?.(e);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    onChange?.(value);
  };

  // Determine appropriate input attributes
  const inputType = mode === "tel" ? "tel" : "text";
  const inputMode = mode === "tel" ? "tel" : allowDecimal ? "decimal" : "numeric";

  return <Input ref={ref} type={inputType} inputMode={inputMode} className={cn(className)} onKeyDown={handleKeyDown} onPaste={handlePaste} onChange={handleChange} {...props} />;
});

StrictInput.displayName = "StrictInput";
