"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import type { CartItem as CartItemType } from "@/lib/types";

interface CartItemProps {
  item: CartItemType;
  onUpdateQty: (productId: string, qty: number) => void;
  onRemove: (productId: string) => void;
}

export function CartItem({ item, onUpdateQty, onRemove }: CartItemProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="flex items-center gap-3 py-3 border-b border-line last:border-0"
    >
      <div className="w-14 h-14 rounded-xl bg-white overflow-hidden shrink-0 shadow-sm">
        {item.image ? (
          <Image
            src={item.image}
            alt={item.name}
            width={56}
            height={56}
            className="object-contain p-1"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-xl">
            🎁
          </div>
        )}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-brand-deep truncate">
          {item.name}
        </p>
        <p className="text-xs text-ink-soft mt-0.5">
          Rs. {(item.price * item.qty).toLocaleString()}
        </p>
      </div>
      <div className="flex items-center gap-1.5">
        <motion.button
          whileTap={{ scale: 0.85 }}
          onClick={() => onUpdateQty(item.productId, item.qty - 1)}
          className="w-7 h-7 rounded-full neu-button text-brand-deep text-sm font-bold flex items-center justify-center"
          aria-label={`Decrease quantity of ${item.name}`}
        >
          -
        </motion.button>
        <span className="text-sm font-bold w-5 text-center">{item.qty}</span>
        <motion.button
          whileTap={{ scale: 0.85 }}
          onClick={() => onUpdateQty(item.productId, item.qty + 1)}
          className="w-7 h-7 rounded-full neu-button text-brand-deep text-sm font-bold flex items-center justify-center"
          aria-label={`Increase quantity of ${item.name}`}
        >
          +
        </motion.button>
        <motion.button
          whileTap={{ scale: 0.85 }}
          onClick={() => onRemove(item.productId)}
          className="ml-1 w-7 h-7 rounded-full flex items-center justify-center text-red-400 hover:bg-red-50 hover:text-red-600 transition-colors"
          aria-label={`Remove ${item.name} from cart`}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" />
          </svg>
        </motion.button>
      </div>
    </motion.div>
  );
}
