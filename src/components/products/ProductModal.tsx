"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import type { Product } from "@/lib/types";

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAdd: (product: Product) => void;
}

export function ProductModal({ product, onClose, onAdd }: ProductModalProps) {
  if (!product) return null;

  const hasDiscount = product.compareAtPrice && product.compareAtPrice > product.price;
  const discount = hasDiscount
    ? Math.round(((product.compareAtPrice! - product.price) / product.compareAtPrice!) * 100)
    : 0;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-end sm:items-center justify-center p-4"
      >
        <motion.div
          initial={{ y: 100, opacity: 0, scale: 0.95 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-sm bg-white rounded-3xl overflow-hidden shadow-2xl"
        >
          <div className="relative w-full h-56 bg-brand-soft">
            {product.image ? (
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-contain p-4"
                sizes="400px"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-6xl">
                🎁
              </div>
            )}
            <button
              onClick={onClose}
              className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center text-ink-soft hover:text-ink transition-colors"
            >
              ✕
            </button>
            {hasDiscount && (
              <span className="absolute top-3 left-3 px-3 py-1 text-xs font-bold bg-accent text-brand-deep rounded-full">
                {discount}% OFF
              </span>
            )}
          </div>

          <div className="p-5">
            <p className="text-xs text-ink-soft uppercase tracking-wide mb-1">
              {product.category || "Gift"}
            </p>
            <h2 className="text-lg font-bold text-brand-deep leading-tight">
              {product.name}
            </h2>
            <p className="text-sm text-ink-soft mt-2 leading-relaxed">
              {product.description}
            </p>

            {product.stockLevel === "low" && (
              <p className="text-xs text-red-500 font-medium mt-2">
                ⚡ Only a few left in stock
              </p>
            )}

            <div className="flex items-center justify-between mt-5">
              <div>
                <span className="text-xl font-bold text-brand">
                  Rs. {product.price.toLocaleString()}
                </span>
                {hasDiscount && (
                  <span className="text-sm text-ink-soft line-through ml-2">
                    Rs. {product.compareAtPrice!.toLocaleString()}
                  </span>
                )}
              </div>
            </div>

            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                onAdd(product);
                onClose();
              }}
              className="w-full mt-4 py-3.5 bg-brand text-white font-bold rounded-xl hover:bg-brand-deep transition-colors"
            >
              Add to Cart
            </motion.button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
