"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import * as LZString from "lz-string";
import { useInvoiceStore } from "@/store/invoice-store";
import { toast } from "sonner";
import { useTranslations } from "next-intl";

/**
 * Shape of data that gets shared via URL
 */
interface ShareableInvoiceData {
  storeInfo: {
    storeName: string;
    storePhone: string;
    footerMessage: string;
  };
  customerName: string;
  invoiceNumber: string;
  date: string; // ISO string for serialization
  items: Array<{
    id: string;
    name: string;
    qty: number;
    price: number;
  }>;
}

/**
 * Generate a shareable URL with compressed invoice data
 * Points to the read-only /view route
 */
export function generateShareUrl(): string {
  // Only run on client side
  if (typeof window === "undefined") {
    return "";
  }

  const state = useInvoiceStore.getState();

  const shareableData: ShareableInvoiceData = {
    storeInfo: state.storeInfo,
    customerName: state.customerName,
    invoiceNumber: state.invoiceNumber,
    date: state.date.toISOString(),
    items: state.items,
  };

  try {
    const jsonString = JSON.stringify(shareableData);
    const compressed = LZString.compressToEncodedURIComponent(jsonString);

    // Create URL pointing to /view route
    const url = new URL(window.location.href);
    // Extract locale from current path
    const pathParts = url.pathname.split("/").filter(Boolean);
    const locale = pathParts[0] || "id"; // Default to 'id' if no locale found

    // Build view URL with locale
    url.pathname = `/${locale}/view`;
    url.searchParams.set("data", compressed);

    return url.toString();
  } catch (error) {
    console.error("Failed to generate share URL:", error);
    return window.location.href;
  }
}

/**
 * Custom hook to hydrate store from URL on mount
 */
export function useUrlSync() {
  const searchParams = useSearchParams();
  const t = useTranslations("toast");
  const setStoreInfo = useInvoiceStore((state) => state.setStoreInfo);
  const setCustomerDetails = useInvoiceStore((state) => state.setCustomerDetails);
  const updateItem = useInvoiceStore((state) => state.updateItem);
  const addItem = useInvoiceStore((state) => state.addItem);

  useEffect(() => {
    const compressed = searchParams.get("data");

    if (!compressed) {
      return; // No data in URL, skip
    }

    try {
      // Decompress
      const decompressed = LZString.decompressFromEncodedURIComponent(compressed);

      if (!decompressed) {
        throw new Error("Decompression failed");
      }

      // Parse JSON
      const data: ShareableInvoiceData = JSON.parse(decompressed);

      // Validate basic structure
      if (!data.storeInfo || !data.items) {
        throw new Error("Invalid data structure");
      }

      // Hydrate Zustand store
      setStoreInfo(data.storeInfo);
      setCustomerDetails(data.customerName || "", data.invoiceNumber || "", data.date ? new Date(data.date) : new Date());

      // Clear existing items and add shared items
      // First, get the current state
      const currentState = useInvoiceStore.getState();

      // Reset items by setting empty array
      useInvoiceStore.setState({ items: [] });

      // Add items from shared data
      if (data.items && data.items.length > 0) {
        useInvoiceStore.setState({ items: data.items });
      }

      // Show success toast
      toast.success(t("load_success") || "Invoice loaded from link!");

      // Optional: Clean URL after hydration
      if (typeof window !== "undefined") {
        const url = new URL(window.location.href);
        url.searchParams.delete("data");
        window.history.replaceState({}, "", url.toString());
      }
    } catch (error) {
      console.error("Failed to load invoice from URL:", error);
      toast.error(t("error_load") || "Failed to load invoice from link.");
    }
  }, [searchParams, setStoreInfo, setCustomerDetails, updateItem, addItem, t]);
}

/**
 * Get shareable data from current store state
 */
export function getShareableData(): ShareableInvoiceData {
  const state = useInvoiceStore.getState();

  return {
    storeInfo: state.storeInfo,
    customerName: state.customerName,
    invoiceNumber: state.invoiceNumber,
    date: state.date.toISOString(),
    items: state.items,
  };
}
