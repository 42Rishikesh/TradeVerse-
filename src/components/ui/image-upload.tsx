"use client";

import { useState, useRef } from "react";
import { Upload, X, Loader2, ImageIcon, Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface ImageUploadProps {
  onUpload: (url: string) => void;
  currentImage?: string;
  className?: string;
  label?: string;
  multiple?: boolean;
  onMultiUpload?: (urls: string[]) => void;
}

export function ImageUpload({ onUpload, currentImage, className, label, multiple, onMultiUpload }: ImageUploadProps) {
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState<string | null>(currentImage || null);
  const [error, setError] = useState("");
  const [dragOver, setDragOver] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleFile = async (file: File) => {
    setError("");
    setUploading(true);

    // Client-side validation
    const allowedTypes = ["image/jpeg", "image/png", "image/webp", "image/gif"];
    if (!allowedTypes.includes(file.type)) {
      setError("Invalid file type");
      setUploading(false);
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError("File too large (max 5MB)");
      setUploading(false);
      return;
    }

    // Preview
    const reader = new FileReader();
    reader.onload = (e) => setPreview(e.target?.result as string);
    reader.readAsDataURL(file);

    // Upload
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/upload", { method: "POST", body: formData });
      const data = await res.json();
      if (res.ok) {
        onUpload(data.url);
      } else {
        setError(data.error || "Upload failed");
        setPreview(null);
      }
    } catch {
      setError("Network error");
      setPreview(null);
    }
    setUploading(false);
  };

  const handleFiles = async (files: FileList) => {
    if (multiple && onMultiUpload) {
      const urls: string[] = [];
      for (const file of Array.from(files)) {
        const formData = new FormData();
        formData.append("file", file);
        try {
          const res = await fetch("/api/upload", { method: "POST", body: formData });
          if (res.ok) {
            const data = await res.json();
            urls.push(data.url);
          }
        } catch {}
      }
      onMultiUpload(urls);
    } else if (files[0]) {
      handleFile(files[0]);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    if (e.dataTransfer.files.length) handleFiles(e.dataTransfer.files);
  };

  const clear = () => {
    setPreview(null);
    setError("");
    onUpload("");
  };

  return (
    <div className={className}>
      {label && <label className="text-sm font-medium text-foreground mb-1.5 block">{label}</label>}

      {preview && !uploading ? (
        <div className="relative group rounded-xl overflow-hidden border border-border">
          <img src={preview} alt="Upload" className="w-full h-40 object-cover" />
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
            <button
              onClick={() => fileRef.current?.click()}
              className="px-3 py-1.5 bg-white rounded-lg text-sm font-medium"
            >
              Change
            </button>
            <button onClick={clear} className="p-1.5 bg-white rounded-lg">
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="absolute top-2 right-2">
            <span className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center">
              <Check className="h-3 w-3 text-white" />
            </span>
          </div>
        </div>
      ) : (
        <div
          onClick={() => !uploading && fileRef.current?.click()}
          onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onDrop={handleDrop}
          className={cn(
            "border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all",
            dragOver ? "border-primary bg-primary/5" : "border-border hover:border-primary/50 hover:bg-muted/30",
            uploading && "pointer-events-none opacity-70"
          )}
        >
          {uploading ? (
            <div className="flex flex-col items-center gap-2">
              <Loader2 className="h-8 w-8 text-primary animate-spin" />
              <p className="text-sm text-muted-foreground">Uploading...</p>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center">
                <ImageIcon className="h-6 w-6 text-blue-500" />
              </div>
              <p className="text-sm text-muted-foreground">
                Drag & drop or <span className="text-primary font-medium">click to browse</span>
              </p>
              <p className="text-xs text-muted-foreground">JPG, PNG, WebP, GIF (max 5MB)</p>
            </div>
          )}
        </div>
      )}

      {error && <p className="text-xs text-red-500 mt-1.5">{error}</p>}

      <input
        ref={fileRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/gif"
        multiple={multiple}
        className="hidden"
        onChange={(e) => e.target.files && handleFiles(e.target.files)}
      />
    </div>
  );
}
