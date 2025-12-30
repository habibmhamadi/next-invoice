import type { Invoice, ComputedTotals, InvoiceItem, Discount } from "./types";

export function calculateLineTotal(item: InvoiceItem): number {
  return item.quantity * item.unitPrice;
}

export function calculateLineTax(item: InvoiceItem): number {
  const lineTotal = calculateLineTotal(item);
  return lineTotal * (item.taxRate || 0);
}

export function calculateSubtotal(items: InvoiceItem[]): number {
  return items.reduce((sum, item) => sum + calculateLineTotal(item), 0);
}

export function calculateTaxTotal(items: InvoiceItem[]): number {
  return items.reduce((sum, item) => sum + calculateLineTax(item), 0);
}

export function calculateDiscountValue(subtotal: number, discount: Discount): number {
  if (discount.type === "none") return 0;
  if (discount.type === "percent") return subtotal * (discount.value / 100);
  return discount.value;
}

export function calculateTotals(invoice: Invoice): ComputedTotals {
  const lineItems = invoice.items.map((item) => ({
    lineTotal: calculateLineTotal(item),
    lineTax: calculateLineTax(item),
  }));

  const subtotal = calculateSubtotal(invoice.items);
  const taxTotal = calculateTaxTotal(invoice.items);
  const discountValue = calculateDiscountValue(subtotal, invoice.discount);
  const shipping = invoice.shipping || 0;
  const grandTotal = subtotal - discountValue + shipping + taxTotal;

  return {
    lineItems,
    subtotal,
    taxTotal,
    discountValue,
    grandTotal,
  };
}

