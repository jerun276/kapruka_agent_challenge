"use client";

import { motion, AnimatePresence } from "framer-motion";
import { CartItem } from "./CartItem";
import { BudgetBar } from "./BudgetBar";
import { useCart } from "@/hooks/useCart";

interface CartSummaryProps {
  open: boolean;
  onClose: () => void;
}

export function CartSummary({ open, onClose }: CartSummaryProps) {
  const { items, total, budget, removeItem, updateQty } = useCart();

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40"
            onClick={onClose}
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed right-0 top-0 h-full w-[340px] max-w-[85vw] bg-brand-soft z-50 flex flex-col shadow-2xl"
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-line">
              <div className="flex items-center gap-2">
                <span className="text-xl">🛒</span>
                <h2 className="text-lg font-bold text-brand-deep">Your Cart</h2>
                {items.length > 0 && (
                  <span className="ml-1 w-5 h-5 flex items-center justify-center bg-accent text-brand-deep text-[10px] font-bold rounded-full">
                    {items.reduce((s, i) => s + i.qty, 0)}
                  </span>
                )}
              </div>
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={onClose}
                className="w-8 h-8 rounded-full neu-button flex items-center justify-center text-ink-soft hover:text-ink"
                aria-label="Close cart"
              >
                ✕
              </motion.button>
            </div>

            {budget && (
              <BudgetBar budget={budget} spent={total} />
            )}

            <div className="flex-1 overflow-y-auto px-5 py-3">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center py-12">
                  <span className="text-5xl mb-4">🎁</span>
                  <p className="text-sm font-medium text-brand-deep">Your cart is empty</p>
                  <p className="text-xs text-ink-soft mt-1">Ask Kapru to find you something special!</p>
                </div>
              ) : (
                <AnimatePresence>
                  {items.map((item) => (
                    <CartItem
                      key={item.productId}
                      item={item}
                      onUpdateQty={updateQty}
                      onRemove={removeItem}
                    />
                  ))}
                </AnimatePresence>
              )}
            </div>

            {items.length > 0 && (
              <div className="px-5 py-4 border-t border-line bg-white/50">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-sm text-ink-soft">Subtotal</span>
                  <span className="text-xl font-bold text-brand-deep">
                    Rs. {total.toLocaleString()}
                  </span>
                </div>
                <div className="neu-card px-4 py-3 text-center">
                  <p className="text-xs text-ink-soft">
                    💬 Tell Kapru &ldquo;I want to checkout&rdquo; to proceed!
                  </p>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
