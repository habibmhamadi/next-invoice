"use client";

import { Building2, User, FileText, Package, Percent, StickyNote, Image } from "lucide-react";
import { Accordion } from "@/components/ui/Accordion";
import { PartyEditor } from "./PartyEditor";
import { InvoiceMetaEditor } from "./InvoiceMetaEditor";
import { LineItemsEditor } from "./LineItemsEditor";
import { DiscountEditor } from "./DiscountEditor";
import { NotesEditor } from "./NotesEditor";
import { LogoUploader } from "./LogoUploader";
import { useInvoiceStore } from "@/lib/store";

export function InvoiceEditor() {
  const {
    invoice,
    settings,
    updateInvoice,
    updateSeller,
    updateBuyer,
    addItem,
    updateItem,
    removeItem,
    duplicateItem,
    moveItem,
    setDiscount,
    setLogo,
  } = useInvoiceStore();

  return (
    <div className="space-y-4">
      <Accordion title="Logo" icon={<Image className="w-5 h-5" />} defaultOpen={false}>
        <LogoUploader
          logo={invoice.logo}
          onUpload={setLogo}
          onRemove={() => setLogo(undefined)}
        />
      </Accordion>

      <Accordion title="Invoice Details" icon={<FileText className="w-5 h-5" />}>
        <InvoiceMetaEditor invoice={invoice} onChange={updateInvoice} />
      </Accordion>

      <Accordion title="Your Business" icon={<Building2 className="w-5 h-5" />}>
        <PartyEditor party={invoice.seller} onChange={updateSeller} type="seller" />
      </Accordion>

      <Accordion title="Bill To" icon={<User className="w-5 h-5" />}>
        <PartyEditor party={invoice.buyer} onChange={updateBuyer} type="buyer" />
      </Accordion>

      <Accordion title="Line Items" icon={<Package className="w-5 h-5" />}>
        <LineItemsEditor
          items={invoice.items}
          currencySymbol={settings.currencySymbol}
          onAdd={addItem}
          onUpdate={updateItem}
          onRemove={removeItem}
          onDuplicate={duplicateItem}
          onMove={moveItem}
        />
      </Accordion>

      <Accordion title="Discount & Shipping" icon={<Percent className="w-5 h-5" />} defaultOpen={false}>
        <DiscountEditor
          discount={invoice.discount}
          shipping={invoice.shipping || 0}
          currencySymbol={settings.currencySymbol}
          onChange={setDiscount}
          onShippingChange={(shipping) => updateInvoice({ shipping })}
        />
      </Accordion>

      <Accordion title="Notes & Terms" icon={<StickyNote className="w-5 h-5" />} defaultOpen={false}>
        <NotesEditor
          notes={invoice.notes || ""}
          terms={invoice.terms || ""}
          onNotesChange={(notes) => updateInvoice({ notes })}
          onTermsChange={(terms) => updateInvoice({ terms })}
        />
      </Accordion>
    </div>
  );
}

