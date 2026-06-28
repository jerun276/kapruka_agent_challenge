"use client";

import { ProductCard } from "./ProductCard";
import type { Product } from "@/lib/types";

interface ProductCarouselProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
  onView?: (product: Product) => void;
}

export function ProductCarousel({
  products,
  onAddToCart,
  onView,
}: ProductCarouselProps) {
  return (
    <div className="flex gap-3 overflow-x-auto scrollbar-hide py-2 px-1">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAdd={onAddToCart}
          onView={onView}
        />
      ))}
    </div>
  );
}
