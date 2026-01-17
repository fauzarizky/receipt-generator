"use client";

import { forwardRef } from "react";
import { Icon } from "@iconify/react";
import { format } from "date-fns";
import { Separator } from "@/components/ui/separator";
import { formatCurrency, calculateItemTotal, calculateGrandTotal } from "@/lib/currency";
import type { StoreInfo, InvoiceItem } from "@/types/invoice";

// Utility to chunk array into pages
const chunkArray = <T,>(array: T[], size: number): T[][] => {
  const chunks: T[][] = [];
  for (let i = 0; i < array.length; i += size) {
    chunks.push(array.slice(i, i + size));
  }
  return chunks;
};

interface PrintableInvoiceProps {
  storeInfo: StoreInfo;
  customerName: string;
  invoiceNumber: string;
  date: Date;
  items: InvoiceItem[];
}

export const PrintableInvoice = forwardRef<HTMLDivElement, PrintableInvoiceProps>(({ storeInfo, customerName, invoiceNumber, date, items }, ref) => {
  const ITEMS_PER_PAGE = 15;
  const itemChunks = items.length > 0 ? chunkArray(items, ITEMS_PER_PAGE) : [[]];
  const grandTotal = calculateGrandTotal(items);

  // Reusable Header Component for Each Page
  const InvoiceHeader = () => (
    <>
      {/* Receipt Header - Professional Layout */}
      <div className="flex justify-between items-start mb-6">
        {/* Left Side - Store Info */}
        <div className="flex items-start gap-3">
          <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
            <Icon icon="mdi:receipt" className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-foreground mb-1">{storeInfo.storeName || "Store Name"}</h1>
            <p className="text-sm text-muted-foreground">{storeInfo.storePhone || "+1 555 0123"}</p>
          </div>
        </div>

        {/* Right Side - Invoice Number */}
        <div className="text-right">
          <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Invoice</p>
          <p className="text-xl font-bold text-foreground">{invoiceNumber || "INV-000"}</p>
          <p className="text-xs text-muted-foreground mt-1">{format(date, "MMM dd, yyyy")}</p>
        </div>
      </div>

      <Separator className="mb-4" />

      {/* Customer Info */}
      <div className="flex justify-between text-sm mb-6">
        <div>
          <p className="text-muted-foreground text-xs mb-1">Customer</p>
          <p className="font-medium">{customerName || "Customer Name"}</p>
        </div>
      </div>

      <Separator className="mb-4" />
    </>
  );

  return (
    <div ref={ref} className="hidden print:block">
      {itemChunks.map((chunk, pageIndex) => (
        <div key={pageIndex} className="w-full h-screen bg-white p-8 break-after-page">
          {/* Header on Every Page */}
          <InvoiceHeader />

          {/* Items List for this page */}
          <div className="space-y-3 mb-6">
            {chunk.length > 0 ? (
              chunk.map((item) => (
                <div key={item.id} className="flex justify-between text-sm break-inside-avoid">
                  <div className="flex-1">
                    <p className="font-medium">{item.name || "Item"}</p>
                    <p className="text-xs text-muted-foreground">
                      {item.qty}x × {formatCurrency(item.price)}
                    </p>
                  </div>
                  <div className="font-medium">{formatCurrency(calculateItemTotal(item.qty, item.price))}</div>
                </div>
              ))
            ) : (
              <p className="text-sm text-muted-foreground text-center py-4">No items added</p>
            )}
          </div>

          {/* Grand Total - Only on Last Page */}
          {pageIndex === itemChunks.length - 1 && (
            <>
              <Separator className="mb-4" />

              {/* Total */}
              <div className="flex justify-between items-center mb-6">
                <p className="font-semibold">Total Amount</p>
                <p className="text-2xl font-bold text-primary">{formatCurrency(grandTotal)}</p>
              </div>

              {/* Footer Message */}
              {storeInfo.footerMessage && (
                <>
                  <Separator className="mb-4" />
                  <p className="text-center text-sm italic text-muted-foreground">&quot;{storeInfo.footerMessage}&quot;</p>
                </>
              )}
            </>
          )}
        </div>
      ))}
    </div>
  );
});

PrintableInvoice.displayName = "PrintableInvoice";
