"use client";

import { motion } from "framer-motion";

interface GiftWrapAnimationProps {
  onComplete: () => void;
}

export function GiftWrapAnimation({ onComplete }: GiftWrapAnimationProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onAnimationComplete={() => {
        setTimeout(onComplete, 2400);
      }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-brand-soft/95 backdrop-blur-sm"
    >
      <div className="relative w-32 h-32">
        {/* Box base */}
        <motion.div
          initial={{ scale: 0, rotate: -10 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.1 }}
          className="absolute inset-2 bottom-4 rounded-xl bg-accent shadow-lg"
        />

        {/* Box lid */}
        <motion.div
          initial={{ y: 0, rotateX: 0 }}
          animate={{ y: [-2, -20, -2, 0], rotateX: [0, -30, -30, 0] }}
          transition={{ duration: 1.2, delay: 0.5, ease: "easeInOut" }}
          className="absolute top-0 left-0 right-0 h-10 rounded-xl bg-accent shadow-md border-b-2 border-amber-400"
        />

        {/* Vertical ribbon */}
        <motion.div
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 0.4, delay: 1.2 }}
          className="absolute top-1 bottom-4 left-1/2 -translate-x-1/2 w-3 bg-brand rounded-sm origin-bottom"
        />

        {/* Horizontal ribbon */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.4, delay: 1.4 }}
          className="absolute top-1/2 -translate-y-1/2 left-2 right-2 h-3 bg-brand rounded-sm origin-left"
        />

        {/* Bow left */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 10, delay: 1.7 }}
          className="absolute top-2 left-1/2 -translate-x-[18px] w-5 h-7 rounded-full bg-brand rotate-[-30deg] origin-bottom-right"
        />

        {/* Bow right */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 10, delay: 1.7 }}
          className="absolute top-2 left-1/2 translate-x-[2px] w-5 h-7 rounded-full bg-brand rotate-[30deg] origin-bottom-left"
        />

        {/* Bow center */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 400, damping: 12, delay: 1.8 }}
          className="absolute top-4 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-brand-deep"
        />

        {/* Sparkles */}
        {[
          { x: -20, y: -15, delay: 2.0 },
          { x: 25, y: -10, delay: 2.1 },
          { x: -15, y: 20, delay: 2.15 },
          { x: 22, y: 18, delay: 2.2 },
        ].map((sparkle, i) => (
          <motion.span
            key={i}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: [0, 1.2, 0], opacity: [0, 1, 0] }}
            transition={{ duration: 0.6, delay: sparkle.delay }}
            className="absolute top-1/2 left-1/2 text-lg"
            style={{ transform: `translate(${sparkle.x}px, ${sparkle.y}px)` }}
          >
            ✨
          </motion.span>
        ))}
      </div>

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.9 }}
        className="mt-6 text-brand-deep font-semibold text-lg"
      >
        Wrapping your gift...
      </motion.p>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.1 }}
        className="text-ink-soft text-sm mt-1"
      >
        Almost ready!
      </motion.p>
    </motion.div>
  );
}
