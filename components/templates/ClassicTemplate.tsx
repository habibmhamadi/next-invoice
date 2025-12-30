"use client";

import type { Invoice } from "@/lib/types";
import { calculateTotals } from "@/lib/calculations";
import { formatCurrency, formatDate } from "@/lib/formatters";

interface TemplateProps {
  invoice: Invoice;
  currencySymbol: string;
}

export function ClassicTemplate({ invoice, currencySymbol }: TemplateProps) {
  const totals = calculateTotals(invoice);

  const formatAddress = (party: Invoice["seller"]) => {
    const parts = [
      party.addressLine1,
      party.addressLine2,
      [party.city, party.state, party.postalCode].filter(Boolean).join(", "),
      party.country,
    ].filter(Boolean);
    return parts;
  };

  return (
    <div className="bg-white text-slate-800 font-serif text-sm" style={{ fontFamily: "'Crimson Pro', Georgia, serif" }}>
      <div className="border-b-4 border-slate-800 pb-6 mb-6">
        <div className="flex justify-between items-start">
          <div>
            {invoice.logo && (
              <img
                src={invoice.logo.value}
                alt="Logo"
                className="h-16 w-auto object-contain mb-4"
              />
            )}
            <h2 className="text-xl font-bold text-slate-800">{invoice.seller.name || "Your Business"}</h2>
            {formatAddress(invoice.seller).map((line, i) => (
              <p key={i} className="text-slate-600">{line}</p>
            ))}
            {invoice.seller.email && <p className="text-slate-600">{invoice.seller.email}</p>}
            {invoice.seller.phone && <p className="text-slate-600">{invoice.seller.phone}</p>}
            {invoice.seller.taxId && <p className="text-slate-600">Tax ID: {invoice.seller.taxId}</p>}
          </div>
          <div className="text-right">
            <h1 className="text-4xl font-bold text-slate-800 tracking-tight mb-4">INVOICE</h1>
            <div className="space-y-1">
              <p><span className="font-semibold">Invoice #:</span> {invoice.invoiceNumber || "—"}</p>
              <p><span className="font-semibold">Date:</span> {formatDate(invoice.issueDate)}</p>
              {invoice.dueDate && (
                <p><span className="font-semibold">Due:</span> {formatDate(invoice.dueDate)}</p>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="mb-8">
        <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Bill To</h3>
        <div className="bg-slate-50 p-4 rounded border border-slate-200">
          <p className="font-bold text-slate-800">{invoice.buyer.name || "Client Name"}</p>
          {formatAddress(invoice.buyer).map((line, i) => (
            <p key={i} className="text-slate-600">{line}</p>
          ))}
          {invoice.buyer.email && <p className="text-slate-600">{invoice.buyer.email}</p>}
          {invoice.buyer.phone && <p className="text-slate-600">{invoice.buyer.phone}</p>}
          {invoice.buyer.taxId && <p className="text-slate-600">Tax ID: {invoice.buyer.taxId}</p>}
        </div>
      </div>

      <table className="w-full mb-8">
        <thead>
          <tr className="border-b-2 border-slate-800">
            <th className="text-left py-3 font-bold">Description</th>
            <th className="text-right py-3 font-bold w-20">Qty</th>
            <th className="text-right py-3 font-bold w-28">Unit Price</th>
            <th className="text-right py-3 font-bold w-20">Tax</th>
            <th className="text-right py-3 font-bold w-28">Amount</th>
          </tr>
        </thead>
        <tbody>
          {invoice.items.map((item, index) => {
            const lineTotal = totals.lineItems[index];
            return (
              <tr key={item.id} className="border-b border-slate-200">
                <td className="py-3">{item.description || "—"}</td>
                <td className="text-right py-3">{item.quantity}</td>
                <td className="text-right py-3">{formatCurrency(item.unitPrice, "USD", currencySymbol)}</td>
                <td className="text-right py-3">{((item.taxRate || 0) * 100).toFixed(0)}%</td>
                <td className="text-right py-3 font-medium">
                  {formatCurrency(lineTotal.lineTotal + lineTotal.lineTax, "USD", currencySymbol)}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <div className="flex justify-end mb-8">
        <div className="w-72">
          <div className="flex justify-between py-2 border-b border-slate-200">
            <span className="text-slate-600">Subtotal</span>
            <span className="font-medium">{formatCurrency(totals.subtotal, "USD", currencySymbol)}</span>
          </div>
          {totals.discountValue > 0 && (
            <div className="flex justify-between py-2 border-b border-slate-200 text-green-600">
              <span>Discount</span>
              <span>-{formatCurrency(totals.discountValue, "USD", currencySymbol)}</span>
            </div>
          )}
          {(invoice.shipping || 0) > 0 && (
            <div className="flex justify-between py-2 border-b border-slate-200">
              <span className="text-slate-600">Shipping</span>
              <span className="font-medium">{formatCurrency(invoice.shipping || 0, "USD", currencySymbol)}</span>
            </div>
          )}
          {totals.taxTotal > 0 && (
            <div className="flex justify-between py-2 border-b border-slate-200">
              <span className="text-slate-600">Tax</span>
              <span className="font-medium">{formatCurrency(totals.taxTotal, "USD", currencySymbol)}</span>
            </div>
          )}
          <div className="flex justify-between py-3 text-lg border-t-2 border-slate-800">
            <span className="font-bold">Total Due</span>
            <span className="font-bold">{formatCurrency(totals.grandTotal, "USD", currencySymbol)}</span>
          </div>
        </div>
      </div>

      {(invoice.notes || invoice.terms) && (
        <div className="border-t border-slate-200 pt-6 space-y-4 text-sm">
          {invoice.notes && (
            <div>
              <h4 className="font-bold text-slate-800 mb-1">Notes</h4>
              <p className="text-slate-600 whitespace-pre-wrap">{invoice.notes}</p>
            </div>
          )}
          {invoice.terms && (
            <div>
              <h4 className="font-bold text-slate-800 mb-1">Terms & Conditions</h4>
              <p className="text-slate-600 whitespace-pre-wrap">{invoice.terms}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

