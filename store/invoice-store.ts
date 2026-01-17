import { create } from "zustand";
import { persist } from "zustand/middleware";
import { InvoiceState, StoreInfo, InvoiceItem } from "@/types/invoice";
import { ThemeName, DEFAULT_THEME } from "@/config/themes";

const initialStoreInfo: StoreInfo = {
  storeName: "",
  storePhone: "",
  footerMessage: "",
};

export const useInvoiceStore = create<InvoiceState>()(
  persist(
    (set) => ({
      // State
      storeInfo: initialStoreInfo,
      customerName: "",
      invoiceNumber: "",
      date: new Date(),
      items: [],
      theme: DEFAULT_THEME,
      customThemeColor: null,

      // Actions
      setStoreInfo: (info: Partial<StoreInfo>) =>
        set((state) => ({
          storeInfo: { ...state.storeInfo, ...info },
        })),

      resetStoreInfo: () =>
        set({
          storeInfo: initialStoreInfo,
        }),

      setCustomerDetails: (name: string, number: string, date: Date) =>
        set({
          customerName: name,
          invoiceNumber: number,
          date,
        }),

      addItem: () =>
        set((state) => {
          // Generate unique ID using timestamp + counter
          const timestamp = Date.now();
          const existingCount = state.items.filter((item) => item.id.startsWith(`item-${timestamp}`)).length;

          return {
            items: [
              ...state.items,
              {
                id: `item-${timestamp}-${existingCount}`,
                name: "",
                qty: 1,
                price: 0,
              },
            ],
          };
        }),

      updateItem: (id: string, field: keyof InvoiceItem, value: string | number) =>
        set((state) => ({
          items: state.items.map((item) => (item.id === id ? { ...item, [field]: value } : item)),
        })),

      removeItem: (id: string) =>
        set((state) => ({
          items: state.items.filter((item) => item.id !== id),
        })),

      setInvoiceData: (data: { customerName: string; invoiceNumber: string; date: Date; items: InvoiceItem[] }) =>
        set({
          customerName: data.customerName,
          invoiceNumber: data.invoiceNumber,
          date: data.date,
          items: data.items,
        }),

      resetInvoice: () =>
        set({
          customerName: "",
          invoiceNumber: "",
          date: new Date(),
          items: [],
        }),

      setTheme: (theme: ThemeName) =>
        set({
          theme,
          customThemeColor: null, // Clear custom color when using predefined theme
        }),

      setCustomThemeColor: (colorHSL: string) =>
        set({
          theme: "custom" as ThemeName,
          customThemeColor: colorHSL,
        }),
    }),
    {
      name: "invoice-storage",
      partialize: (state) => ({
        storeInfo: state.storeInfo,
        theme: state.theme,
        customThemeColor: state.customThemeColor,
      }),
    }
  )
);
