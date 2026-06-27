"use client";

import { motion } from "framer-motion";
import Image from "next/image";

interface GalleryItem {
  src: string;
  alt: string;
  date: string;
  title: string;
  caption: string;
}

interface GalleryProps {
  items: GalleryItem[];
}

export function Gallery({ items }: GalleryProps) {
  return (
    <section id="gallery-section" data-section="gallery" className="relative py-24 md:py-32 lg:py-40">
      {/* Section transition */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-neutral-50/90 to-transparent" aria-hidden="true" />

      <div className="mx-auto max-w-[1400px] px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true, margin: "-50px" }}
          className="mb-16 md:mb-20"
        >
          <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-500">
            Our Memories
          </span>
          <p className="mt-3 max-w-[560px] text-[15px] leading-[1.7] tracking-[0.01em] text-neutral-600">
            The little moments that quietly became my favorite memories.
          </p>
        </motion.div>

        {/* Memory Album - One at a time */}
        <div className="space-y-32 md:space-y-40 lg:space-y-48">
          {items.map((item, index) => (
            <motion.figure
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: Math.min(index * 0.04, 0.2),
                ease: [0.32, 0.72, 0, 1],
              }}
              viewport={{ once: true, margin: "-80px" }}
              className="group relative"
            >
              {/* Image Container */}
              <div className="relative aspect-[4/3] overflow-hidden bg-neutral-100">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 1200px"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                  priority={index === 0}
                />

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-neutral-950/0 transition-all duration-300 group-hover:bg-neutral-950/[0.03]" />
              </div>

              {/* Memory Details */}
              <div className="mt-8 md:mt-10">
                {/* Date */}
                <time className="text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-500">
                  {item.date}
                </time>

                {/* Title */}
                <h3 className="mt-3 text-[clamp(22px,3vw,28px)] font-medium leading-tight tracking-tight text-neutral-950">
                  {item.title}
                </h3>

                {/* Caption */}
                <p className="mt-4 max-w-[560px] text-[15px] leading-[1.7] tracking-[0.01em] text-neutral-600">
                  {item.caption}
                </p>
              </div>
            </motion.figure>
          ))}
        </div>
      </div>

      {/* Section transition */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-neutral-50/90 to-transparent" aria-hidden="true" />
    </section>
  );
}
