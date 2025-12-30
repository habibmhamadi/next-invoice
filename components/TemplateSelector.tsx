"use client";

import { useInvoiceStore } from "@/lib/store";
import type { TemplateId } from "@/lib/types";

const templates: { id: TemplateId; name: string; description: string; color: string }[] = [
  {
    id: "classic",
    name: "Classic",
    description: "Traditional professional style",
    color: "from-slate-600 to-slate-800",
  },
  {
    id: "minimal",
    name: "Modern Minimal",
    description: "Clean and contemporary",
    color: "from-emerald-500 to-teal-600",
  },
  {
    id: "bold",
    name: "Bold",
    description: "Striking accent header",
    color: "from-violet-500 to-purple-600",
  },
];

export function TemplateSelector() {
  const { invoice, setTemplate } = useInvoiceStore();

  return (
    <div className="flex gap-2">
      {templates.map((template) => (
        <button
          key={template.id}
          onClick={() => setTemplate(template.id)}
          className={`
            relative flex-1 p-3 rounded-xl border-2 transition-all duration-200
            ${
              invoice.templateId === template.id
                ? "border-amber-500 bg-amber-50 shadow-md"
                : "border-slate-200 bg-white hover:border-slate-300 hover:shadow-sm"
            }
          `}
          aria-pressed={invoice.templateId === template.id}
        >
          <div
            className={`w-full h-2 rounded-full bg-gradient-to-r ${template.color} mb-2`}
          />
          <p className="text-sm font-semibold text-slate-800">{template.name}</p>
          <p className="text-xs text-slate-500 hidden sm:block">{template.description}</p>
          {invoice.templateId === template.id && (
            <div className="absolute -top-1 -right-1 w-5 h-5 bg-amber-500 rounded-full flex items-center justify-center">
              <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            </div>
          )}
        </button>
      ))}
    </div>
  );
}

