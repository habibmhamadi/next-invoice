"use client";

import { useState } from "react";
import { pdf } from "@react-pdf/renderer";
import { Download, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useInvoiceStore } from "@/lib/store";
import { getPdfDocument } from "./PdfTemplates";
import { generatePdfFilename } from "@/lib/formatters";

export function PdfExporter() {
  const { invoice, settings } = useInvoiceStore();
  const [isGenerating, setIsGenerating] = useState(false);

  const validateInvoice = (): string[] => {
    const errors: string[] = [];

    if (!invoice.seller.name?.trim()) {
      errors.push("Seller name is required");
    }
    if (!invoice.buyer.name?.trim()) {
      errors.push("Buyer name is required");
    }
    if (!invoice.invoiceNumber?.trim()) {
      errors.push("Invoice number is required");
    }
    if (!invoice.issueDate) {
      errors.push("Issue date is required");
    }
    if (invoice.items.length === 0) {
      errors.push("At least one line item is required");
    }
    const hasValidItem = invoice.items.some(
      (item) => item.description?.trim() && item.quantity > 0
    );
    if (!hasValidItem) {
      errors.push("At least one item needs a description and quantity");
    }

    return errors;
  };

  const handleDownload = async () => {
    const errors = validateInvoice();
    if (errors.length > 0) {
      alert("Please fix the following issues before downloading:\n\n" + errors.join("\n"));
      return;
    }

    setIsGenerating(true);

    try {
      const doc = getPdfDocument(invoice, settings.currencySymbol, invoice.templateId);
      const blob = await pdf(doc).toBlob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = generatePdfFilename(
        invoice.invoiceNumber,
        invoice.buyer.name,
        invoice.issueDate
      );
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error("PDF generation failed:", error);
      alert("Failed to generate PDF. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <Button
      variant="primary"
      size="lg"
      onClick={handleDownload}
      disabled={isGenerating}
      className="shadow-lg"
    >
      {isGenerating ? (
        <>
          <Loader2 className="w-5 h-5 animate-spin" />
          Generating...
        </>
      ) : (
        <>
          <Download className="w-5 h-5" />
          Download PDF
        </>
      )}
    </Button>
  );
}

