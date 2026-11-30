"use client";
import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface SpecRow {
  label: string;
  value: string;
  note?: string;
}

interface Specs {
  model: string;
  rows: SpecRow[];
}

export interface Product {
  name: string;
  image: string;
  hasDescription: boolean;
  specs?: Specs;
}

interface Props {
  product: Product | null;
  onClose: () => void;
}

export default function ProductModal({ product, onClose }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!product) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [product, onClose]);

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#060B17]/85 backdrop-blur-md"
          onClick={(e) => e.target === e.currentTarget && onClose()}
          role="dialog"
          aria-modal="true"
          aria-label={product.name}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="relative bg-[#0B1428] border border-white/15 rounded-2xl shadow-2xl shadow-[#2563EB]/20 w-full max-w-2xl max-h-[90vh] overflow-y-auto"
          >
            {/* Accent top border */}
            <div className="h-1 w-full bg-gradient-to-r from-[#2563EB] via-[#6366F1] to-[#38BDF8]" />

            {/* Header */}
            <div className="flex items-center justify-between px-5 pt-4 pb-3 border-b border-white/10">
              <h2
                className="text-base font-semibold text-white leading-snug pr-4"
                style={{ fontFamily: "Poppins, sans-serif" }}
              >
                {product.name}
              </h2>
              <button
                ref={closeRef}
                onClick={onClose}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-slate-400 hover:text-[#38BDF8] hover:bg-white/10 transition-colors"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Product image */}
            <div className="px-5 pt-5">
              <img
                src={product.image}
                alt={product.name}
                className="w-full max-h-56 object-contain rounded-xl bg-white/5 p-3"
                loading="lazy"
              />
            </div>

            {/* Specs table */}
            {product.specs && (
              <div className="px-5 py-5">
                {/* Model header */}
                <div className="flex items-center gap-3 mb-4 rounded-lg bg-[#2563EB]/20 border border-[#2563EB]/30 px-4 py-2.5">
                  <span className="text-xs text-sky-300/80 uppercase tracking-widest font-medium">Model</span>
                  <span className="text-sm font-bold text-white" style={{ fontFamily: "Poppins, sans-serif" }}>
                    {product.specs.model}
                  </span>
                </div>

                {/* Rows */}
                <div className="divide-y divide-white/8 rounded-xl border border-white/10 overflow-hidden">
                  {product.specs.rows.map((row, i) => (
                    <div
                      key={i}
                      className="grid grid-cols-[160px_1fr] gap-4 px-4 py-3 bg-white/[0.02] hover:bg-white/[0.05] transition-colors"
                    >
                      <span className="text-xs font-medium text-slate-400 leading-relaxed pt-0.5">
                        {row.label}
                      </span>
                      <div>
                        <span className="text-sm text-white leading-relaxed">
                          {row.value.split(" | ").map((part, j, arr) => (
                            <span key={j}>
                              {part}
                              {j < arr.length - 1 && (
                                <span className="mx-1.5 text-[#38BDF8]/50">·</span>
                              )}
                            </span>
                          ))}
                        </span>
                        {row.note && (
                          <p className="text-xs text-slate-500 mt-1 italic">{row.note}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Fallback: no specs */}
            {!product.specs && (
              <div className="px-5 pb-5" />
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
