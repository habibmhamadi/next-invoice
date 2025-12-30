"use client";

import { Plus, Trash2, Copy, GripVertical, ChevronUp, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import type { InvoiceItem } from "@/lib/types";
import { formatCurrency } from "@/lib/formatters";
import { calculateLineTotal, calculateLineTax } from "@/lib/calculations";

interface LineItemsEditorProps {
  items: InvoiceItem[];
  currencySymbol: string;
  onAdd: () => void;
  onUpdate: (id: string, updates: Partial<InvoiceItem>) => void;
  onRemove: (id: string) => void;
  onDuplicate: (id: string) => void;
  onMove: (fromIndex: number, toIndex: number) => void;
}

export function LineItemsEditor({
  items,
  currencySymbol,
  onAdd,
  onUpdate,
  onRemove,
  onDuplicate,
  onMove,
}: LineItemsEditorProps) {
  return (
    <div className="space-y-4">
      <div className="hidden md:grid grid-cols-[auto_1fr_80px_100px_80px_100px_auto] gap-2 px-2 text-xs font-medium text-slate-500 uppercase tracking-wide">
        <div className="w-8"></div>
        <div>Description</div>
        <div>Qty</div>
        <div>Unit Price</div>
        <div>Tax %</div>
        <div className="text-right">Total</div>
        <div className="w-24"></div>
      </div>

      <div className="space-y-3">
        {items.map((item, index) => (
          <LineItemRow
            key={item.id}
            item={item}
            index={index}
            totalItems={items.length}
            currencySymbol={currencySymbol}
            onUpdate={(updates) => onUpdate(item.id, updates)}
            onRemove={() => onRemove(item.id)}
            onDuplicate={() => onDuplicate(item.id)}
            onMoveUp={() => onMove(index, index - 1)}
            onMoveDown={() => onMove(index, index + 1)}
          />
        ))}
      </div>

      <Button variant="secondary" size="sm" onClick={onAdd} className="mt-4">
        <Plus className="w-4 h-4" />
        Add Item
      </Button>
    </div>
  );
}

interface LineItemRowProps {
  item: InvoiceItem;
  index: number;
  totalItems: number;
  currencySymbol: string;
  onUpdate: (updates: Partial<InvoiceItem>) => void;
  onRemove: () => void;
  onDuplicate: () => void;
  onMoveUp: () => void;
  onMoveDown: () => void;
}

function LineItemRow({
  item,
  index,
  totalItems,
  currencySymbol,
  onUpdate,
  onRemove,
  onDuplicate,
  onMoveUp,
  onMoveDown,
}: LineItemRowProps) {
  const lineTotal = calculateLineTotal(item);
  const lineTax = calculateLineTax(item);
  const total = lineTotal + lineTax;

  return (
    <div className="bg-slate-50 rounded-lg p-3 md:p-2 border border-slate-100">
      <div className="md:grid md:grid-cols-[auto_1fr_80px_100px_80px_100px_auto] gap-2 items-start">
        <div className="hidden md:flex flex-col items-center gap-1 pt-2">
          <GripVertical className="w-4 h-4 text-slate-300" />
          <div className="flex flex-col gap-0.5">
            <button
              onClick={onMoveUp}
              disabled={index === 0}
              className="p-0.5 hover:bg-slate-200 rounded disabled:opacity-30 disabled:cursor-not-allowed"
              aria-label="Move up"
            >
              <ChevronUp className="w-3 h-3 text-slate-500" />
            </button>
            <button
              onClick={onMoveDown}
              disabled={index === totalItems - 1}
              className="p-0.5 hover:bg-slate-200 rounded disabled:opacity-30 disabled:cursor-not-allowed"
              aria-label="Move down"
            >
              <ChevronDown className="w-3 h-3 text-slate-500" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 md:contents gap-3 mb-3 md:mb-0">
          <div className="col-span-2 md:col-span-1">
            <label className="md:hidden text-xs font-medium text-slate-500 uppercase tracking-wide mb-1 block">
              Description
            </label>
            <Input
              value={item.description}
              onChange={(e) => onUpdate({ description: e.target.value })}
              placeholder="Item description"
            />
          </div>

          <div>
            <label className="md:hidden text-xs font-medium text-slate-500 uppercase tracking-wide mb-1 block">
              Quantity
            </label>
            <Input
              type="number"
              min="0"
              step="1"
              value={item.quantity}
              onChange={(e) => onUpdate({ quantity: Math.max(0, parseFloat(e.target.value) || 0) })}
            />
          </div>

          <div>
            <label className="md:hidden text-xs font-medium text-slate-500 uppercase tracking-wide mb-1 block">
              Unit Price
            </label>
            <Input
              type="number"
              min="0"
              step="0.01"
              value={item.unitPrice}
              onChange={(e) => onUpdate({ unitPrice: Math.max(0, parseFloat(e.target.value) || 0) })}
            />
          </div>

          <div>
            <label className="md:hidden text-xs font-medium text-slate-500 uppercase tracking-wide mb-1 block">
              Tax %
            </label>
            <Input
              type="number"
              min="0"
              max="100"
              step="0.1"
              value={(item.taxRate || 0) * 100}
              onChange={(e) => onUpdate({ taxRate: Math.max(0, parseFloat(e.target.value) || 0) / 100 })}
            />
          </div>

          <div className="flex items-center justify-end">
            <div className="text-right">
              <label className="md:hidden text-xs font-medium text-slate-500 uppercase tracking-wide mb-1 block">
                Total
              </label>
              <span className="font-semibold text-slate-800">
                {formatCurrency(total, "USD", currencySymbol)}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-end gap-1 mt-3 md:mt-0 pt-3 md:pt-0 border-t md:border-t-0 border-slate-200">
          <button
            onClick={onDuplicate}
            className="p-2 hover:bg-slate-200 rounded-lg transition-colors"
            aria-label="Duplicate item"
          >
            <Copy className="w-4 h-4 text-slate-500" />
          </button>
          <button
            onClick={onRemove}
            className="p-2 hover:bg-red-50 rounded-lg transition-colors"
            aria-label="Remove item"
          >
            <Trash2 className="w-4 h-4 text-red-500" />
          </button>
        </div>
      </div>
    </div>
  );
}

