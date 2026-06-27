"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

interface TimelineItem {
  year: string;
  title: string;
  description: string;
}

interface TimelineProps {
  items: TimelineItem[];
}

export function Timeline({ items }: TimelineProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="timeline-section" ref={containerRef} className="relative overflow-hidden py-24 md:py-32 lg:py-40">
      {/* Section transition gradient */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-neutral-50/90 to-transparent" aria-hidden="true" />

      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        {/* Section Label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true, margin: "-50px" }}
          className="mb-16 md:mb-20"
        >
          <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-500">
            Timeline
          </span>
        </motion.div>

        {/* Timeline Container */}
        <div className="relative" role="list">
          {/* Vertical Line */}
          <div className="absolute left-0 top-0 h-full w-[1px] bg-neutral-200 md:left-[200px]" aria-hidden="true">
            <motion.div
              style={{ height: lineHeight }}
              className="w-full origin-top bg-neutral-950"
            />
          </div>

          {/* Timeline Items */}
          <div className="space-y-20 md:space-y-28">
            {items.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.7,
                  delay: Math.min(index * 0.08, 0.3),
                  ease: [0.32, 0.72, 0, 1],
                }}
                viewport={{ once: true, margin: "-80px" }}
                className="relative grid grid-cols-1 gap-6 md:grid-cols-[200px_1fr] md:gap-12"
                role="listitem"
              >
                {/* Year */}
                <div className="relative flex items-start md:justify-end">
                  <time
                    className="text-[15px] font-medium tracking-tight text-neutral-950"
                    dateTime={item.year}
                  >
                    {item.year}
                  </time>
                  {/* Dot */}
                  <div className="absolute -left-[4px] top-[6px] h-[9px] w-[9px] rounded-full border-[2.5px] border-neutral-950 bg-neutral-50 md:left-auto md:-right-[205px]" aria-hidden="true" />
                </div>

                {/* Content */}
                <div className="pl-6 md:pl-0">
                  <h3 className="mb-2 text-[clamp(22px,3vw,28px)] font-medium leading-tight tracking-tight text-neutral-950 md:mb-3">
                    {item.title}
                  </h3>
                  <p className="max-w-[560px] text-[15px] leading-[1.7] tracking-[0.01em] text-neutral-600">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Section transition gradient */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-neutral-50/90 to-transparent" aria-hidden="true" />
    </section>
  );
}
