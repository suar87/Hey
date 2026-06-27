"use client";

import { motion } from "framer-motion";

interface EndingProps {
  heading: string;
  subheading?: string;
}

export function Ending({
  heading,
  subheading,
}: EndingProps) {
  return (
    <section id="ending-section" className="relative overflow-hidden py-32 md:py-40 lg:py-48">
      {/* Centered content */}
      <div className="mx-auto max-w-[800px] px-6 text-center lg:px-8">
        {/* Subheading */}
        {subheading && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mb-6 md:mb-8"
          >
            <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-500">
              {subheading}
            </span>
          </motion.div>
        )}

        {/* Main Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.32, 0.72, 0, 1] }}
          viewport={{ once: true }}
          className="text-[clamp(44px,8vw,88px)] font-medium leading-[1.1] tracking-tight text-neutral-950"
        >
          {heading}
        </motion.h2>
      </div>

      {/* Decorative background */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          whileInView={{ opacity: 0.35, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.32, 0.72, 0, 1] }}
          viewport={{ once: true }}
          className="absolute left-1/2 top-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-neutral-100 to-transparent blur-3xl"
        />
      </div>
    </section>
  );
}
