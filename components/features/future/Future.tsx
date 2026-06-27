"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

interface FutureProps {
  heading: string;
  description: string;
  features?: Array<{
    label: string;
    text: string;
  }>;
}

export function Future({ heading, description, features = [] }: FutureProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0.85]);

  return (
    <section ref={containerRef} className="relative overflow-hidden py-24 md:py-32 lg:py-40">
      {/* Parallax background element */}
      <motion.div
        style={{ y }}
        className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-neutral-100/30 to-neutral-200/15 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[900px] px-6 lg:px-8">
        {/* Section Label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true, margin: "-50px" }}
          className="mb-10 md:mb-12"
        >
          <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-500">
            Future
          </span>
        </motion.div>

        {/* Heading */}
        <motion.h2
          style={{ opacity }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.32, 0.72, 0, 1] }}
          viewport={{ once: true }}
          className="mb-6 text-[clamp(40px,7vw,72px)] font-medium leading-[1.1] tracking-tight text-neutral-950 md:mb-8"
        >
          {heading}
        </motion.h2>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.32, 0.72, 0, 1] }}
          viewport={{ once: true }}
          className="mb-16 text-[clamp(16px,2vw,19px)] leading-[1.65] tracking-[0.01em] text-neutral-600 md:mb-20"
        >
          {description}
        </motion.p>

        {/* Features List */}
        {features.length > 0 && (
          <div className="space-y-10 md:space-y-12" role="list">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.6,
                  delay: Math.min(index * 0.08, 0.25),
                  ease: [0.32, 0.72, 0, 1],
                }}
                viewport={{ once: true, margin: "-60px" }}
                className="border-l-2 border-neutral-200 pl-6 md:pl-8"
                role="listitem"
              >
                <div className="mb-2 text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-500">
                  {feature.label}
                </div>
                <p className="text-[16px] leading-[1.7] tracking-[0.01em] text-neutral-700 md:text-[17px]">
                  {feature.text}
                </p>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
