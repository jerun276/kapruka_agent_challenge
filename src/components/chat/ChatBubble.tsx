"use client";

import { motion } from "framer-motion";

interface ChatBubbleProps {
  content: string;
  children?: React.ReactNode;
}

export function ChatBubble({ content, children }: ChatBubbleProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="flex gap-3 max-w-[85%]"
    >
      <div className="w-8 h-8 rounded-full bg-brand flex items-center justify-center flex-shrink-0">
        <span className="text-accent text-xs font-bold">K</span>
      </div>
      <div className="neu-card px-4 py-3 text-sm text-ink leading-relaxed">
        <p className="whitespace-pre-wrap">{content}</p>
        {children}
      </div>
    </motion.div>
  );
}
