import { format, parseISO } from "date-fns";

export function formatCurrency(
  amount: number,
  currency: string = "USD",
  symbol: string = "$",
  locale: string = "en-US"
): string {
  const formatted = new Intl.NumberFormat(locale, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
  return `${symbol}${formatted}`;
}

export function formatDate(dateStr: string, dateFormat: string = "MMM dd, yyyy"): string {
  try {
    const date = parseISO(dateStr);
    return format(date, dateFormat);
  } catch {
    return dateStr;
  }
}

export function formatNumber(value: number, locale: string = "en-US"): string {
  return new Intl.NumberFormat(locale, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

export function formatPercentage(value: number): string {
  return `${(value * 100).toFixed(1)}%`;
}

export function sanitizeFilename(filename: string): string {
  return filename
    .replace(/[<>:"/\\|?*]/g, "_")
    .replace(/\s+/g, "_")
    .substring(0, 200);
}

export function generatePdfFilename(
  invoiceNumber: string,
  buyerName: string,
  issueDate: string
): string {
  const date = issueDate.split("T")[0];
  const sanitizedBuyer = sanitizeFilename(buyerName || "Customer");
  const sanitizedNumber = sanitizeFilename(invoiceNumber || "INV");
  return `Invoice_${sanitizedNumber}_${sanitizedBuyer}_${date}.pdf`;
}

