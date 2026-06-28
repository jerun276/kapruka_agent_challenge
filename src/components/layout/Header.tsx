"use client";

import Image from "next/image";

interface HeaderProps {
  cartCount: number;
  onCartClick: () => void;
}

export function Header({ cartCount, onCartClick }: HeaderProps) {
  return (
    <header className="flex items-center justify-between px-4 py-3 border-b border-line bg-white/80 backdrop-blur-sm">
      <div className="flex items-center gap-2">
        <Image src="/favicon-96x96.png" alt="Kapru" width={32} height={32} />
        <Image
          src="/kapruka_logo_word.webp"
          alt="Kapruka"
          width={100}
          height={28}
          className="h-7 w-auto"
        />
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={onCartClick}
          className="relative neu-button p-2.5 rounded-full"
          aria-label="View cart"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="text-brand"
          >
            <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
            <line x1="3" y1="6" x2="21" y2="6" />
            <path d="M16 10a4 4 0 01-8 0" />
          </svg>
          {cartCount > 0 && (
            <span className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center bg-accent text-brand-deep text-[10px] font-bold rounded-full">
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
