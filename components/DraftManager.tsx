"use client";

import { useState, useRef } from "react";
import {
  Save,
  FolderOpen,
  Trash2,
  Download,
  Upload,
  X,
  Clock,
  FileText,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useInvoiceStore } from "@/lib/store";
import { exportInvoiceAsJson, importInvoiceFromJson } from "@/lib/storage";
import { formatDate } from "@/lib/formatters";

interface DraftManagerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function DraftManager({ isOpen, onClose }: DraftManagerProps) {
  const {
    invoice,
    savedDrafts,
    saveDraftSlot,
    loadDraftSlot,
    deleteDraftSlot,
    setInvoice,
    resetInvoice,
  } = useInvoiceStore();

  const [draftTitle, setDraftTitle] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSave = async () => {
    const title = draftTitle.trim() || `Invoice ${invoice.invoiceNumber}`;
    setIsSaving(true);
    try {
      await saveDraftSlot(title);
      setDraftTitle("");
    } catch (error) {
      alert(error instanceof Error ? error.message : "Failed to save draft");
    } finally {
      setIsSaving(false);
    }
  };

  const handleExportJson = () => {
    const json = exportInvoiceAsJson(invoice);
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `invoice_${invoice.invoiceNumber}_${new Date().toISOString().split("T")[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const json = event.target?.result as string;
        const importedInvoice = importInvoiceFromJson(json);
        setInvoice(importedInvoice);
        onClose();
      } catch (error) {
        alert(error instanceof Error ? error.message : "Failed to import invoice");
      }
    };
    reader.readAsText(file);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full max-h-[80vh] overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-gradient-to-r from-amber-50 to-orange-50">
          <h2 className="text-xl font-bold text-slate-800">Draft Manager</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/50 rounded-lg transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5 text-slate-500" />
          </button>
        </div>

        <div className="p-6 space-y-6 overflow-y-auto max-h-[calc(80vh-80px)]">
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-slate-700 flex items-center gap-2">
              <Save className="w-4 h-4 text-amber-500" />
              Save Current Draft
            </h3>
            <div className="flex gap-2">
              <Input
                value={draftTitle}
                onChange={(e) => setDraftTitle(e.target.value)}
                placeholder={`Invoice ${invoice.invoiceNumber}`}
                className="flex-1"
              />
              <Button onClick={handleSave} disabled={isSaving}>
                {isSaving ? "Saving..." : "Save"}
              </Button>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-slate-700 flex items-center gap-2">
              <FolderOpen className="w-4 h-4 text-amber-500" />
              Saved Drafts ({savedDrafts.length}/10)
            </h3>
            {savedDrafts.length === 0 ? (
              <p className="text-sm text-slate-500 text-center py-4">
                No saved drafts yet. Save your current invoice to access it later.
              </p>
            ) : (
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {savedDrafts.map((draft) => (
                  <div
                    key={draft.id}
                    className="flex items-center justify-between p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors"
                  >
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-slate-800 truncate">{draft.title}</p>
                      <p className="text-xs text-slate-500 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {formatDate(draft.savedAt, "MMM dd, yyyy HH:mm")}
                      </p>
                    </div>
                    <div className="flex gap-1 ml-2">
                      <button
                        onClick={() => {
                          loadDraftSlot(draft.id);
                          onClose();
                        }}
                        className="p-2 hover:bg-amber-100 rounded-lg transition-colors"
                        title="Load draft"
                      >
                        <FileText className="w-4 h-4 text-amber-600" />
                      </button>
                      <button
                        onClick={() => deleteDraftSlot(draft.id)}
                        className="p-2 hover:bg-red-100 rounded-lg transition-colors"
                        title="Delete draft"
                      >
                        <Trash2 className="w-4 h-4 text-red-500" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="border-t border-slate-200 pt-6 space-y-3">
            <h3 className="text-sm font-semibold text-slate-700">Import / Export</h3>
            <div className="flex flex-wrap gap-2">
              <Button variant="secondary" size="sm" onClick={handleExportJson}>
                <Download className="w-4 h-4" />
                Export JSON
              </Button>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload className="w-4 h-4" />
                Import JSON
              </Button>
              <input
                ref={fileInputRef}
                type="file"
                accept=".json,application/json"
                onChange={handleImportJson}
                className="hidden"
              />
            </div>
          </div>

          <div className="border-t border-slate-200 pt-6">
            <Button
              variant="danger"
              size="sm"
              onClick={() => {
                if (confirm("Are you sure you want to reset? This will clear the current invoice.")) {
                  resetInvoice();
                  onClose();
                }
              }}
            >
              <Trash2 className="w-4 h-4" />
              Reset Invoice
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

