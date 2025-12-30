"use client";

import { TextArea } from "@/components/ui/TextArea";

interface NotesEditorProps {
  notes: string;
  terms: string;
  onNotesChange: (notes: string) => void;
  onTermsChange: (terms: string) => void;
}

export function NotesEditor({ notes, terms, onNotesChange, onTermsChange }: NotesEditorProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <TextArea
        label="Notes"
        value={notes}
        onChange={(e) => onNotesChange(e.target.value)}
        placeholder="Add any notes for the client..."
        rows={4}
      />
      <TextArea
        label="Terms & Conditions"
        value={terms}
        onChange={(e) => onTermsChange(e.target.value)}
        placeholder="Payment terms, refund policy, etc."
        rows={4}
      />
    </div>
  );
}

