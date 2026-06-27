"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useLenis } from "@/components/providers/SmoothScrollProvider";

interface LetterProps {
  content: string;
  fromName?: string;
  date?: string;
  isOpen: boolean;
  onClose: () => void;
}

export function Letter({ content, fromName, date, isOpen, onClose }: LetterProps) {
  const { lenis } = useLenis();
  const [isClosing, setIsClosing] = useState(false);

  // Parse content into parts
  const lines = content.split('\n').filter(line => line.trim());
  const greeting = lines[0] || "Hey ______,";
  const bodyParagraphs = lines.slice(1, -1).filter(p => p.trim());
  const signature = lines[lines.length - 1] || "Signature";

  // Manage Lenis state and body scroll lock
  useEffect(() => {
    if (isOpen) {
      // Disable Lenis smooth scroll
      if (lenis) {
        lenis.stop();
      }
      // Lock body scroll
      document.body.style.overflow = 'hidden';
    } else {
      // Re-enable Lenis smooth scroll
      if (lenis) {
        lenis.start();
      }
      // Restore body scroll
      document.body.style.overflow = '';
    }

    return () => {
      if (lenis) {
        lenis.start();
      }
      document.body.style.overflow = '';
    };
  }, [isOpen, lenis]);

  const handleContinue = () => {
    setIsClosing(true);
    
    // Wait for fade out animation
    setTimeout(() => {
      onClose();
      setIsClosing(false);
      
      // Wait a bit longer for modal to fully close, then scroll to Gallery
      setTimeout(() => {
        const gallerySection = document.querySelector('#gallery-section') as HTMLElement;
        if (gallerySection && lenis) {
          // Use Lenis for smooth scroll
          lenis.scrollTo(gallerySection, {
            offset: 0,
            duration: 1.6,
            easing: (t: number) => t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2,
          });
        }
      }, 50);
    }, 200);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Modal Overlay - fades in smoothly */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: isClosing ? 0 : 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="fixed inset-0 z-50 bg-black/40 backdrop-blur-md"
            onClick={handleContinue}
            aria-hidden="true"
          />

          {/* Modal Content - centered letter with scroll */}
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ 
                opacity: isClosing ? 0 : 1, 
                scale: isClosing ? 0.98 : 1 
              }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.22, 0.61, 0.36, 1] }}
              className="relative max-h-[90vh] w-full max-w-[900px] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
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

                  {/* Continue Button - storybook style */}
                  <div className="flex justify-center pt-8">
                    <button
                      onClick={handleContinue}
                      className="group relative inline-flex items-center gap-3 border border-[#353535] bg-transparent px-7 py-[15px] text-[13px] font-medium uppercase tracking-[0.1em] text-[#353535] transition-all duration-300 hover:bg-[#353535] hover:text-[#f5f1e8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#353535] focus-visible:ring-offset-2 md:px-8 md:py-4"
                      aria-label="Continue to memories"
                    >
                      <span>Continue</span>
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="transition-transform duration-300 group-hover:translate-x-1"
                        aria-hidden="true"
                      >
                        <path d="M1 8h14M9 2l6 6-6 6" />
                      </svg>
                    </button>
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
        </>
      )}
    </AnimatePresence>
  );
}
