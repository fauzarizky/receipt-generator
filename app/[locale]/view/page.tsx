"use client";

import { useEffect, useRef } from "react";
import { useSearchParams } from "next/navigation";
import * as LZString from "lz-string";
import { useInvoiceStore } from "@/store/invoice-store";
import { InvoicePreview } from "@/components/InvoicePreview";
import { PrintableInvoice } from "@/components/invoice/PrintableInvoice";
import { PrintAction } from "@/components/PrintAction";
import { Button } from "@/components/ui/button";
import { Icon } from "@iconify/react";
import { Link } from "@/i18n/routing";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import { exportToPng } from "@/lib/export";
import { useState } from "react";

interface ShareableInvoiceData {
  storeInfo: {
    storeName: string;
    storePhone: string;
    footerMessage: string;
  };
  customerName: string;
  invoiceNumber: string;
  date: string;
  items: Array<{
    id: string;
    name: string;
    qty: number;
    price: number;
  }>;
}

export default function ViewPage() {
  const searchParams = useSearchParams();
  const previewRef = useRef<HTMLDivElement>(null); // For download
  const printRef = useRef<HTMLDivElement>(null); // For print
  const t = useTranslations("actions");
  const tView = useTranslations("view");
  const tToast = useTranslations("toast");
  const [isExporting, setIsExporting] = useState(false);

  const setStoreInfo = useInvoiceStore((state) => state.setStoreInfo);
  const setInvoiceData = useInvoiceStore((state) => state.setInvoiceData);
  const resetInvoice = useInvoiceStore((state) => state.resetInvoice);
  const invoiceNumber = useInvoiceStore((state) => state.invoiceNumber);

  // Get store data for PrintableInvoice
  const storeInfo = useInvoiceStore((state) => state.storeInfo);
  const customerName = useInvoiceStore((state) => state.customerName);
  const date = useInvoiceStore((state) => state.date);
  const items = useInvoiceStore((state) => state.items);

  // Hydrate from URL on mount
  useEffect(() => {
    const compressed = searchParams.get("data");

    if (!compressed) {
      toast.error(tToast("error_load") || "No invoice data found in URL");
      return;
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
      setInvoiceData({
        customerName: data.customerName || "",
        invoiceNumber: data.invoiceNumber || "",
        date: data.date ? new Date(data.date) : new Date(),
        items: data.items || [],
      });

      // Success - no toast needed for read-only view
    } catch (error) {
      console.error("Failed to load invoice from URL:", error);
      toast.error(tToast("error_load") || "Failed to load invoice from link.");
    }

    // Cleanup on unmount - CRITICAL for state hygiene
    return () => {
      resetInvoice();
    };
  }, [searchParams, setStoreInfo, setInvoiceData, resetInvoice, tToast]);

  const handleDownload = async () => {
    if (!previewRef.current) return;

    setIsExporting(true);
    try {
      await exportToPng(previewRef.current, `invoice-${invoiceNumber || "receipt"}.png`);
      toast.success(t("download_success") || "Invoice downloaded!");
    } catch (error) {
      console.error("Failed to export:", error);
      toast.error(t("download_error") || "Failed to download image");
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/50 bg-card sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4 py-4">
          <div className="text-center">
            <h1 className="text-lg font-semibold">{tView("title")}</h1>
            <p className="text-xs text-muted-foreground">{tView("subtitle")}</p>
          </div>
        </div>
      </header>

      {/* Main Content - Invoice Preview Only */}
      <main className="max-w-2xl mx-auto px-4 py-6 space-y-4 pb-24">
        {/* Screen View & Download */}
        <InvoicePreview ref={previewRef} />

        {/* Print Only (hidden on screen) */}
        <PrintableInvoice ref={printRef} storeInfo={storeInfo} customerName={customerName} invoiceNumber={invoiceNumber} date={date} items={items} />
      </main>

      {/* Bottom Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border/50 p-4">
        <div className="max-w-2xl mx-auto space-y-3">
          {/* Print and Download Buttons */}
          <div className="grid grid-cols-2 gap-3">
            <PrintAction contentRef={printRef} />
            <Button onClick={handleDownload} disabled={isExporting} className="h-12 bg-primary hover:bg-primary/90">
              <Icon icon="mdi:download" className="w-5 h-5 mr-2" />
              {isExporting ? t("exporting") : t("download")}
            </Button>
          </div>

          {/* Create Your Own CTA */}
          <Link href="/" className="block">
            <Button variant="outline" className="w-full h-12">
              <Icon icon="mdi:plus-circle" className="w-5 h-5 mr-2" />
              {tView("createYourOwn")}
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
