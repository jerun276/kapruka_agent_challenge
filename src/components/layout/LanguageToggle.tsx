"use client";

import { motion } from "framer-motion";
import type { Language } from "@/lib/types";

interface LanguageToggleProps {
  current: Language;
  onChange: (lang: Language) => void;
}

const languages: { value: Language; label: string }[] = [
  { value: "en", label: "EN" },
  { value: "si", label: "සි" },
  { value: "tanglish", label: "TG" },
  { value: "taminglish", label: "TM" },
];

export function LanguageToggle({ current, onChange }: LanguageToggleProps) {
  return (
    <div className="flex items-center gap-1 p-1 rounded-full bg-brand-soft shadow-neu-pressed">
      {languages.map((lang) => (
        <button
          key={lang.value}
          onClick={() => onChange(lang.value)}
          className="relative px-3 py-1.5 text-xs font-bold rounded-full transition-colors"
        >
          {current === lang.value && (
            <motion.div
              layoutId="lang-active"
              className="absolute inset-0 bg-brand rounded-full"
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
            />
          )}
          <span
            className={`relative z-10 ${
              current === lang.value ? "text-white" : "text-ink-soft"
            }`}
          >
            {lang.label}
          </span>
        </button>
      ))}
    </div>
  );
}
