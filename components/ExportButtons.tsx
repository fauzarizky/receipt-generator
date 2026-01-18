"use client";

import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Icon } from "@iconify/react";
import { exportToPng } from "@/lib/export";
import { useInvoiceStore } from "@/store/invoice-store";
import { useState } from "react";
import { useTranslations } from "next-intl";
import { PrintAction } from "@/components/PrintAction";
import { generateShareUrl } from "@/hooks/useUrlSync";
import { toast } from "sonner";

interface ExportButtonsProps {
  exportRef: React.RefObject<HTMLDivElement | null>; // For image export (800px fixed)
  printRef: React.RefObject<HTMLDivElement | null>; // For print (print view)
}

export function ExportButtons({ exportRef, printRef }: ExportButtonsProps) {
  const { resetInvoice, invoiceNumber } = useInvoiceStore();
  const [isExporting, setIsExporting] = useState(false);
  const t = useTranslations("actions");
  const tAlerts = useTranslations("alerts");

  const handleDownload = async () => {
    if (!exportRef.current) return;

    setIsExporting(true);
    try {
      await exportToPng(exportRef.current, `invoice-${invoiceNumber || "receipt"}.png`);
    } catch (error) {
      console.error("Failed to export:", error);
      alert("Failed to export image. Please try again.");
    } finally {
      setIsExporting(false);
    }
  };

  const handleCopyLink = async () => {
    try {
      const shareUrl = generateShareUrl();

      if (typeof window !== "undefined" && navigator.clipboard) {
        await navigator.clipboard.writeText(shareUrl);
        toast.success(t("copy_success") || "Link copied to clipboard!");
      } else {
        toast.error("Clipboard not available");
      }
    } catch (error) {
      console.error("Failed to copy link:", error);
      toast.error(t("copy_error") || "Failed to copy link");
    }
  };

  const items = useInvoiceStore((state) => state.items);
  const showWarning = items.length > 10;

  return (
    <div className="space-y-3">
      {/* Warning Alert for Long URLs */}
      {showWarning && (
        <Alert variant="destructive" className="border-yellow-500 text-yellow-600 bg-yellow-50 dark:bg-yellow-950/20">
          <Icon icon="lucide:alert-triangle" className="h-4 w-4 text-yellow-600" />
          <AlertTitle className="text-yellow-700 dark:text-yellow-500">{tAlerts("longUrlTitle")}</AlertTitle>
          <AlertDescription className="text-yellow-600 dark:text-yellow-400">{tAlerts("longUrlDescription")}</AlertDescription>
        </Alert>
      )}

      {/* 2x2 Grid Layout for Action Buttons - Centered & Constrained */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mx-auto max-w-2xl">
        {/* Download Image - Primary Action */}
        <Button onClick={handleDownload} disabled={isExporting} className="w-full h-12 bg-primary hover:bg-primary/90">
          <Icon icon="mdi:download" className="w-5 h-5 mr-2" />
          {isExporting ? t("exporting") : t("download")}
        </Button>

        {/* Print / PDF - Secondary Action */}
        <PrintAction contentRef={printRef} />

        {/* Reset - Destructive Action */}
        <Button variant="outline" onClick={resetInvoice} className="w-full h-12 text-destructive hover:text-destructive">
          <Icon icon="lucide:rotate-ccw" className="w-5 h-5 mr-2" />
          {t("reset")}
        </Button>

        {/* Copy Link - Secondary Action */}
        <Button onClick={handleCopyLink} variant="outline" className="w-full h-12">
          <Icon icon="lucide:link" className="w-5 h-5 mr-2" />
          {t("copyLink")}
        </Button>
      </div>
    </div>
  );
}
