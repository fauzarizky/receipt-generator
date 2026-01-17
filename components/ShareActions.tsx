"use client";

import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Icon } from "@iconify/react";
import { useInvoiceStore } from "@/store/invoice-store";
import { generateShareUrl } from "@/hooks/useUrlSync";
import { toast } from "sonner";
import { useTranslations } from "next-intl";

export function ShareActions() {
  const items = useInvoiceStore((state) => state.items);
  const t = useTranslations("actions");
  const tAlerts = useTranslations("alerts");

  const showWarning = items.length > 10;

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

      {/* Copy Link Button */}
      <Button onClick={handleCopyLink} variant="outline" className="w-full h-12">
        <Icon icon="lucide:link" className="w-5 h-5 mr-2" />
        {t("copyLink")}
      </Button>
    </div>
  );
}
