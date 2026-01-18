# 🧾 KwitansiKu - Invoice Generator

A modern, client-side invoice generator built with Next.js 16, featuring real-time preview, multi-language support, and multiple export options. Generate professional invoices instantly without server dependencies.

![Next.js](https://img.shields.io/badge/Next.js-16.1.2-black?style=flat&logo=next.js)
![React](https://img.shields.io/badge/React-19.2.3-61DAFB?style=flat&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=flat&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.x-38B2AC?style=flat&logo=tailwind-css)
![License](https://img.shields.io/badge/license-MIT-green)

## ✨ Key Features

- **📱 Fully Responsive**: Mobile-first design that works seamlessly on all devices
- **🌍 Multi-language Support**: Indonesian (default) and English translations via next-intl
- **🎨 Customizable Themes**: 6 predefined color themes + custom color picker (OKLCH color space)
- **💾 Persistent State**: Auto-saves store information using Zustand with local storage
- **📤 Multiple Export Options**:
  - 📸 **High-Resolution Images** (800px fixed width)
  - 🖨️ **Print/PDF** (A4 paginated layout with headers on each page)
  - 🔗 **Shareable Links** (URL-based sharing with LZ-String compression)
- **⚡ Real-time Preview**: See invoice changes instantly as you type
- **🧮 Auto-calculation**: Automatic subtotals and grand total computation
- **🎯 Read-only View**: Dedicated `/view` route for invoice recipients
- **♿ Accessibility**: Built with Radix UI primitives for ARIA compliance

## 🛠️ Tech Stack

### Core Framework

- **Next.js 16.1.2** (App Router with React Server Components)
- **React 19.2.3** (Latest with forwardRef support)
- **TypeScript 5.x** (Fully typed codebase)

### Styling

- **Tailwind CSS 4.x** (Latest PostCSS-based architecture)
- **Shadcn/ui** (Radix UI + Tailwind component library)
- **CSS Variables** (Dynamic theming support)
- **OKLCH Color Space** (Perceptually uniform color themes)

### State Management

- **Zustand 5.x** (Lightweight global state with middleware)
- **Persist Middleware** (Auto-save to localStorage)

### Key Libraries

| Library                    | Purpose                             |
| -------------------------- | ----------------------------------- |
| `html-to-image`            | Canvas-based image export (PNG)     |
| `react-to-print`           | Print/PDF generation                |
| `next-intl`                | Internationalization (i18n)         |
| `lz-string`                | URL compression for shareable links |
| `date-fns`                 | Date formatting and manipulation    |
| `@iconify/react`           | Icon library (20k+ icons on-demand) |
| `sonner`                   | Toast notifications                 |
| `class-variance-authority` | Component variant styling           |
| `@vercel/analytics`        | Web analytics integration           |

## 🔄 Application Flow

```mermaid
graph TD
    A[User Input Forms] -->|Update| B[Zustand Store]
    B -->|Subscribe| C[Live Preview Component]
    C -->|Render| D[Responsive Invoice Display]

    B -->|Export Triggers| E{Export Type?}
    E -->|Image| F[ExportInvoice Component]
    E -->|Print| G[PrintableInvoice Component]
    E -->|Share| H[URL Generator]

    F -->|html-to-image| I[800px PNG Download]
    G -->|react-to-print| J[A4 PDF/Print]
    H -->|LZ-String| K[Compressed URL]

    K -->|Recipient Opens| L["View Route"]
    L -->|Decompress| M[Read-only Preview]
```

### Data Flow Details

1. **Input Stage**: User fills in store info, invoice details, and line items
2. **State Management**: Zustand store holds all data; `storeInfo` auto-persists to localStorage
3. **Live Preview**: Components subscribe to store updates and re-render in real-time
4. **Export Stage**:
   - **Image Export**: Hidden `ExportInvoice` component renders at fixed 800px width → captured via `html-to-image`
   - **Print Export**: Hidden `PrintableInvoice` component paginates items (15 per page) → printed via `react-to-print`
   - **URL Sharing**: Entire invoice state compressed with LZ-String → embedded in URL query param
5. **View Stage**: Recipient opens link → URL decompressed → read-only invoice displayed

## 🚀 Getting Started

### Prerequisites

- **Node.js**: 20.x or higher
- **Package Manager**: npm (lock file detected)

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/receipt-generator.git
cd receipt-generator

# Install dependencies
npm install

# Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

### Build for Production

```bash
# Create optimized production build
npm run build

# Start production server
npm start
```

## 📁 Project Structure

```
receipt-generator/
├── app/
│   ├── [locale]/              # Internationalized routes (id/en)
│   │   ├── page.tsx           # Main invoice editor
│   │   ├── layout.tsx         # Locale-specific layout
│   │   └── view/
│   │       └── page.tsx       # Read-only invoice view
│   ├── globals.css            # Global styles + CSS variables
│   └── layout.tsx             # Root layout
├── components/
│   ├── ui/                    # Shadcn/ui base components
│   ├── invoice/               # Invoice-specific components
│   │   └── PrintableInvoice.tsx
│   ├── ExportInvoice.tsx      # Dedicated 800px export component
│   ├── InvoicePreview.tsx     # Responsive live preview
│   ├── ExportButtons.tsx      # Export action handlers
│   ├── StoreInfoForm.tsx      # Store identity form
│   ├── InvoiceDetailsForm.tsx # Transaction details
│   └── ItemsTable.tsx         # Line items editor
├── store/
│   └── invoice-store.ts       # Zustand global state
├── lib/
│   ├── export.ts              # Image export utilities
│   ├── currency.ts            # IDR formatting + calculations
│   └── utils.ts               # Tailwind merge helpers
├── hooks/
│   └── useUrlSync.ts          # URL generation/compression
├── config/
│   └── themes.ts              # Color theme definitions
├── messages/
│   ├── en.json                # English translations
│   └── id.json                # Indonesian translations
├── i18n/
│   ├── routing.ts             # Locale routing config
│   └── request.ts             # Server-side i18n setup
└── types/
    └── invoice.ts             # TypeScript interfaces
```

### Key Directories

- **`app/[locale]/`**: Next.js App Router with internationalization. Routes are prefixed with locale (e.g., `/id`, `/en`)
- **`components/`**: React components split into UI primitives, forms, and display components
- **`store/`**: Zustand state management with persistence middleware
- **`lib/`**: Utility functions for exports, currency formatting, and calculations
- **`messages/`**: i18n translation files (JSON)
- **`config/`**: Application configuration (themes, constants)

## 🎨 Theme System

The app uses **OKLCH color space** for perceptually uniform colors:

- **Predefined Themes**: Teal (default), Blue, Violet, Orange, Rose, Emerald
- **Custom Color Picker**: Choose any color with HSL → OKLCH conversion
- **Dark Mode**: Automatic system preference detection

Themes persist in localStorage via Zustand.

## 🌐 Internationalization

Supports **Indonesian (id)** and **English (en)** with:

- Locale-prefixed URLs (`/id/`, `/en/`)
- Currency formatting (Indonesian Rupiah)
- Date formatting with `date-fns`
- Full UI translation coverage

## 📤 Export Architecture

### Image Export (800px PNG)

Uses a **Hidden Export Component** pattern:

- `ExportInvoice.tsx` renders at fixed 800px with inline styles
- Hidden off-screen (`absolute -left-[9999px]`)
- No responsive classes → consistent output on all devices
- Captured at 3x pixel ratio (2400px effective width) for crisp text

### Print Export (A4 PDF)

- `PrintableInvoice.tsx` paginates items (15 per page)
- Headers repeated on each page
- Grand total only on last page
- Print-media CSS queries for clean output

### URL Sharing

- Entire invoice state serialized to JSON
- Compressed with `lz-string` (EncodedURIComponent)
- Embedded in URL query parameter
- Decompressed on `/view` route

## 🔮 Future Enhancements

- [ ] **Multiple Currency Support**: Add USD, EUR, etc.
- [ ] **Email Integration**: Direct "Send Invoice" button
- [ ] **Template System**: Multiple invoice layouts
- [ ] **Logo Upload**: Add company logo to invoices
- [ ] **Tax Calculations**: VAT/GST support
- [ ] **Payment Status**: Mark invoices as paid/unpaid
- [ ] **Cloud Sync**: Optional account-based storage
- [ ] **QR Code**: Add payment QR codes
- [ ] **Batch Export**: Generate multiple invoices at once

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - The React Framework
- [Shadcn/ui](https://ui.shadcn.com/) - Beautiful component library
- [Radix UI](https://www.radix-ui.com/) - Accessible primitives
- [Zustand](https://github.com/pmndrs/zustand) - State management
- [Iconify](https://iconify.design/) - Icon framework

---

**Built with ❤️ using Next.js 16 and TypeScript**
