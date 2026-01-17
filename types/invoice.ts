import { ThemeName } from "@/config/themes";

export interface InvoiceItem {
  id: string;
  name: string;
  qty: number;
  price: number;
}

export interface StoreInfo {
  storeName: string;
  storePhone: string; // WhatsApp Number
  footerMessage: string; // Thank you message
}

export interface InvoiceState {
  // State
  storeInfo: StoreInfo;
  customerName: string;
  invoiceNumber: string;
  date: Date;
  items: InvoiceItem[];
  theme: ThemeName;
  customThemeColor: string | null;

  // Actions
  setStoreInfo: (info: Partial<StoreInfo>) => void;
  resetStoreInfo: () => void;
  setCustomerDetails: (name: string, number: string, date: Date) => void;
  addItem: () => void;
  updateItem: (id: string, field: keyof InvoiceItem, value: string | number) => void;
  removeItem: (id: string) => void;
  setInvoiceData: (data: { customerName: string; invoiceNumber: string; date: Date; items: InvoiceItem[] }) => void;
  resetInvoice: () => void;
  setTheme: (theme: ThemeName) => void;
  setCustomThemeColor: (colorHSL: string) => void;
}
