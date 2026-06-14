"use client";

import { motion } from "framer-motion";

interface UserBubbleProps {
  content: string;
}

export function UserBubble({ content }: UserBubbleProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className="flex justify-end"
    >
      <div className="max-w-[75%] bg-brand text-white px-4 py-3 rounded-2xl rounded-br-md text-sm leading-relaxed">
        <p className="whitespace-pre-wrap">{content}</p>
      </div>
    </motion.div>
  );
}
