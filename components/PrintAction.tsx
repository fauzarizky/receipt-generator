"use client";

import { useRef } from "react";
import { useReactToPrint } from "react-to-print";
import { Button } from "@/components/ui/button";
import { Icon } from "@iconify/react";
import { useTranslations } from "next-intl";

import { useInvoiceStore } from "@/store/invoice-store";

interface PrintActionProps {
  contentRef: React.RefObject<HTMLDivElement | null>;
}

export function PrintAction({ contentRef }: PrintActionProps) {
  const t = useTranslations("actions");
  const invoiceNumber = useInvoiceStore((state) => state.invoiceNumber);

  const handlePrint = useReactToPrint({
    contentRef,
    documentTitle: invoiceNumber || "Invoice",
    pageStyle: `
      @page {
        size: auto;
        margin: 20mm;
      }
      @media print {
        body {
          -webkit-print-color-adjust: exact;
          print-color-adjust: exact;
        }
        @page {
          margin: 0;
        }
      }
    `,
  });

  return (
    <Button
      variant="outline"
      onClick={() => {
        handlePrint();
      }}
      className="w-full h-12">
      <Icon icon="lucide:printer" className="w-5 h-5 mr-2" />
      {t("print")}
    </Button>
  );
}
