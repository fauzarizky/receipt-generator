import { forwardRef } from "react";
import { useInvoiceStore } from "@/store/invoice-store";
import { Icon } from "@iconify/react";
import { format } from "date-fns";
import { formatCurrency, calculateItemTotal, calculateGrandTotal } from "@/lib/currency";

/**
 * ExportInvoice - Dedicated component for image export
 *
 * This component is hidden from the screen and optimized for 800px image generation.
 * It has NO responsive classes and uses fixed widths to ensure consistent output
 * regardless of viewport size.
 */
export const ExportInvoice = forwardRef<HTMLDivElement>((props, ref) => {
  const { storeInfo, customerName, invoiceNumber, date, items } = useInvoiceStore();

  const grandTotal = calculateGrandTotal(items);

  return (
    <div className="absolute -left-[9999px] top-0">
      {/* Fixed 800px container - No responsive classes */}
      <div
        ref={ref}
        className="bg-white"
        style={{
          width: "800px",
          padding: "40px",
          minHeight: "400px",
        }}>
        {/* Receipt Header - Desktop Layout (Fixed) */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "24px" }}>
          {/* Left Side - Store Info */}
          <div style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
            <div
              style={{
                width: "48px",
                height: "48px",
                backgroundColor: "rgba(59, 130, 246, 0.1)",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}>
              <Icon icon="mdi:receipt" className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h1 style={{ fontSize: "24px", fontWeight: "700", color: "#000", marginBottom: "4px" }}>{storeInfo.storeName || "Store Name"}</h1>
              <p style={{ fontSize: "14px", color: "#666" }}>{storeInfo.storePhone || "+1 555 0123"}</p>
            </div>
          </div>

          {/* Right Side - Invoice Number */}
          <div style={{ textAlign: "right" }}>
            <p style={{ fontSize: "12px", color: "#666", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "4px" }}>INVOICE</p>
            <p style={{ fontSize: "20px", fontWeight: "700", color: "#000" }}>{invoiceNumber || "INV-000"}</p>
            <p style={{ fontSize: "12px", color: "#666", marginTop: "4px" }}>{format(date, "MMM dd, yyyy")}</p>
          </div>
        </div>

        <hr style={{ border: "none", borderTop: "1px solid #e5e5e5", marginBottom: "16px" }} />

        {/* Customer Info */}
        <div style={{ marginBottom: "24px" }}>
          <p style={{ fontSize: "12px", color: "#666", marginBottom: "4px" }}>Customer</p>
          <p style={{ fontSize: "14px", fontWeight: "500", color: "#000" }}>{customerName || "Customer Name"}</p>
        </div>

        <hr style={{ border: "none", borderTop: "1px solid #e5e5e5", marginBottom: "16px" }} />

        {/* Items List */}
        <div style={{ marginBottom: "24px" }}>
          {items.length > 0 ? (
            items.map((item) => (
              <div
                key={item.id}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: "14px",
                  marginBottom: "12px",
                }}>
                <div style={{ flex: 1 }}>
                  <p style={{ fontWeight: "500", color: "#000", marginBottom: "2px" }}>{item.name || "Item"}</p>
                  <p style={{ fontSize: "12px", color: "#666" }}>
                    {item.qty}x × {formatCurrency(item.price)}
                  </p>
                </div>
                <div style={{ fontWeight: "500", color: "#000" }}>{formatCurrency(calculateItemTotal(item.qty, item.price))}</div>
              </div>
            ))
          ) : (
            <p style={{ fontSize: "14px", color: "#666", textAlign: "center", padding: "16px 0" }}>No items added</p>
          )}
        </div>

        <hr style={{ border: "none", borderTop: "1px solid #e5e5e5", marginBottom: "16px" }} />

        {/* Total */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "24px",
          }}>
          <p style={{ fontSize: "16px", fontWeight: "600", color: "#000" }}>Total Amount</p>
          <p style={{ fontSize: "24px", fontWeight: "700", color: "#3b82f6" }}>{formatCurrency(grandTotal)}</p>
        </div>

        {/* Footer Message */}
        {storeInfo.footerMessage && (
          <>
            <hr style={{ border: "none", borderTop: "1px solid #e5e5e5", marginBottom: "16px" }} />
            <p style={{ textAlign: "center", fontSize: "14px", fontStyle: "italic", color: "#666" }}>&quot;{storeInfo.footerMessage}&quot;</p>
          </>
        )}
      </div>
    </div>
  );
});

ExportInvoice.displayName = "ExportInvoice";
