"use client";

import { useInvoiceStore } from "@/lib/store";
import { ClassicTemplate } from "./templates/ClassicTemplate";
import { MinimalTemplate } from "./templates/MinimalTemplate";
import { BoldTemplate } from "./templates/BoldTemplate";

export function InvoicePreview() {
  const { invoice, settings } = useInvoiceStore();

  const renderTemplate = () => {
    const props = { invoice, currencySymbol: settings.currencySymbol };

    switch (invoice.templateId) {
      case "minimal":
        return <MinimalTemplate {...props} />;
      case "bold":
        return <BoldTemplate {...props} />;
      case "classic":
      default:
        return <ClassicTemplate {...props} />;
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden">
      <div className="p-8 min-h-[842px]">{renderTemplate()}</div>
    </div>
  );
}

