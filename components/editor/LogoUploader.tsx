"use client";

import { useRef } from "react";
import { Upload, X, Image as ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/Button";
import type { Logo } from "@/lib/types";

interface LogoUploaderProps {
  logo?: Logo;
  onUpload: (logo: Logo) => void;
  onRemove: () => void;
}

const MAX_SIZE = 2 * 1024 * 1024;

export function LogoUploader({ logo, onUpload, onRemove }: LogoUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.match(/^image\/(png|jpeg|jpg|webp)$/)) {
      alert("Please upload a PNG, JPG, or WebP image.");
      return;
    }

    if (file.size > MAX_SIZE) {
      alert("Image size must be under 2MB.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result as string;
      onUpload({ kind: "dataUrl", value: dataUrl });
    };
    reader.readAsDataURL(file);

    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  return (
    <div className="flex items-center gap-4">
      {logo ? (
        <div className="relative group">
          <div className="w-24 h-24 rounded-lg border border-slate-200 overflow-hidden bg-white flex items-center justify-center p-2">
            <img
              src={logo.value}
              alt="Company logo"
              className="max-w-full max-h-full object-contain"
            />
          </div>
          <button
            onClick={onRemove}
            className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-md"
            aria-label="Remove logo"
          >
            <X className="w-3 h-3" />
          </button>
        </div>
      ) : (
        <div
          onClick={() => inputRef.current?.click()}
          className="w-24 h-24 rounded-lg border-2 border-dashed border-slate-300 hover:border-amber-400 flex flex-col items-center justify-center cursor-pointer transition-colors bg-slate-50 hover:bg-amber-50/50"
        >
          <ImageIcon className="w-6 h-6 text-slate-400 mb-1" />
          <span className="text-xs text-slate-500">Add Logo</span>
        </div>
      )}

      <div className="flex-1">
        <p className="text-sm text-slate-600 mb-2">
          Upload your company logo (PNG, JPG, WebP). Max 2MB.
        </p>
        <Button
          variant="secondary"
          size="sm"
          onClick={() => inputRef.current?.click()}
        >
          <Upload className="w-4 h-4" />
          {logo ? "Change Logo" : "Upload Logo"}
        </Button>
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/png,image/jpeg,image/jpg,image/webp"
        onChange={handleFileChange}
        className="hidden"
        aria-label="Upload logo"
      />
    </div>
  );
}

