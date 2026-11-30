"use client";
import { ArrowUpRight } from "lucide-react";
import { Product } from "./ProductModal";

interface Props {
  product: Product;
  onViewDetails: (product: Product) => void;
}

export default function ProductCard({ product, onViewDetails }: Props) {
  const handleClick = () => {
    if (product.hasDescription) onViewDetails(product);
  };

  return (
    <div
      className={`group relative flex flex-col bg-white rounded-2xl overflow-hidden shadow-md transition-all duration-300 ${
        product.hasDescription
          ? "cursor-pointer hover:shadow-2xl hover:shadow-[#2563EB]/20 hover:-translate-y-1"
          : "hover:shadow-lg"
      }`}
      onClick={handleClick}
      role={product.hasDescription ? "button" : undefined}
      tabIndex={product.hasDescription ? 0 : undefined}
      onKeyDown={(e) => product.hasDescription && e.key === "Enter" && handleClick()}
      aria-label={product.hasDescription ? `View details for ${product.name}` : undefined}
    >
      {/* Top accent line */}
      <div className="h-[3px] w-full bg-gradient-to-r from-[#2563EB] via-[#6366F1] to-[#38BDF8] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

      {/* Image area */}
      <div className="relative flex items-center justify-center bg-slate-50 px-6 pt-6 pb-4 h-48 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="max-h-full max-w-full object-contain transition-transform duration-400 group-hover:scale-108"
          style={{ transition: "transform 0.4s ease" }}
          loading="lazy"
        />
      </div>

      {/* Divider */}
      <div className="h-px bg-slate-100 mx-4" />

      {/* Info */}
      <div className="flex flex-col flex-1 px-4 py-3 gap-3">
        <p
          className="text-[13px] font-semibold text-slate-800 leading-snug line-clamp-2"
          style={{ fontFamily: "Poppins, sans-serif" }}
        >
          {product.name}
        </p>

        {product.hasDescription && (
          <div className="mt-auto">
            <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#2563EB] px-3 py-1.5 text-[11px] font-semibold text-white tracking-wide transition-all duration-200 group-hover:bg-[#1d4ed8] group-hover:shadow-md group-hover:shadow-[#2563EB]/40">
              View Specs
              <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
