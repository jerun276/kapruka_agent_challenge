"use client";

import { motion } from "framer-motion";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";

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
        setTimeout(onComplete, 3000);
      }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-brand-soft/95 backdrop-blur-sm"
    >
      <div className="w-48 h-48">
        <DotLottieReact
          src="/Gift.lottie"
          autoplay
          loop={false}
        />
      </div>

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mt-6 text-brand-deep font-semibold text-lg"
      >
        Order Placed!
      </motion.p>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="text-ink-soft text-sm mt-1"
      >
        Your gift is on its way
      </motion.p>
    </motion.div>
  );
}
