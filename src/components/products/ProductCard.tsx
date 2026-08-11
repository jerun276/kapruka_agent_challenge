"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import type { Product } from "@/lib/types";

interface ProductCardProps {
  product: Product;
  onAdd: (product: Product) => void;
  onView?: (product: Product) => void;
}

function getDiscountPercent(price: number, compareAt: number): number {
  return Math.round(((compareAt - price) / compareAt) * 100);
}

function StockBadge({ level }: { level: string }) {
  if (level === "low") {
    return (
      <span className="absolute top-2 left-2 px-2 py-0.5 text-[10px] font-bold bg-red-500 text-white rounded-full shadow-sm">
        Few left
      </span>
    );
  }
  return null;
}

export function ProductCard({ product, onAdd, onView }: ProductCardProps) {
  const [added, setAdded] = useState(false);
  const hasDiscount = product.compareAtPrice && product.compareAtPrice > product.price;
  const discount = hasDiscount ? getDiscountPercent(product.price, product.compareAtPrice!) : 0;

  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="neu-card overflow-hidden w-50 shrink-0 flex flex-col cursor-pointer"
      onClick={() => onView?.(product)}
    >
      <div className="relative w-full h-35 bg-white">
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
        {hasDiscount && (
          <span className="absolute top-2 right-2 px-2 py-0.5 text-[10px] font-bold bg-accent text-brand-deep rounded-full shadow-sm">
            -{discount}%
          </span>
        )}
        {product.stockLevel && <StockBadge level={product.stockLevel} />}
      </div>
      <div className="p-3 flex flex-col flex-1">
        <h3 className="text-sm font-semibold text-brand-deep line-clamp-2 leading-tight">
          {product.name}
        </h3>
        <p className="text-xs text-ink-soft mt-1 line-clamp-2 flex-1">
          {product.description}
        </p>
        <div className="flex items-center justify-between mt-3">
          <div className="flex flex-col">
            <span className="text-sm font-bold text-brand">
              Rs. {product.price.toLocaleString()}
            </span>
            {hasDiscount && (
              <span className="text-[10px] text-ink-soft line-through">
                Rs. {product.compareAtPrice!.toLocaleString()}
              </span>
            )}
          </div>
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={(e) => {
              e.stopPropagation();
              if (added) return;
              setAdded(true);
              onAdd(product);
              setTimeout(() => setAdded(false), 1200);
            }}
            className={`px-3 py-1.5 text-xs font-bold rounded-full shadow-sm transition-colors ${
              added
                ? "bg-emerald-500 text-white"
                : "bg-accent text-brand-deep hover:bg-accent-hover"
            }`}
          >
            <AnimatePresence mode="wait">
              {added ? (
                <motion.span
                  key="check"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  ✓
                </motion.span>
              ) : (
                <motion.span
                  key="add"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  Add +
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
