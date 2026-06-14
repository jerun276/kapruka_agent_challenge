"use client";

import Image from "next/image";
import type { CartItem as CartItemType } from "@/lib/types";

interface CartItemProps {
  item: CartItemType;
  onUpdateQty: (productId: string, qty: number) => void;
  onRemove: (productId: string) => void;
}

export function CartItem({ item, onUpdateQty, onRemove }: CartItemProps) {
  return (
    <div className="flex items-center gap-3 py-3 border-b border-line last:border-0">
      <div className="w-12 h-12 rounded-lg bg-white overflow-hidden flex-shrink-0">
        {item.image ? (
          <Image
            src={item.image}
            alt={item.name}
            width={48}
            height={48}
            className="object-contain"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-xl">
            {"🎁"}
          </div>
        )}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-brand-deep truncate">
          {item.name}
        </p>
        <p className="text-xs text-ink-soft">
          Rs. {item.price.toLocaleString()} x {item.qty}
        </p>
      </div>
      <div className="flex items-center gap-2">
        <button
          onClick={() => onUpdateQty(item.productId, item.qty - 1)}
          className="w-6 h-6 rounded-full bg-brand-soft text-brand-deep text-sm font-bold flex items-center justify-center"
          aria-label={`Decrease quantity of ${item.name}`}
        >
          -
        </button>
        <span className="text-sm font-bold w-4 text-center">{item.qty}</span>
        <button
          onClick={() => onUpdateQty(item.productId, item.qty + 1)}
          className="w-6 h-6 rounded-full bg-brand-soft text-brand-deep text-sm font-bold flex items-center justify-center"
          aria-label={`Increase quantity of ${item.name}`}
        >
          +
        </button>
        <button
          onClick={() => onRemove(item.productId)}
          className="ml-1 text-red-400 hover:text-red-600 text-xs"
          aria-label={`Remove ${item.name} from cart`}
        >
          {"✕"}
        </button>
      </div>
    </div>
  );
}
