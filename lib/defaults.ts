import { v4 as uuidv4 } from "uuid";
import type { Invoice, Party, InvoiceItem } from "./types";

export function createDefaultParty(): Party {
  return {
    name: "",
    email: "",
    phone: "",
    addressLine1: "",
    addressLine2: "",
    city: "",
    state: "",
    postalCode: "",
    country: "",
    taxId: "",
  };
}

export function createDefaultItem(): InvoiceItem {
  return {
    id: uuidv4(),
    description: "",
    quantity: 1,
    unitPrice: 0,
    taxRate: 0,
    unit: "pcs",
  };
}

export function createDefaultInvoice(invoiceNumber: string = "INV-1001"): Invoice {
  const now = new Date().toISOString();
  const dueDate = new Date();
  dueDate.setDate(dueDate.getDate() + 30);

  return {
    id: uuidv4(),
    invoiceNumber,
    issueDate: now.split("T")[0],
    dueDate: dueDate.toISOString().split("T")[0],
    seller: createDefaultParty(),
    buyer: createDefaultParty(),
    items: [createDefaultItem()],
    discount: { type: "none" },
    shipping: 0,
    notes: "",
    terms: "Payment is due within 30 days of the invoice date.",
    templateId: "classic",
    createdAt: now,
    updatedAt: now,
  };
}

