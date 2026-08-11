"use client";

import { motion } from "framer-motion";
import type { OrderHistoryItem } from "@/lib/types";

interface OrderHistoryCardProps {
  order: OrderHistoryItem;
  onTrack: (ref: string) => void;
  onReorder: (order: OrderHistoryItem) => void;
}

function StatusDot({ status }: { status: string }) {
  const colors: Record<string, string> = {
    Delivered: "bg-emerald-500",
    "In Transit": "bg-blue-500",
    Processing: "bg-amber-500",
    Cancelled: "bg-red-500",
  };

  const textColors: Record<string, string> = {
    Delivered: "text-emerald-700",
    "In Transit": "text-blue-700",
    Processing: "text-amber-700",
    Cancelled: "text-red-700",
  };

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-line text-[11px] font-semibold ${textColors[status] || "text-gray-700"}`}>
      <span className={`w-2 h-2 rounded-full ${colors[status] || "bg-gray-400"}`} />
      {status}
    </span>
  );
}

export function OrderHistoryCard({ order, onTrack, onReorder }: OrderHistoryCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl bg-white border border-line overflow-hidden"
    >
      {/* Main content area */}
      <div className="p-4">
        <div className="flex gap-3">
          {/* Package icon */}
          <div className="w-12 h-12 rounded-xl bg-brand-soft flex items-center justify-center shrink-0">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-brand">
              <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
              <path d="m3.3 7 8.7 5 8.7-5" />
              <path d="M12 22V12" />
            </svg>
          </div>

          {/* Order details */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="text-sm font-semibold text-brand-deep truncate">{order.items}</p>
                <p className="text-[11px] text-ink-soft mt-0.5">Order #{order.ref}</p>
                <p className="text-[11px] text-ink-soft">{order.date}</p>
              </div>
              <StatusDot status={order.status} />
            </div>

            <div className="flex items-center justify-between mt-2.5">
              <p className="text-xs text-ink-soft">
                Delivered to <span className="font-semibold text-ink">{order.recipient}</span>
              </p>
              <p className="text-sm font-bold text-brand-deep">
                Rs. {order.total.toLocaleString()} <span className="text-[10px] font-normal text-ink-soft">LKR</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="flex items-center border-t border-line px-4 py-2.5 bg-brand-soft/30">
        <div className="flex items-center gap-4 flex-1">
          <div className="flex items-center gap-1.5">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-ink-soft">
              <rect x="3" y="4" width="18" height="18" rx="2" />
              <path d="M16 2v4M8 2v4M3 10h18" />
            </svg>
            <span className="text-[10px] text-ink-soft">Ordered on <span className="font-semibold text-ink">{order.date}</span></span>
          </div>
          <div className="flex items-center gap-1.5">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-ink-soft">
              <path d="M4 19V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v14" />
              <path d="M4 19h16" />
              <path d="M12 3v9" />
            </svg>
            <span className="text-[10px] text-ink-soft font-mono">{order.ref}</span>
          </div>
        </div>

        <div className="flex gap-2">
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => onTrack(order.ref)}
            className="px-3.5 py-1.5 text-[11px] font-bold text-brand-deep bg-accent rounded-lg hover:bg-accent-hover transition-colors"
          >
            Track Package
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => onReorder(order)}
            className="px-3.5 py-1.5 text-[11px] font-bold text-brand-deep border border-line rounded-lg hover:bg-brand-soft transition-colors"
          >
            Buy Again
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
