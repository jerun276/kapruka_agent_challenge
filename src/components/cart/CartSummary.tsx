"use client";

import { motion, AnimatePresence } from "framer-motion";
import { CartItem } from "./CartItem";
import { useCart } from "@/hooks/useCart";

interface CartSummaryProps {
  open: boolean;
  onClose: () => void;
}

export function CartSummary({ open, onClose }: CartSummaryProps) {
  const { items, total, removeItem, updateQty } = useCart();

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/20 z-40"
            onClick={onClose}
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed right-0 top-0 h-full w-[320px] max-w-[85vw] bg-brand-soft shadow-glass z-50 flex flex-col"
          >
            <div className="flex items-center justify-between px-4 py-4 border-b border-line">
              <h2 className="text-lg font-bold text-brand-deep">Your Cart</h2>
              <button
                onClick={onClose}
                className="text-ink-soft hover:text-ink text-xl"
                aria-label="Close cart"
              >
                {"✕"}
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-2">
              {items.length === 0 ? (
                <p className="text-center text-ink-soft py-8 text-sm">
                  Your cart is empty. Let Kapru help you find something!
                </p>
              ) : (
                items.map((item) => (
                  <CartItem
                    key={item.productId}
                    item={item}
                    onUpdateQty={updateQty}
                    onRemove={removeItem}
                  />
                ))
              )}
            </div>

            {items.length > 0 && (
              <div className="px-4 py-4 border-t border-line">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-sm text-ink-soft">Total</span>
                  <span className="text-lg font-bold text-brand-deep">
                    Rs. {total.toLocaleString()}
                  </span>
                </div>
                <p className="text-xs text-ink-soft text-center">
                  Tell Kapru you&apos;re ready to checkout!
                </p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
