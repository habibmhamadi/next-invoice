"use client";

import { Input } from "@/components/ui/Input";
import type { Invoice } from "@/lib/types";

interface InvoiceMetaEditorProps {
  invoice: Invoice;
  onChange: (updates: Partial<Invoice>) => void;
}

export function InvoiceMetaEditor({ invoice, onChange }: InvoiceMetaEditorProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <Input
        label="Invoice Number *"
        value={invoice.invoiceNumber}
        onChange={(e) => onChange({ invoiceNumber: e.target.value })}
        placeholder="INV-1001"
      />
      <Input
        label="Issue Date *"
        type="date"
        value={invoice.issueDate}
        onChange={(e) => onChange({ issueDate: e.target.value })}
      />
      <Input
        label="Due Date"
        type="date"
        value={invoice.dueDate || ""}
        onChange={(e) => onChange({ dueDate: e.target.value })}
        min={invoice.issueDate}
      />
    </div>
  );
}

