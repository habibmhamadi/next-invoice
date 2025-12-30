"use client";

import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import type { Discount } from "@/lib/types";

interface DiscountEditorProps {
  discount: Discount;
  shipping: number;
  currencySymbol: string;
  onChange: (discount: Discount) => void;
  onShippingChange: (shipping: number) => void;
}

export function DiscountEditor({
  discount,
  shipping,
  currencySymbol,
  onChange,
  onShippingChange,
}: DiscountEditorProps) {
  const discountTypes = [
    { value: "none", label: "No Discount" },
    { value: "percent", label: "Percentage (%)" },
    { value: "fixed", label: `Fixed Amount (${currencySymbol})` },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <Select
        label="Discount Type"
        options={discountTypes}
        value={discount.type}
        onChange={(e) => {
          const type = e.target.value as Discount["type"];
          if (type === "none") {
            onChange({ type: "none" });
          } else if (type === "percent") {
            onChange({ type: "percent", value: discount.type !== "none" ? discount.value : 0 });
          } else {
            onChange({ type: "fixed", value: discount.type !== "none" ? discount.value : 0 });
          }
        }}
      />

      {discount.type !== "none" && (
        <Input
          label={discount.type === "percent" ? "Discount %" : `Discount (${currencySymbol})`}
          type="number"
          min="0"
          max={discount.type === "percent" ? 100 : undefined}
          step={discount.type === "percent" ? 1 : 0.01}
          value={discount.value}
          onChange={(e) =>
            onChange({
              type: discount.type as "percent" | "fixed",
              value: Math.max(0, parseFloat(e.target.value) || 0),
            })
          }
        />
      )}

      <Input
        label={`Shipping (${currencySymbol})`}
        type="number"
        min="0"
        step="0.01"
        value={shipping}
        onChange={(e) => onShippingChange(Math.max(0, parseFloat(e.target.value) || 0))}
      />
    </div>
  );
}

