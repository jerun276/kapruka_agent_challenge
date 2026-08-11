"use client";

import { motion } from "framer-motion";
import type { CustomerAddress } from "@/lib/types";

interface AddressPickerProps {
  addresses: CustomerAddress[];
  onSelect: (address: CustomerAddress) => void;
  onNewAddress: () => void;
}

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0 },
};

export function AddressPicker({ addresses, onSelect, onNewAddress }: AddressPickerProps) {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="mt-3 space-y-2"
    >
      <p className="text-xs font-semibold text-brand-deep mb-2 flex items-center gap-1.5">
        <span>📍</span> Where should I send this?
      </p>

      {addresses.map((addr, i) => (
        <motion.button
          key={`${addr.name}-${i}`}
          variants={cardVariants}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onSelect(addr)}
          className="w-full text-left p-3 rounded-xl bg-white border border-line hover:border-brand/30 hover:shadow-glass transition-all"
        >
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-brand-soft flex items-center justify-center shrink-0 mt-0.5">
              <span className="text-sm">👤</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-brand-deep">{addr.name}</p>
              <p className="text-xs text-ink-soft mt-0.5 truncate">{addr.address}, {addr.city}</p>
              <p className="text-xs text-ink-soft/70 mt-0.5">📞 {addr.phone}</p>
            </div>
            <div className="shrink-0 self-center">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-ink-soft/50">
                <path d="M9 18l6-6-6-6" />
              </svg>
            </div>
          </div>
        </motion.button>
      ))}

      <motion.button
        variants={cardVariants}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={onNewAddress}
        className="w-full text-left p-3 rounded-xl bg-white border border-dashed border-line hover:border-brand/30 transition-all"
      >
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-brand-soft flex items-center justify-center shrink-0">
            <span className="text-sm">✏️</span>
          </div>
          <p className="text-sm font-medium text-ink-soft">Use a new address</p>
        </div>
      </motion.button>
    </motion.div>
  );
}
