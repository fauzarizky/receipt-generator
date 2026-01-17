"use client";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useInvoiceStore } from "@/store/invoice-store";
import { Icon } from "@iconify/react";
import { format } from "date-fns";
import { useTranslations } from "next-intl";

export function InvoiceDetailsForm() {
  const { customerName, invoiceNumber, date, setCustomerDetails } = useInvoiceStore();
  const t = useTranslations("invoiceDetails");

  return (
    <Card className="border-border/50 shadow-sm">
      <CardHeader className="pb-3">
        <div className="flex items-center gap-2 text-primary">
          <Icon icon="mdi:clipboard-text" className="w-5 h-5" />
          <h2 className="font-semibold text-sm">{t("title")}</h2>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="customerName" className="text-xs text-muted-foreground uppercase">
            {t("customerName")}
          </Label>
          <Input id="customerName" value={customerName} onChange={(e) => setCustomerDetails(e.target.value, invoiceNumber, date)} placeholder={t("customerNamePlaceholder")} className="h-9" />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <Label htmlFor="invoiceNumber" className="text-xs text-muted-foreground uppercase">
              {t("invoice")}
            </Label>
            <Input id="invoiceNumber" value={invoiceNumber} onChange={(e) => setCustomerDetails(customerName, e.target.value, date)} placeholder={t("invoicePlaceholder")} className="h-9" />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="date" className="text-xs text-muted-foreground uppercase">
              {t("date")}
            </Label>
            <Input id="date" type="date" value={format(date, "yyyy-MM-dd")} onChange={(e) => setCustomerDetails(customerName, invoiceNumber, new Date(e.target.value))} className="h-9" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
