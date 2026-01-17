"use client";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { StrictInput } from "@/components/ui/strict-input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useInvoiceStore } from "@/store/invoice-store";
import { Icon } from "@iconify/react";
import { formatCurrency } from "@/lib/currency";
import { useTranslations } from "next-intl";

export function ItemsTable() {
  const { items, addItem, updateItem, removeItem } = useInvoiceStore();
  const t = useTranslations("items");

  return (
    <Card className="border-border/50 shadow-sm">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-primary">
            <Icon icon="mdi:cart" className="w-5 h-5" />
            <h2 className="font-semibold text-sm">{t("title")}</h2>
          </div>
          <div className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full font-medium">{t("itemsCount", { count: items.length })}</div>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {/* Column Headers */}
        {items.length > 0 && (
          <div className="flex items-center gap-2 px-1">
            <Label className="text-xs text-muted-foreground uppercase flex-1">{t("label_name")}</Label>
            <Label className="text-xs text-muted-foreground uppercase w-16 text-center">{t("label_qty")}</Label>
            <Label className="text-xs text-muted-foreground uppercase w-24 text-center">{t("label_price")}</Label>
            {/* Spacer for delete button alignment */}
            <div className="w-9" />
          </div>
        )}

        {/* Items List */}
        {items.map((item) => (
          <div key={item.id} className="flex items-center gap-2 group">
            <Input value={item.name} onChange={(e) => updateItem(item.id, "name", e.target.value)} placeholder={t("itemName")} className="h-9 flex-1" />
            <StrictInput mode="number" value={item.qty?.toString() || ""} onChange={(value) => updateItem(item.id, "qty", parseInt(value) || 0)} placeholder={t("quantity")} className="h-9 w-16 text-center" />
            <StrictInput mode="number" allowDecimal value={item.price?.toString() || ""} onChange={(value) => updateItem(item.id, "price", parseFloat(value) || 0)} placeholder={t("price")} className="h-9 w-24" />
            <Button variant="ghost" size="icon" onClick={() => removeItem(item.id)} className="h-9 w-9 text-destructive opacity-0 group-hover:opacity-100 transition-opacity" aria-label={t("delete")}>
              <Icon icon="mdi:delete" className="w-4 h-4" />
            </Button>
          </div>
        ))}

        <Button onClick={addItem} variant="ghost" className="w-full h-9 text-primary hover:text-primary hover:bg-primary/5">
          <Icon icon="mdi:plus" className="w-4 h-4 mr-1" />
          {t("addItem")}
        </Button>
      </CardContent>
    </Card>
  );
}
