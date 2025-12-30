"use client";

import type { Invoice } from "@/lib/types";
import { calculateTotals } from "@/lib/calculations";
import { formatCurrency, formatDate } from "@/lib/formatters";

interface TemplateProps {
  invoice: Invoice;
  currencySymbol: string;
}

export function BoldTemplate({ invoice, currencySymbol }: TemplateProps) {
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
    <div className="bg-white text-slate-800 font-sans text-sm" style={{ fontFamily: "'Outfit', system-ui, sans-serif" }}>
      <div className="bg-gradient-to-r from-violet-600 to-purple-600 text-white p-8 -mx-8 -mt-8 mb-8 rounded-t-none">
        <div className="flex justify-between items-start">
          <div>
            {invoice.logo && (
              <img
                src={invoice.logo.value}
                alt="Logo"
                className="h-14 w-auto object-contain mb-4 brightness-0 invert"
              />
            )}
            <h1 className="text-4xl font-bold tracking-tight mb-1">INVOICE</h1>
            <p className="text-violet-200 text-lg">{invoice.invoiceNumber || "—"}</p>
          </div>
          <div className="text-right">
            <div className="bg-white/20 backdrop-blur rounded-lg px-4 py-3">
              <p className="text-violet-200 text-xs uppercase tracking-wider mb-1">Amount Due</p>
              <p className="text-2xl font-bold">{formatCurrency(totals.grandTotal, "USD", currencySymbol)}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-8 mb-10">
        <div>
          <p className="text-xs text-violet-600 uppercase tracking-wider font-bold mb-3">From</p>
          <p className="font-bold text-slate-800">{invoice.seller.name || "Your Business"}</p>
          {formatAddress(invoice.seller).map((line, i) => (
            <p key={i} className="text-slate-500">{line}</p>
          ))}
          {invoice.seller.email && <p className="text-slate-500 mt-1">{invoice.seller.email}</p>}
          {invoice.seller.phone && <p className="text-slate-500">{invoice.seller.phone}</p>}
          {invoice.seller.taxId && <p className="text-slate-500 text-xs mt-1">Tax ID: {invoice.seller.taxId}</p>}
        </div>
        <div>
          <p className="text-xs text-violet-600 uppercase tracking-wider font-bold mb-3">Bill To</p>
          <p className="font-bold text-slate-800">{invoice.buyer.name || "Client Name"}</p>
          {formatAddress(invoice.buyer).map((line, i) => (
            <p key={i} className="text-slate-500">{line}</p>
          ))}
          {invoice.buyer.email && <p className="text-slate-500 mt-1">{invoice.buyer.email}</p>}
          {invoice.buyer.phone && <p className="text-slate-500">{invoice.buyer.phone}</p>}
        </div>
        <div>
          <p className="text-xs text-violet-600 uppercase tracking-wider font-bold mb-3">Details</p>
          <div className="space-y-2">
            <p>
              <span className="text-slate-400">Issue Date:</span>
              <br />
              <span className="font-medium">{formatDate(invoice.issueDate)}</span>
            </p>
            {invoice.dueDate && (
              <p>
                <span className="text-slate-400">Due Date:</span>
                <br />
                <span className="font-medium">{formatDate(invoice.dueDate)}</span>
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="bg-slate-50 rounded-xl p-6 mb-8">
        <table className="w-full">
          <thead>
            <tr className="text-violet-600 text-xs uppercase tracking-wider">
              <th className="text-left pb-4 font-bold">Item Description</th>
              <th className="text-right pb-4 font-bold w-20">Qty</th>
              <th className="text-right pb-4 font-bold w-28">Rate</th>
              <th className="text-right pb-4 font-bold w-20">Tax</th>
              <th className="text-right pb-4 font-bold w-28">Amount</th>
            </tr>
          </thead>
          <tbody>
            {invoice.items.map((item, index) => {
              const lineTotal = totals.lineItems[index];
              return (
                <tr key={item.id} className="border-t border-slate-200">
                  <td className="py-4 font-medium">{item.description || "—"}</td>
                  <td className="text-right py-4 text-slate-600">{item.quantity}</td>
                  <td className="text-right py-4 text-slate-600">
                    {formatCurrency(item.unitPrice, "USD", currencySymbol)}
                  </td>
                  <td className="text-right py-4 text-slate-500">{((item.taxRate || 0) * 100).toFixed(0)}%</td>
                  <td className="text-right py-4 font-bold">
                    {formatCurrency(lineTotal.lineTotal + lineTotal.lineTax, "USD", currencySymbol)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="flex justify-end mb-8">
        <div className="w-80 bg-gradient-to-br from-violet-50 to-purple-50 rounded-xl p-6">
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-slate-500">Subtotal</span>
              <span className="font-medium">{formatCurrency(totals.subtotal, "USD", currencySymbol)}</span>
            </div>
            {totals.discountValue > 0 && (
              <div className="flex justify-between text-green-600">
                <span>Discount</span>
                <span>-{formatCurrency(totals.discountValue, "USD", currencySymbol)}</span>
              </div>
            )}
            {(invoice.shipping || 0) > 0 && (
              <div className="flex justify-between">
                <span className="text-slate-500">Shipping</span>
                <span className="font-medium">{formatCurrency(invoice.shipping || 0, "USD", currencySymbol)}</span>
              </div>
            )}
            {totals.taxTotal > 0 && (
              <div className="flex justify-between">
                <span className="text-slate-500">Tax</span>
                <span className="font-medium">{formatCurrency(totals.taxTotal, "USD", currencySymbol)}</span>
              </div>
            )}
            <div className="flex justify-between pt-4 border-t-2 border-violet-200">
              <span className="text-lg font-bold text-slate-800">Total</span>
              <span className="text-xl font-bold text-violet-600">
                {formatCurrency(totals.grandTotal, "USD", currencySymbol)}
              </span>
            </div>
          </div>
        </div>
      </div>

      {(invoice.notes || invoice.terms) && (
        <div className="grid grid-cols-2 gap-8 border-t border-slate-200 pt-8">
          {invoice.notes && (
            <div>
              <p className="text-xs text-violet-600 uppercase tracking-wider font-bold mb-2">Notes</p>
              <p className="text-slate-500 whitespace-pre-wrap text-sm">{invoice.notes}</p>
            </div>
          )}
          {invoice.terms && (
            <div>
              <p className="text-xs text-violet-600 uppercase tracking-wider font-bold mb-2">Terms & Conditions</p>
              <p className="text-slate-500 whitespace-pre-wrap text-sm">{invoice.terms}</p>
            </div>
          )}
        </div>
      )}

      <div className="mt-12 text-center">
        <div className="inline-block bg-gradient-to-r from-violet-600 to-purple-600 text-white px-6 py-2 rounded-full text-sm font-medium">
          Thank you for your business!
        </div>
      </div>
    </div>
  );
}

