import { toPng } from "html-to-image";

/**
 * Export a DOM element as PNG image
 */
export async function exportToPng(element: HTMLElement, fileName: string = "invoice.png"): Promise<void> {
  try {
    const dataUrl = await toPng(element, {
      quality: 1,
      pixelRatio: 2,
      backgroundColor: "#ffffff",
    });

    const link = document.createElement("a");
    link.download = fileName;
    link.href = dataUrl;
    link.click();
  } catch (error) {
    console.error("Error exporting image:", error);
    throw error;
  }
}

/**
 * Generate WhatsApp share link
 */
export function generateWhatsAppLink(phone: string, storeName: string, invoiceNumber: string, total: number): string {
  const message = `Halo! Berikut adalah invoice dari ${storeName}%0A%0ANo. Invoice: ${invoiceNumber}%0ATotal: Rp ${total.toLocaleString("id-ID")}%0A%0ATerima kasih!`;
  const cleanPhone = phone.replace(/[^0-9]/g, "");
  return `https://wa.me/${cleanPhone}?text=${message}`;
}
