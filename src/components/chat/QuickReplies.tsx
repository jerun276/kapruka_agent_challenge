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
      className="flex gap-2 overflow-x-auto scrollbar-hide px-4 py-2"
    >
      {options.map((option) => (
        <button
          key={option}
          onClick={() => onSelect(option)}
          className="flex-shrink-0 neu-button px-4 py-2 rounded-full text-sm font-medium text-brand-deep hover:bg-accent hover:text-brand-deep transition-colors"
        >
          {option}
        </button>
      ))}
    </motion.div>
  );
}
