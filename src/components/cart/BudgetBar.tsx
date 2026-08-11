"use client";

import { motion } from "framer-motion";

interface BudgetBarProps {
  budget: number;
  spent: number;
}

export function BudgetBar({ budget, spent }: BudgetBarProps) {
  const percentage = Math.min((spent / budget) * 100, 100);
  const remaining = Math.max(budget - spent, 0);
  const isOver = spent > budget;
  const isNear = percentage >= 80 && !isOver;

  const barColor = isOver
    ? "bg-red-500"
    : isNear
    ? "bg-amber-500"
    : "bg-emerald-500";

  const textColor = isOver
    ? "text-red-600"
    : isNear
    ? "text-amber-600"
    : "text-emerald-600";

  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      className="px-5 py-3 border-b border-line"
    >
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-xs font-medium text-ink-soft">Budget</span>
        <span className={`text-xs font-bold ${textColor}`}>
          {isOver
            ? `Rs. ${(spent - budget).toLocaleString()} over`
            : `Rs. ${remaining.toLocaleString()} left`}
        </span>
      </div>
      <div className="h-2 rounded-full bg-line overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
          className={`h-full rounded-full ${barColor}`}
        />
      </div>
      <div className="flex justify-between mt-1">
        <span className="text-[10px] text-ink-soft">
          Rs. {spent.toLocaleString()}
        </span>
        <span className="text-[10px] text-ink-soft">
          Rs. {budget.toLocaleString()}
        </span>
      </div>
    </motion.div>
  );
}
