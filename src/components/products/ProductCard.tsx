"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import type { Product } from "@/lib/types";

interface ProductCardProps {
  product: Product;
  onAdd: (product: Product) => void;
}

export function ProductCard({ product, onAdd }: ProductCardProps) {
  return (
    <motion.div
      whileHover={{ y: -2 }}
      className="neu-card overflow-hidden w-[200px] flex-shrink-0"
    >
      <div className="relative w-full h-[140px] bg-white">
        {product.image ? (
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-contain p-2"
            sizes="200px"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-3xl">
            🎁
          </div>
        )}
      </div>
      <div className="p-3">
        <h3 className="text-sm font-semibold text-brand-deep line-clamp-2 leading-tight">
          {product.name}
        </h3>
        <p className="text-xs text-ink-soft mt-1 line-clamp-2">
          {product.description}
        </p>
        <div className="flex items-center justify-between mt-3">
          <span className="text-sm font-bold text-brand">
            Rs. {product.price.toLocaleString()}
          </span>
          <button
            onClick={() => onAdd(product)}
            className="px-3 py-1.5 bg-accent text-brand-deep text-xs font-bold rounded-full hover:scale-105 active:scale-95 transition-transform"
          >
            Add +
          </button>
        </div>
      </div>
    </motion.div>
  );
}
