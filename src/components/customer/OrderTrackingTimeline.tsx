"use client";

import { motion } from "framer-motion";
import type { OrderTracking } from "@/lib/types";

interface OrderTrackingTimelineProps {
  tracking: OrderTracking;
}

function StepIcon({ status }: { status: "completed" | "current" | "upcoming" }) {
  if (status === "completed") {
    return (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="20 6 9 17 4 12" />
      </svg>
    );
  }
  if (status === "current") {
    return (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
    );
  }
  return null;
}

const stepVariants = {
  hidden: { opacity: 0, x: -12 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { delay: i * 0.15, duration: 0.35, ease: [0.25, 0.1, 0.25, 1] as const },
  }),
};

export function OrderTrackingTimeline({ tracking }: OrderTrackingTimelineProps) {
  const allDone = tracking.steps.every((s) => s.status === "completed");

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="mt-3 rounded-2xl border border-line bg-surface overflow-hidden"
    >
      <div className="flex items-center justify-between px-4 py-3 border-b border-line">
        <span className="text-xs font-mono text-ink-soft">{tracking.ref}</span>
        {tracking.eta && (
          <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
            allDone
              ? "bg-emerald-100 text-emerald-700"
              : "bg-blue-100 text-blue-700"
          }`}>
            {tracking.eta}
          </span>
        )}
      </div>

      <div className="px-4 py-4">
        <div className="flex flex-col">
          {tracking.steps.map((step, i) => {
            const isLast = i === tracking.steps.length - 1;

            return (
              <motion.div
                key={i}
                custom={i}
                variants={stepVariants}
                initial="hidden"
                animate="visible"
                className="flex gap-3"
              >
                {/* Indicator column */}
                <div className="flex flex-col items-center">
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold shrink-0 ${
                      step.status === "completed"
                        ? "bg-emerald-500 text-white"
                        : step.status === "current"
                        ? "bg-blue-500 text-white ring-4 ring-blue-500/20 animate-pulse"
                        : "bg-line text-ink-soft"
                    }`}
                  >
                    <StepIcon status={step.status} />
                    {step.status === "upcoming" && (
                      <span>{i + 1}</span>
                    )}
                  </div>

                  {!isLast && (
                    <div
                      className={`w-0.5 flex-1 my-1 min-h-5 ${
                        step.status === "completed"
                          ? "bg-emerald-500"
                          : "bg-line border-l border-dashed border-line"
                      }`}
                    />
                  )}
                </div>

                {/* Content column */}
                <div className={`pt-1 ${!isLast ? "pb-4" : "pb-0"}`}>
                  <p className={`text-sm font-semibold ${
                    step.status === "upcoming" ? "text-ink-soft" : "text-ink"
                  }`}>
                    {step.label}
                  </p>
                  {step.time && (
                    <p className="text-[11px] text-ink-soft mt-0.5">{step.time}</p>
                  )}
                  {step.detail && (
                    <span className="inline-block mt-1.5 text-[11px] text-ink-soft bg-brand-soft px-2.5 py-1 rounded-lg">
                      {step.detail}
                    </span>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
