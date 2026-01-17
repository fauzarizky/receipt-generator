"use client";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { StrictInput } from "@/components/ui/strict-input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useInvoiceStore } from "@/store/invoice-store";
import { Icon } from "@iconify/react";
import { useTranslations } from "next-intl";
import { toast } from "sonner";

export function StoreInfoForm() {
  const { storeInfo, setStoreInfo, resetStoreInfo } = useInvoiceStore();
  const t = useTranslations("storeInfo");
  const tActions = useTranslations("actions");

  const handleReset = () => {
    resetStoreInfo();
    toast.success(t("resetSuccess"));
  };

  return (
    <Card className="border-border/50 shadow-sm">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-primary">
            <Icon icon="mdi:store" className="w-5 h-5" />
            <h2 className="font-semibold text-sm">{t("title")}</h2>
          </div>
          <Button variant="outline" size="sm" onClick={handleReset} className="text-destructive border-destructive/20 hover:bg-destructive/10" title={t("resetTooltip")}>
            <Icon icon="lucide:trash-2" className="w-3.5 h-3.5 mr-2" />
            {tActions("reset")}
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="storeName" className="text-xs text-muted-foreground uppercase">
            {t("storeName")}
          </Label>
          <Input id="storeName" value={storeInfo.storeName} onChange={(e) => setStoreInfo({ storeName: e.target.value })} placeholder={t("storeNamePlaceholder")} className="h-9" />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="storePhone" className="text-xs text-muted-foreground uppercase">
            {t("whatsappNumber")}
          </Label>
          <StrictInput id="storePhone" mode="tel" value={storeInfo.storePhone} onChange={(value) => setStoreInfo({ storePhone: value })} placeholder={t("whatsappNumberPlaceholder")} className="h-9" />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="footerMessage" className="text-xs text-muted-foreground uppercase">
            {t("footerMessage")}
          </Label>
          <Input id="footerMessage" value={storeInfo.footerMessage} onChange={(e) => setStoreInfo({ footerMessage: e.target.value })} placeholder={t("footerMessagePlaceholder")} className="h-9" />
        </div>
      </CardContent>
    </Card>
  );
}
