"use client";

import { motion } from "framer-motion";

interface LetterProps {
  content: string;
  fromName?: string;
  date?: string;
}

export function Letter({ content, fromName, date }: LetterProps) {
  // Parse content into parts
  const lines = content.split('\n').filter(line => line.trim());
  const greeting = lines[0] || "Hey ______,";
  const bodyParagraphs = lines.slice(1, -1).filter(p => p.trim());
  const signature = lines[lines.length - 1] || "Signature";

  return (
    <section 
      id="letter-section" 
      data-section="letter" 
      className="relative py-24 md:py-32 lg:py-40"
    >
      {/* Section transition */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-neutral-50/90 to-transparent" aria-hidden="true" />

      <div className="mx-auto max-w-[1400px] px-6 lg:px-8">
        {/* Centered Letter Paper */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.32, 0.72, 0, 1] }}
          viewport={{ once: true, margin: "-100px" }}
          className="mx-auto w-full max-w-[900px]"
        >
          {/* Premium Stationery Paper */}
          <div className="relative bg-[#f5f1e8] px-10 py-12 shadow-[0_20px_60px_rgba(100,80,60,0.25),0_8px_24px_rgba(100,80,60,0.15),0_3px_10px_rgba(100,80,60,0.1)] md:px-16 md:py-16 lg:px-24 lg:py-20">
            {/* Paper texture - subtle grain */}
            <div
              className="pointer-events-none absolute inset-0 opacity-[0.08]"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='200' height='200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='paper'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' seed='2'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23paper)' opacity='0.5'/%3E%3C/svg%3E")`,
                mixBlendMode: 'multiply',
              }}
              aria-hidden="true"
            />

            {/* Paper fibers - very subtle */}
            <div
              className="pointer-events-none absolute inset-0 opacity-[0.04]"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='fibers'%3E%3CfeTurbulance type='fractalNoise' baseFrequency='2.8' numOctaves='2' seed='7'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23fibers)' opacity='0.4'/%3E%3C/svg%3E")`,
                mixBlendMode: 'overlay',
              }}
              aria-hidden="true"
            />

            {/* Natural paper edges */}
            <div 
              className="pointer-events-none absolute inset-0 border border-[#e0d5c0]/30" 
              style={{ borderRadius: '0.5px' }}
              aria-hidden="true" 
            />

            {/* Subtle inner shadow for depth */}
            <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0.5px_1px_rgba(120,100,80,0.03)]" aria-hidden="true" />

            {/* Letter Content */}
            <div className="relative space-y-12">
              {/* Greeting - Handwritten */}
              <div
                style={{
                  fontFamily: "'Brush Script MT', 'Segoe Script', cursive",
                  fontSize: "clamp(22px, 2.6vw, 28px)",
                  color: "#353535",
                  letterSpacing: "0.005em",
                  lineHeight: "1.4",
                }}
              >
                {greeting}
              </div>

              {/* Body Paragraphs - Classic serif */}
              <div className="space-y-12">
                {bodyParagraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    style={{
                      fontFamily: "'Baskerville', 'Georgia', 'Times New Roman', serif",
                      fontSize: "clamp(16px, 1.9vw, 18px)",
                      lineHeight: "1.85",
                      color: "#2a2a2a",
                      letterSpacing: "0.008em",
                    }}
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              {/* Signature - Handwritten */}
              <div
                className="pt-8 text-right"
                style={{
                  fontFamily: "'Brush Script MT', 'Segoe Script', cursive",
                  fontSize: "clamp(20px, 2.4vw, 24px)",
                  color: "#353535",
                  letterSpacing: "0.005em",
                }}
              >
                {signature}
              </div>
            </div>
          </div>

          {/* Paper shadow - soft and elevated */}
          <div 
            className="pointer-events-none absolute -bottom-4 left-12 right-12 h-8 blur-2xl" 
            style={{ background: 'rgba(100, 80, 60, 0.15)' }}
            aria-hidden="true" 
          />
        </motion.div>
      </div>

      {/* Section transition */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-neutral-50/90 to-transparent" aria-hidden="true" />
    </section>
  );
}
