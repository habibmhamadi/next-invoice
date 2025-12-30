export type Party = {
  name: string;
  email?: string;
  phone?: string;
  addressLine1?: string;
  addressLine2?: string;
  city?: string;
  state?: string;
  postalCode?: string;
  country?: string;
  taxId?: string;
};

export type InvoiceItem = {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  taxRate?: number;
  unit?: string;
};

export type Discount =
  | { type: "none" }
  | { type: "percent"; value: number }
  | { type: "fixed"; value: number };

export type TemplateId = "classic" | "minimal" | "bold";

export type Logo = {
  kind: "dataUrl" | "idb";
  value: string;
};

export type Invoice = {
  id: string;
  invoiceNumber: string;
  issueDate: string;
  dueDate?: string;
  seller: Party;
  buyer: Party;
  items: InvoiceItem[];
  discount: Discount;
  shipping?: number;
  notes?: string;
  terms?: string;
  templateId: TemplateId;
  logo?: Logo;
  createdAt: string;
  updatedAt: string;
};

export type SavedDraft = {
  id: string;
  title: string;
  invoice: Invoice;
  savedAt: string;
};

export type UserSettings = {
  currency: string;
  currencySymbol: string;
  dateFormat: string;
  numberFormat: "en-US" | "de-DE" | "fr-FR";
  defaultTaxRate: number;
  invoicePrefix: string;
  nextInvoiceNumber: number;
};

export type ComputedTotals = {
  lineItems: Array<{
    lineTotal: number;
    lineTax: number;
  }>;
  subtotal: number;
  taxTotal: number;
  discountValue: number;
  grandTotal: number;
};

