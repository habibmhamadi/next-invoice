"use client";

import { useEffect, useState } from "react";
import { Header } from "./Header";
import { InvoiceEditor } from "./editor/InvoiceEditor";
import { InvoicePreview } from "./InvoicePreview";
import { TemplateSelector } from "./TemplateSelector";
import { useInvoiceStore } from "@/lib/store";
import { initStorage } from "@/lib/storage";

export function InvoiceApp() {
  const { isLoading, hasHydrated, hydrate } = useInvoiceStore();
  const [showPreview, setShowPreview] = useState(false);

  useEffect(() => {
    const init = async () => {
      await initStorage();
      await hydrate();
    };
    init();
  }, [hydrate]);

  if (!hasHydrated || isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-amber-50/30 to-orange-50/30 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center shadow-2xl shadow-amber-500/30 mx-auto mb-6 animate-pulse">
            <svg
              className="w-8 h-8 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
          </div>
          <h2 className="text-xl font-semibold text-slate-800 mb-2">Loading Invoice Generator</h2>
          <p className="text-slate-500">Preparing your workspace...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-amber-50/30 to-orange-50/30">
      <Header showPreview={showPreview} onTogglePreview={() => setShowPreview(!showPreview)} />

      <main className="max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col lg:flex-row gap-6">
          <div
            className={`flex-1 min-w-0 ${showPreview ? "hidden lg:block" : "block"}`}
          >
            <div className="sticky top-24">
              <InvoiceEditor />
            </div>
          </div>

          <div
            className={`lg:w-[600px] xl:w-[650px] flex-shrink-0 ${
              showPreview ? "block" : "hidden lg:block"
            }`}
          >
            <div className="sticky top-24">
              <div className="mb-4">
                <h2 className="text-sm font-semibold text-slate-600 uppercase tracking-wider mb-3">
                  Choose Template
                </h2>
                <TemplateSelector />
              </div>
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-sm font-semibold text-slate-600 uppercase tracking-wider">
                  Live Preview
                </h2>
                <span className="text-xs text-slate-400">A4 Size</span>
              </div>
              <div className="transform origin-top scale-[0.85] xl:scale-90">
                <InvoicePreview />
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="border-t border-slate-200 bg-white/50 mt-12">
        <div className="max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500">
            <p>Free Invoice Generator — No accounts, no tracking, 100% private</p>
            <p>All data stored locally in your browser</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
