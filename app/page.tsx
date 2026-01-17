"use client";

import { useRef } from "react";
import { StoreInfoForm } from "@/components/StoreInfoForm";
import { InvoiceDetailsForm } from "@/components/InvoiceDetailsForm";
import { ItemsTable } from "@/components/ItemsTable";
import { InvoicePreview } from "@/components/InvoicePreview";
import { ExportButtons } from "@/components/ExportButtons";
import { Icon } from "@iconify/react";

export default function Home() {
  const previewRef = useRef<HTMLDivElement>(null);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/50 bg-card sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-lg font-semibold">KwitansiKu</h1>
          <button className="p-2 hover:bg-muted rounded-lg transition-colors">
            <Icon icon="mdi:cog" className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-2xl mx-auto px-4 py-6 space-y-4 pb-24">
        <StoreInfoForm />
        <InvoiceDetailsForm />
        <ItemsTable />
        <InvoicePreview ref={previewRef} />
      </main>

      {/* Bottom Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border/50 p-4">
        <div className="max-w-2xl mx-auto">
          <ExportButtons previewRef={previewRef} />
        </div>
      </div>
    </div>
  );
}
