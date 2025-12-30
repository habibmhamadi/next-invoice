"use client";

import type { Invoice } from "@/lib/types";
import { calculateTotals } from "@/lib/calculations";
import { formatCurrency, formatDate } from "@/lib/formatters";

interface TemplateProps {
  invoice: Invoice;
  currencySymbol: string;
}

export function MinimalTemplate({ invoice, currencySymbol }: TemplateProps) {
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
    <div className="bg-white text-slate-700 font-sans text-sm" style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}>
      <div className="flex justify-between items-start mb-12">
        <div>
          {invoice.logo && (
            <img
              src={invoice.logo.value}
              alt="Logo"
              className="h-12 w-auto object-contain mb-6"
            />
          )}
          <h1 className="text-3xl font-light text-emerald-600 tracking-wide">Invoice</h1>
          <p className="text-slate-400 mt-1">{invoice.invoiceNumber || "—"}</p>
        </div>
        <div className="text-right text-slate-500">
          <p className="mb-1">
            <span className="text-slate-400">Issued:</span> {formatDate(invoice.issueDate)}
          </p>
          {invoice.dueDate && (
            <p>
              <span className="text-slate-400">Due:</span> {formatDate(invoice.dueDate)}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-12 mb-12">
        <div>
          <p className="text-xs text-emerald-600 uppercase tracking-widest mb-3 font-medium">From</p>
          <p className="font-semibold text-slate-800 mb-1">{invoice.seller.name || "Your Business"}</p>
          {formatAddress(invoice.seller).map((line, i) => (
            <p key={i} className="text-slate-500 text-sm">{line}</p>
          ))}
          {invoice.seller.email && <p className="text-slate-500 text-sm mt-2">{invoice.seller.email}</p>}
          {invoice.seller.phone && <p className="text-slate-500 text-sm">{invoice.seller.phone}</p>}
        </div>
        <div>
          <p className="text-xs text-emerald-600 uppercase tracking-widest mb-3 font-medium">To</p>
          <p className="font-semibold text-slate-800 mb-1">{invoice.buyer.name || "Client Name"}</p>
          {formatAddress(invoice.buyer).map((line, i) => (
            <p key={i} className="text-slate-500 text-sm">{line}</p>
          ))}
          {invoice.buyer.email && <p className="text-slate-500 text-sm mt-2">{invoice.buyer.email}</p>}
          {invoice.buyer.phone && <p className="text-slate-500 text-sm">{invoice.buyer.phone}</p>}
        </div>
      </div>

      <div className="mb-10">
        <div className="grid grid-cols-[1fr_60px_90px_50px_90px] gap-4 py-3 border-b border-slate-200 text-xs text-slate-400 uppercase tracking-wider">
          <div>Description</div>
          <div className="text-right">Qty</div>
          <div className="text-right">Price</div>
          <div className="text-right">Tax</div>
          <div className="text-right">Total</div>
        </div>
        {invoice.items.map((item, index) => {
          const lineTotal = totals.lineItems[index];
          return (
            <div
              key={item.id}
              className="grid grid-cols-[1fr_60px_90px_50px_90px] gap-4 py-4 border-b border-slate-100"
            >
              <div className="text-slate-800">{item.description || "—"}</div>
              <div className="text-right text-slate-600">{item.quantity}</div>
              <div className="text-right text-slate-600">
                {formatCurrency(item.unitPrice, "USD", currencySymbol)}
              </div>
              <div className="text-right text-slate-500">{((item.taxRate || 0) * 100).toFixed(0)}%</div>
              <div className="text-right font-medium text-slate-800">
                {formatCurrency(lineTotal.lineTotal + lineTotal.lineTax, "USD", currencySymbol)}
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex justify-end mb-10">
        <div className="w-64 space-y-2">
          <div className="flex justify-between text-slate-500">
            <span>Subtotal</span>
            <span>{formatCurrency(totals.subtotal, "USD", currencySymbol)}</span>
          </div>
          {totals.discountValue > 0 && (
            <div className="flex justify-between text-emerald-600">
              <span>Discount</span>
              <span>-{formatCurrency(totals.discountValue, "USD", currencySymbol)}</span>
            </div>
          )}
          {(invoice.shipping || 0) > 0 && (
            <div className="flex justify-between text-slate-500">
              <span>Shipping</span>
              <span>{formatCurrency(invoice.shipping || 0, "USD", currencySymbol)}</span>
            </div>
          )}
          {totals.taxTotal > 0 && (
            <div className="flex justify-between text-slate-500">
              <span>Tax</span>
              <span>{formatCurrency(totals.taxTotal, "USD", currencySymbol)}</span>
            </div>
          )}
          <div className="flex justify-between pt-4 border-t border-emerald-200">
            <span className="text-lg font-medium text-slate-800">Total</span>
            <span className="text-lg font-semibold text-emerald-600">
              {formatCurrency(totals.grandTotal, "USD", currencySymbol)}
            </span>
          </div>
        </div>
      </div>

      {(invoice.notes || invoice.terms) && (
        <div className="border-t border-slate-100 pt-8 space-y-6 text-sm">
          {invoice.notes && (
            <div>
              <p className="text-xs text-emerald-600 uppercase tracking-widest mb-2 font-medium">Notes</p>
              <p className="text-slate-500 whitespace-pre-wrap">{invoice.notes}</p>
            </div>
          )}
          {invoice.terms && (
            <div>
              <p className="text-xs text-emerald-600 uppercase tracking-widest mb-2 font-medium">Terms</p>
              <p className="text-slate-500 whitespace-pre-wrap">{invoice.terms}</p>
            </div>
          )}
        </div>
      )}

      <div className="mt-12 pt-6 border-t border-slate-100 text-center text-xs text-slate-400">
        Thank you for your business
      </div>
    </div>
  );
}

