"use client";

import { useState, useRef, useEffect, useCallback, type ChangeEvent, type DragEvent } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import {
  Camera,
  Upload,
  X,
  ScanSearch,
  Sparkles,
  ArrowRight,
  Loader2,
  ImageIcon,
  Search,
} from "lucide-react";
import { cn, formatConvertedPrice } from "@/lib/utils";
import { usePreferencesStore } from "@/lib/store/preferences-store";
import {
  extractImageVisualFeatures,
  recognizeProductsFromVisual,
  type VisualRecognitionResponse,
} from "@/lib/visual-search";

interface VisualSearchModalProps {
  open: boolean;
  onClose: () => void;
  onSelectKeyword: (keyword: string) => void;
}

const SAMPLE_LENS_IMAGES = [
  {
    label: "IoT Hardware",
    fileName: "iot-gateway-1.jpg",
    src: "/images/products/iot-gateway-1.jpg",
  },
  {
    label: "CNC Machine",
    fileName: "cnc-machine-1.jpg",
    src: "/images/products/cnc-machine-1.jpg",
  },
  {
    label: "Organic Fabric",
    fileName: "cotton-fabric-1.jpg",
    src: "/images/products/cotton-fabric-1.jpg",
  },
  {
    label: "EV Battery",
    fileName: "ev-battery-1.jpg",
    src: "/images/products/ev-battery-1.jpg",
  },
  {
    label: "Marble Slab",
    fileName: "marble-1.jpg",
    src: "/images/products/marble-1.jpg",
  },
];

