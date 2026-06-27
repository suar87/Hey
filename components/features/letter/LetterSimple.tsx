"use client";

import { motion } from "framer-motion";

interface LetterSimpleProps {
  content: string;
  fromName?: string;
  date?: string;
  className?: string;
}

export function LetterSimple({
  content,
  fromName,
  date,
  className = "",
}: LetterSimpleProps) {
  return (
    <div className={`relative ${className}`}>
      {/* Paper Sheet */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.32, 0.72, 0, 1] }}
        className="relative bg-[#fffef9] px-12 py-16 shadow-[0_8px_32px_rgba(0,0,0,0.08),0_2px_8px_rgba(0,0,0,0.04)] md:px-16 md:py-20"
      >
        {/* Paper texture */}
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='200' height='200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='paper'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' /%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23paper)' opacity='0.08'/%3E%3C/svg%3E")`,
          }}
        />

        {/* Top lighting */}
        <div className="pointer-events-none absolute left-0 right-0 top-0 h-24 bg-gradient-to-b from-white/40 to-transparent" />

        {/* Letter Header */}
        {(fromName || date) && (
          <div className="mb-10 flex items-start justify-between border-b border-neutral-200/60 pb-6">
            {fromName && (
              <div className="text-[13px] font-medium tracking-[0.05em] text-neutral-800">
                {fromName}
              </div>
            )}
            {date && (
              <div className="text-[12px] tracking-[0.05em] text-neutral-500">
                {date}
              </div>
            )}
          </div>
        )}

        {/* Letter Content - Sacred, never modified */}
        <div
          className="relative"
          style={{
            fontSize: "17px",
            lineHeight: "1.8",
            letterSpacing: "0.01em",
            color: "#262626",
            fontFamily:
              'ui-serif, Georgia, Cambria, "Times New Roman", Times, serif',
          }}
        >
          {/* Preserve content exactly as supplied */}
          <div
            dangerouslySetInnerHTML={{ __html: content }}
            style={{
              whiteSpace: "pre-wrap",
            }}
          />
        </div>
      </motion.div>

      {/* Paper shadow */}
      <div className="absolute -bottom-2 left-4 right-4 h-4 bg-neutral-900/5 blur-xl" />
    </div>
  );
}
