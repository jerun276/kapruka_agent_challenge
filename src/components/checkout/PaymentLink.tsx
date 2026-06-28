"use client";

import { motion } from "framer-motion";

interface PaymentLinkProps {
  url: string;
  total: number;
  orderId: string;
}

export function PaymentLink({ url, total, orderId }: PaymentLinkProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="mt-4 overflow-hidden rounded-2xl bg-linear-to-br from-brand via-brand-deep to-brand shadow-glass"
    >
      <div className="p-5 text-white">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center">
            <span className="text-xl">🎉</span>
          </div>
          <div>
            <p className="text-sm font-bold">Order Confirmed!</p>
            <p className="text-xs text-white/60">#{orderId}</p>
          </div>
        </div>

        <div className="flex items-baseline justify-between mb-4 px-3 py-2 rounded-xl bg-white/10">
          <span className="text-xs text-white/70">Total</span>
          <span className="text-lg font-bold">Rs. {total.toLocaleString()}</span>
        </div>

        <motion.a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          className="block w-full py-3.5 bg-accent text-brand-deep text-center font-bold rounded-xl shadow-sm"
        >
          Complete Payment →
        </motion.a>
      </div>
    </motion.div>
  );
}
