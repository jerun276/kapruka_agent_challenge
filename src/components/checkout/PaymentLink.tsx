"use client";

import { motion } from "framer-motion";
import { Confetti } from "@/components/ui/Confetti";

interface PaymentLinkProps {
  url: string;
  total: number;
  orderId: string;
}

export function PaymentLink({ url, total, orderId }: PaymentLinkProps) {
  return (
    <>
      <Confetti />
      <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="mt-3 p-4 rounded-2xl bg-gradient-to-r from-brand to-brand-deep text-white"
    >
      <div className="flex items-center gap-2 mb-2">
        <span className="text-lg">🎉</span>
        <span className="text-sm font-semibold">Order Created!</span>
      </div>
      <p className="text-xs text-white/70 mb-3">
        Order #{orderId} — Rs. {total.toLocaleString()}
      </p>
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="block w-full py-3 bg-accent text-brand-deep text-center font-bold rounded-xl hover:scale-[1.02] active:scale-[0.98] transition-transform"
      >
        Pay Rs. {total.toLocaleString()} →
      </a>
    </motion.div>
    </>
  );
}
