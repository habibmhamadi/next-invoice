"use client";

import { X } from "lucide-react";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { useInvoiceStore } from "@/lib/store";

interface SettingsPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

const currencies = [
  { value: "USD", label: "$ USD - US Dollar" },
  { value: "EUR", label: "€ EUR - Euro" },
  { value: "GBP", label: "£ GBP - British Pound" },
  { value: "CAD", label: "$ CAD - Canadian Dollar" },
  { value: "AUD", label: "$ AUD - Australian Dollar" },
  { value: "JPY", label: "¥ JPY - Japanese Yen" },
  { value: "CNY", label: "¥ CNY - Chinese Yuan" },
  { value: "INR", label: "₹ INR - Indian Rupee" },
  { value: "BRL", label: "R$ BRL - Brazilian Real" },
  { value: "CHF", label: "CHF - Swiss Franc" },
];

const currencySymbols: Record<string, string> = {
  USD: "$",
  EUR: "€",
  GBP: "£",
  CAD: "$",
  AUD: "$",
  JPY: "¥",
  CNY: "¥",
  INR: "₹",
  BRL: "R$",
  CHF: "CHF",
};

const dateFormats = [
  { value: "MMM dd, yyyy", label: "Jan 01, 2025" },
  { value: "dd/MM/yyyy", label: "01/01/2025" },
  { value: "MM/dd/yyyy", label: "01/01/2025 (US)" },
  { value: "yyyy-MM-dd", label: "2025-01-01 (ISO)" },
  { value: "dd MMM yyyy", label: "01 Jan 2025" },
];

const numberFormats = [
  { value: "en-US", label: "1,234.56 (US)" },
  { value: "de-DE", label: "1.234,56 (EU)" },
  { value: "fr-FR", label: "1 234,56 (FR)" },
];

export function SettingsPanel({ isOpen, onClose }: SettingsPanelProps) {
  const { settings, updateSettings } = useInvoiceStore();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full max-h-[80vh] overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-gradient-to-r from-amber-50 to-orange-50">
          <h2 className="text-xl font-bold text-slate-800">Settings</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/50 rounded-lg transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5 text-slate-500" />
          </button>
        </div>

        <div className="p-6 space-y-5 overflow-y-auto max-h-[calc(80vh-80px)]">
          <Select
            label="Currency"
            options={currencies}
            value={settings.currency}
            onChange={(e) => {
              const currency = e.target.value;
              updateSettings({
                currency,
                currencySymbol: currencySymbols[currency] || currency,
              });
            }}
          />

          <Select
            label="Date Format"
            options={dateFormats}
            value={settings.dateFormat}
            onChange={(e) => updateSettings({ dateFormat: e.target.value })}
          />

          <Select
            label="Number Format"
            options={numberFormats}
            value={settings.numberFormat}
            onChange={(e) =>
              updateSettings({
                numberFormat: e.target.value as "en-US" | "de-DE" | "fr-FR",
              })
            }
          />

          <div className="border-t border-slate-200 pt-5">
            <h3 className="text-sm font-semibold text-slate-700 mb-4">Invoice Numbering</h3>
            <div className="grid grid-cols-2 gap-4">
              <Input
                label="Prefix"
                value={settings.invoicePrefix}
                onChange={(e) => updateSettings({ invoicePrefix: e.target.value })}
                placeholder="INV-"
              />
              <Input
                label="Next Number"
                type="number"
                min="1"
                value={settings.nextInvoiceNumber}
                onChange={(e) =>
                  updateSettings({
                    nextInvoiceNumber: Math.max(1, parseInt(e.target.value) || 1),
                  })
                }
              />
            </div>
          </div>

          <div className="border-t border-slate-200 pt-5">
            <Input
              label="Default Tax Rate (%)"
              type="number"
              min="0"
              max="100"
              step="0.1"
              value={settings.defaultTaxRate * 100}
              onChange={(e) =>
                updateSettings({
                  defaultTaxRate: Math.max(0, parseFloat(e.target.value) || 0) / 100,
                })
              }
            />
          </div>
        </div>
      </div>
    </div>
  );
}

