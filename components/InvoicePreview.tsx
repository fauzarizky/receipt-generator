"use client";

import { forwardRef } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useInvoiceStore } from "@/store/invoice-store";
import { Icon } from "@iconify/react";
import { format } from "date-fns";
import { formatCurrency, calculateItemTotal, calculateGrandTotal } from "@/lib/currency";

export const InvoicePreview = forwardRef<HTMLDivElement>((props, ref) => {
  const { storeInfo, customerName, invoiceNumber, date, items } = useInvoiceStore();

  const grandTotal = calculateGrandTotal(items);

  return (
    <Card className="border-border/50 shadow-sm print:hidden">
      <CardHeader className="pb-3">
        <div className="flex items-center gap-2 text-muted-foreground">
          <Icon icon="mdi:eye" className="w-4 h-4" />
          <h2 className="font-semibold text-xs uppercase tracking-wide">Live Preview</h2>
        </div>
      </CardHeader>
      <CardContent>
        <div ref={ref} className="w-full bg-white p-8 rounded-lg min-h-[400px]">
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

          {/* Items List */}
          <div className="space-y-3 mb-6">
            {items.length > 0 ? (
              items.map((item) => (
                <div key={item.id} className="flex justify-between text-sm">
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
        </div>
      </CardContent>
    </Card>
  );
});

InvoicePreview.displayName = "InvoicePreview";
