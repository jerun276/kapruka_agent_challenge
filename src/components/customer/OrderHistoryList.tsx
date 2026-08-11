"use client";

import { motion } from "framer-motion";
import { OrderHistoryCard } from "./OrderHistoryCard";
import type { OrderHistoryItem } from "@/lib/types";

interface OrderHistoryListProps {
  orders: OrderHistoryItem[];
  onTrack: (ref: string) => void;
  onReorder: (order: OrderHistoryItem) => void;
}

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

export function OrderHistoryList({ orders, onTrack, onReorder }: OrderHistoryListProps) {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="mt-3 space-y-2"
    >
      <p className="text-xs font-semibold text-brand-deep mb-2 flex items-center gap-1.5">
        <span>📦</span> Your Recent Orders
      </p>

      <div className="space-y-2 max-h-[320px] overflow-y-auto scrollbar-hide">
        {orders.map((order) => (
          <OrderHistoryCard
            key={order.ref}
            order={order}
            onTrack={onTrack}
            onReorder={onReorder}
          />
        ))}
      </div>
    </motion.div>
  );
}