export function VisualSearchModal({
  open,
  onClose,
  onSelectKeyword,
}: VisualSearchModalProps) {
  const currency = usePreferencesStore((s) => s.currency);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);

  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [previewName, setPreviewName] = useState<string>("");
  const [isDragging, setIsDragging] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [result, setResult] = useState<VisualRecognitionResponse | null>(null);

  const analyzeImage = useCallback(async (src: string, fileName?: string, dataUrl?: string) => {
    setPreviewUrl(src);
    setPreviewName(fileName || "Uploaded image");
    setIsScanning(true);
    setResult(null);

    const features = await extractImageVisualFeatures(src, fileName);

    try {
      const res = await fetch("/api/search/visual", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fileName,
          imageDataUrl: dataUrl,
          features: {
            avgRgb: features.avgRgb,
            brightness: features.brightness,
            saturation: features.saturation,
            edgeDensity: features.edgeDensity,
          },
        }),
      });
      if (res.ok) {
        const data: VisualRecognitionResponse = await res.json();
        setResult(data);
        setIsScanning(false);
        return;
      }
    } catch {
      // Fallback to client-side recognition
    }

    setResult(recognizeProductsFromVisual(features));
    setIsScanning(false);
  }, []);

  const handleFile = useCallback(
    (file: File) => {
      if (!file.type.startsWith("image/")) return;
      const reader = new FileReader();
      reader.onload = () => {
        const dataUrl = typeof reader.result === "string" ? reader.result : "";
        if (dataUrl) {
          analyzeImage(dataUrl, file.name, dataUrl);
        }
      };
      reader.readAsDataURL(file);
    },
    [analyzeImage]
  );

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
    e.target.value = "";
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) handleFile(file);
  };

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const onPaste = (e: ClipboardEvent) => {
      const items = e.clipboardData?.items;
      if (!items) return;
      for (const item of items) {
        if (item.type.startsWith("image/")) {
          const blob = item.getAsFile();
          if (blob) handleFile(blob);
          break;
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("paste", onPaste);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("paste", onPaste);
    };
  }, [open, onClose, handleFile]);

  const handleReset = () => {
    setPreviewUrl(null);
    setPreviewName("");
    setResult(null);
    setIsScanning(false);
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="TradeVerse Lens Visual Product Search"
          className="fixed inset-0 z-[70] flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            className="relative w-full max-w-3xl bg-white rounded-2xl shadow-2xl border border-border overflow-hidden max-h-[90vh] flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-border bg-gradient-to-r from-blue-50/70 via-white to-orange-50/70">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-sm">
                  <ScanSearch className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-foreground flex items-center gap-1.5">
                    TradeVerse Lens
                    <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-blue-100 text-blue-700">
                      Visual AI
                    </span>
                  </h2>
                  <p className="text-xs text-muted-foreground">
                    Upload, paste, or snap a product photo to identify &amp; find verified suppliers
                  </p>
                </div>
              </div>
              <button
                type="button"
                aria-label="Close visual search"
                onClick={onClose}
                className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Body */}
            <div className="p-5 overflow-y-auto flex-1">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
              <input
                ref={cameraInputRef}
                type="file"
                accept="image/*"
                capture="environment"
                onChange={handleFileChange}
                className="hidden"
              />

              {!previewUrl ? (
                <div className="space-y-5">
                  <div
                    onDragOver={(e) => {
                      e.preventDefault();
                      setIsDragging(true);
                    }}
                    onDragLeave={() => setIsDragging(false)}
                    onDrop={handleDrop}
                    className={cn(
                      "border-2 border-dashed rounded-2xl p-8 text-center transition-all",
                      isDragging
                        ? "border-primary bg-primary/5 scale-[1.01]"
                        : "border-border bg-muted/20 hover:border-primary/50"
                    )}
                  >
                    <div className="w-14 h-14 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto mb-4">
                      <ImageIcon className="h-7 w-7" />
                    </div>
                    <h3 className="text-sm font-semibold text-foreground mb-1">
                      Drag &amp; drop a product photo here, or paste with Ctrl+V
                    </h3>
                    <p className="text-xs text-muted-foreground mb-5">
                      Supports JPG, PNG, WebP, or SVG product photos for instant recognition
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-3">
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="inline-flex items-center gap-2 bg-primary hover:bg-brand-700 text-primary-foreground px-4 py-2.5 rounded-xl text-xs font-semibold transition-colors"
                      >
                        <Upload className="h-4 w-4" />
                        Upload Image
                      </button>
                      <button
                        type="button"
                        onClick={() => cameraInputRef.current?.click()}
                        className="inline-flex items-center gap-2 bg-white hover:bg-muted text-foreground border border-border px-4 py-2.5 rounded-xl text-xs font-semibold transition-colors"
                      >
                        <Camera className="h-4 w-4" />
                        Use Camera
                      </button>
                    </div>
                  </div>

                  {/* Sample Quick-Test Products */}
                  <div>
                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                      Or try instant recognition with a sample photo
                    </p>
                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                      {SAMPLE_LENS_IMAGES.map((sample) => (
                        <button
                          key={sample.fileName}
                          type="button"
                          onClick={() => analyzeImage(sample.src, sample.fileName)}
                          className="group text-left rounded-xl border border-border overflow-hidden hover:border-primary hover:shadow-md transition-all bg-white"
                        >
                          <div className="aspect-[4/3] bg-muted overflow-hidden">
                            <img
                              src={sample.src}
                              alt={sample.label}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                          </div>
                          <p className="px-2 py-1.5 text-[11px] font-medium text-foreground truncate">
                            {sample.label}
                          </p>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
                  {/* Left: Scanned Image & Recognition Result */}
                  <div className="md:col-span-5 space-y-3">
                    <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-border bg-slate-900">
                      <img
                        src={previewUrl}
                        alt={previewName}
                        className="w-full h-full object-cover"
                      />
                      {isScanning && (
                        <>
                          <div className="absolute inset-0 bg-blue-950/35" />
                          <motion.div
                            initial={{ top: "0%" }}
                            animate={{ top: ["0%", "90%", "0%"] }}
                            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_16px_rgba(34,211,238,0.9)]"
                          />
                        </>
                      )}
                    </div>

                    {isScanning ? (
                      <div className="flex items-center gap-2 text-xs text-primary font-medium bg-blue-50 px-3 py-2.5 rounded-xl">
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Analyzing product shape, colors &amp; category...
                      </div>
                    ) : result ? (
                      <div className="rounded-xl border border-border bg-muted/25 p-3.5 space-y-2.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-blue-700">
                            <Sparkles className="h-3.5 w-3.5" />
                            Recognized Product
                          </span>
                          <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700">
                            {result.confidence}% match
                          </span>
                        </div>
                        <p className="text-sm font-bold text-foreground leading-snug">
                          {result.detectedObject}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Category: <span className="font-medium text-foreground">{result.detectedCategory}</span>
                        </p>
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {result.keywords.map((kw) => (
                            <button
                              key={kw}
                              type="button"
                              onClick={() => {
                                onSelectKeyword(kw);
                                onClose();
                              }}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white border border-border hover:border-primary hover:text-primary text-[11px] font-medium transition-colors"
                            >
                              <Search className="h-3 w-3" />
                              {kw}
                            </button>
                          ))}
                        </div>
                      </div>
                    ) : null}

                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="flex-1 py-2 px-3 rounded-lg border border-border text-xs font-medium hover:bg-muted transition-colors"
                      >
                        Try another photo
                      </button>
                      <button
                        type="button"
                        onClick={handleReset}
                        className="py-2 px-3 rounded-lg border border-border text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                      >
                        Samples
                      </button>
                    </div>
                  </div>

                  {/* Right: Matching Catalog Products */}
                  <div className="md:col-span-7 flex flex-col">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-sm font-bold text-foreground">
                        Visually Similar B2B Products
                      </h3>
                      {result && (
                        <button
                          type="button"
                          onClick={() => {
                            onSelectKeyword(result.keywords[0] || result.detectedObject);
                            onClose();
                          }}
                          className="text-xs font-semibold text-primary hover:underline inline-flex items-center gap-1"
                        >
                          Search All <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>

                    {isScanning ? (
                      <div className="space-y-3">
                        {[1, 2, 3].map((item) => (
                          <div key={item} className="h-20 rounded-xl bg-muted/60 animate-pulse" />
                        ))}
                      </div>
                    ) : result ? (
                      <div className="space-y-2.5 overflow-y-auto max-h-80 pr-1">
                        {result.matches.map(({ product, score, matchReasons }) => (
                          <Link
                            key={product.id}
                            href={`/products/${product.slug}`}
                            onClick={onClose}
                            className="flex items-center gap-3 p-2.5 rounded-xl border border-border hover:border-primary hover:shadow-md transition-all bg-white group"
                          >
                            <div className="w-16 h-16 rounded-lg bg-muted overflow-hidden shrink-0 flex items-center justify-center">
                              {product.images?.[0] ? (
                                <img
                                  src={product.images[0]}
                                  alt={product.title}
                                  className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                                />
                              ) : (
                                <span className="text-lg opacity-30">📦</span>
                              )}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 mb-0.5">
                                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-50 text-blue-700">
                                  {score}% match
                                </span>
                                <span className="text-[10px] text-muted-foreground truncate">
                                  {matchReasons[0]}
                                </span>
                              </div>
                              <p className="text-xs font-semibold text-foreground group-hover:text-primary line-clamp-1">
                                {product.title}
                              </p>
                              <div className="flex items-center justify-between mt-1 text-[11px] text-muted-foreground">
                                <span className="truncate">{product.company.name}</span>
                                <span className="font-bold text-foreground shrink-0 ml-2">
                                  {formatConvertedPrice(product.priceMin, currency)} –{" "}
                                  {formatConvertedPrice(product.priceMax, currency)}
                                </span>
                              </div>
                            </div>
                          </Link>
                        ))}
                      </div>
                    ) : null}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
