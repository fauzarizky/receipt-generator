"use client";

import { useRef, useEffect } from "react";
import { StoreInfoForm } from "@/components/StoreInfoForm";
import { InvoiceDetailsForm } from "@/components/InvoiceDetailsForm";
import { ItemsTable } from "@/components/ItemsTable";
import { InvoicePreview } from "@/components/InvoicePreview";
import { PrintableInvoice } from "@/components/invoice/PrintableInvoice";
import { ExportButtons } from "@/components/ExportButtons";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useTranslations } from "next-intl";
import { useInvoiceStore } from "@/store/invoice-store";

export default function Home() {
  const previewRef = useRef<HTMLDivElement>(null); // For download (screen view)
  const printRef = useRef<HTMLDivElement>(null); // For print (print layout)
  const t = useTranslations("app");
  const resetInvoice = useInvoiceStore((state) => state.resetInvoice);

  // Get store data for PrintableInvoice
  const storeInfo = useInvoiceStore((state) => state.storeInfo);
  const customerName = useInvoiceStore((state) => state.customerName);
  const invoiceNumber = useInvoiceStore((state) => state.invoiceNumber);
  const date = useInvoiceStore((state) => state.date);
  const items = useInvoiceStore((state) => state.items);

  // Safety Reset: Ensure clean state on mount
  // This clears any stale invoice data from /view navigation
  // but preserves storeInfo (which is persisted in localStorage)
  useEffect(() => {
    resetInvoice();
  }, []); // Run once on mount

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/50 bg-card sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-lg font-semibold">{t("title")}</h1>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <LanguageSwitcher />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-2xl mx-auto px-4 py-6 space-y-4 pb-24">
        <StoreInfoForm />
        <InvoiceDetailsForm />
        <ItemsTable />

        {/* Screen View & Download */}
        <InvoicePreview ref={previewRef} />

        {/* Print Only (hidden on screen) */}
        <PrintableInvoice ref={printRef} storeInfo={storeInfo} customerName={customerName} invoiceNumber={invoiceNumber} date={date} items={items} />
      </main>

      {/* Bottom Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border/50 p-4">
        <div className="max-w-2xl mx-auto">
          <ExportButtons previewRef={previewRef} printRef={printRef} />
        </div>
      </div>
    </div>
  );
}
