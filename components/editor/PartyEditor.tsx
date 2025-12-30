"use client";

import { Input } from "@/components/ui/Input";
import type { Party } from "@/lib/types";

interface PartyEditorProps {
  party: Party;
  onChange: (updates: Partial<Party>) => void;
  type: "seller" | "buyer";
}

export function PartyEditor({ party, onChange, type }: PartyEditorProps) {
  const label = type === "seller" ? "Your" : "Client";

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <Input
        label={`${label} Name *`}
        value={party.name}
        onChange={(e) => onChange({ name: e.target.value })}
        placeholder={type === "seller" ? "Your Business Name" : "Client Name"}
      />
      <Input
        label="Email"
        type="email"
        value={party.email || ""}
        onChange={(e) => onChange({ email: e.target.value })}
        placeholder="email@example.com"
      />
      <Input
        label="Phone"
        value={party.phone || ""}
        onChange={(e) => onChange({ phone: e.target.value })}
        placeholder="+1 (555) 123-4567"
      />
      <Input
        label="Tax ID / VAT"
        value={party.taxId || ""}
        onChange={(e) => onChange({ taxId: e.target.value })}
        placeholder="Tax ID Number"
      />
      <div className="md:col-span-2">
        <Input
          label="Address Line 1"
          value={party.addressLine1 || ""}
          onChange={(e) => onChange({ addressLine1: e.target.value })}
          placeholder="Street Address"
        />
      </div>
      <div className="md:col-span-2">
        <Input
          label="Address Line 2"
          value={party.addressLine2 || ""}
          onChange={(e) => onChange({ addressLine2: e.target.value })}
          placeholder="Suite, Apt, Building (optional)"
        />
      </div>
      <Input
        label="City"
        value={party.city || ""}
        onChange={(e) => onChange({ city: e.target.value })}
        placeholder="City"
      />
      <Input
        label="State / Region"
        value={party.state || ""}
        onChange={(e) => onChange({ state: e.target.value })}
        placeholder="State"
      />
      <Input
        label="Postal Code"
        value={party.postalCode || ""}
        onChange={(e) => onChange({ postalCode: e.target.value })}
        placeholder="12345"
      />
      <Input
        label="Country"
        value={party.country || ""}
        onChange={(e) => onChange({ country: e.target.value })}
        placeholder="United States"
      />
    </div>
  );
}

