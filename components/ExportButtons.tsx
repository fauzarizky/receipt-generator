"use client";

import { Button } from "@/components/ui/button";
import { Icon } from "@iconify/react";
import { exportToPng } from "@/lib/export";
import { useInvoiceStore } from "@/store/invoice-store";
import { useState } from "react";
import { useTranslations } from "next-intl";
import { ShareActions } from "@/components/ShareActions";
import { PrintAction } from "@/components/PrintAction";

interface ExportButtonsProps {
  previewRef: React.RefObject<HTMLDivElement | null>; // For download (screen view)
  printRef: React.RefObject<HTMLDivElement | null>; // For print (print view)
}

export function ExportButtons({ previewRef, printRef }: ExportButtonsProps) {
  const { resetInvoice, invoiceNumber } = useInvoiceStore();
  const [isExporting, setIsExporting] = useState(false);
  const t = useTranslations("actions");

  const handleDownload = async () => {
    if (!previewRef.current) return;

    setIsExporting(true);
    try {
      await exportToPng(previewRef.current, `invoice-${invoiceNumber || "receipt"}.png`);
    } catch (error) {
      console.error("Failed to export:", error);
      alert("Failed to export image. Please try again.");
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="space-y-3">
      {/* Share via URL with warning alert */}
      <ShareActions />

      {/* Print, Download and Reset buttons */}
      <div className="flex gap-3">
        <Button variant="outline" onClick={resetInvoice} className="flex-1 h-12">
          {t("reset")}
        </Button>
        <PrintAction contentRef={printRef} />
        <Button onClick={handleDownload} disabled={isExporting} className="flex-1 h-12 bg-primary hover:bg-primary/90">
          <Icon icon="mdi:download" className="w-5 h-5 mr-2" />
          {isExporting ? t("exporting") : t("download")}
        </Button>
      </div>
    </div>
  );
}
