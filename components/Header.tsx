"use client";

import { useState } from "react";
import { FileText, Settings, FolderOpen, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { TemplateSelector } from "./TemplateSelector";
import { PdfExporter } from "./pdf/PdfExporter";
import { DraftManager } from "./DraftManager";
import { SettingsPanel } from "./SettingsPanel";

interface HeaderProps {
  showPreview: boolean;
  onTogglePreview: () => void;
}

export function Header({ showPreview, onTogglePreview }: HeaderProps) {
  const [isDraftManagerOpen, setDraftManagerOpen] = useState(false);
  const [isSettingsOpen, setSettingsOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-lg border-b border-slate-200">
        <div className="max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center shadow-lg shadow-amber-500/25">
                <FileText className="w-5 h-5 text-white" />
              </div>
              <div className="hidden sm:block">
                <h1 className="text-xl font-bold text-slate-800">Invoice Generator</h1>
                <p className="text-xs text-slate-500">Create beautiful invoices instantly</p>
              </div>
            </div>

            <div className="hidden lg:block flex-1 max-w-md mx-8">
              <TemplateSelector />
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={onTogglePreview}
                className="lg:hidden"
                aria-label={showPreview ? "Hide preview" : "Show preview"}
              >
                {showPreview ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </Button>

              <Button
                variant="ghost"
                size="sm"
                onClick={() => setDraftManagerOpen(true)}
                aria-label="Drafts"
              >
                <FolderOpen className="w-4 h-4" />
                <span className="hidden sm:inline">Drafts</span>
              </Button>

              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSettingsOpen(true)}
                aria-label="Settings"
              >
                <Settings className="w-4 h-4" />
                <span className="hidden sm:inline">Settings</span>
              </Button>

              <PdfExporter />
            </div>
          </div>

          <div className="lg:hidden pb-3">
            <TemplateSelector />
          </div>
        </div>
      </header>

      <DraftManager isOpen={isDraftManagerOpen} onClose={() => setDraftManagerOpen(false)} />
      <SettingsPanel isOpen={isSettingsOpen} onClose={() => setSettingsOpen(false)} />
    </>
  );
}

