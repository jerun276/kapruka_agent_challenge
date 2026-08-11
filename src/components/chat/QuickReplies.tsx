"use client";

import { motion } from "framer-motion";

interface QuickRepliesProps {
  options: string[];
  onSelect: (option: string) => void;
}

export function QuickReplies({ options, onSelect }: QuickRepliesProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex gap-2 overflow-x-auto scrollbar-hide px-4 py-2 bg-transparent"
    >
      {options.map((option, i) => (
        <motion.button
          key={option}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: i * 0.05, type: "spring", stiffness: 400, damping: 25 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.93 }}
          onClick={() => onSelect(option)}
          className="shrink-0 px-4 py-2 rounded-full text-sm font-medium text-brand-deep border border-line hover:bg-accent hover:border-accent hover:text-brand-deep transition-colors"
        >
          {option}
        </motion.button>
      ))}
    </motion.div>
  );
}
