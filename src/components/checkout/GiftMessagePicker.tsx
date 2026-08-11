"use client";

import { motion } from "framer-motion";

interface GiftMessagePickerProps {
  messages: { emoji: string; text: string }[];
  onSelect: (text: string) => void;
}

const cardVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.3, ease: [0.25, 0.1, 0.25, 1] as const },
  }),
};

export function GiftMessagePicker({ messages, onSelect }: GiftMessagePickerProps) {
  return (
    <div className="mt-3 space-y-2">
      <p className="text-[11px] font-medium text-ink-soft uppercase tracking-wide">Pick a message or type your own</p>
      <div className="grid gap-2">
        {messages.map((msg, i) => (
          <motion.button
            key={i}
            custom={i}
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            whileTap={{ scale: 0.97 }}
            onClick={() => onSelect(msg.text)}
            className="flex items-start gap-2.5 px-3.5 py-2.5 rounded-xl border border-line bg-surface hover:border-brand/40 hover:bg-brand-soft/50 transition-colors text-left"
          >
            <span className="text-lg shrink-0 mt-0.5">{msg.emoji}</span>
            <span className="text-sm text-ink leading-snug">{msg.text}</span>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
