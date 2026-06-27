"use client";

import { ReactNode, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface EnvelopeProps {
  children?: ReactNode;
  isOpen?: boolean;
  onToggle?: () => void;
}

export function Envelope({ children, isOpen: controlledIsOpen, onToggle }: EnvelopeProps) {
  const [internalIsOpen, setInternalIsOpen] = useState(false);
  
  const isOpen = controlledIsOpen !== undefined ? controlledIsOpen : internalIsOpen;
  
  const handleToggle = () => {
    if (onToggle) {
      onToggle();
    } else {
      setInternalIsOpen(!internalIsOpen);
    }
  };

  return (
    <div className="relative">
      {/* Envelope Body */}
      <motion.button
        onClick={handleToggle}
        className="group relative block pointer-events-none"
        transition={{ duration: 0.4, ease: [0.32, 0.72, 0, 1] }}
      >
        {/* Main envelope rectangle */}
        <div className="relative h-[378px] w-[540px] overflow-hidden bg-[#f5f1e8] shadow-[0_4px_24px_rgba(100,80,60,0.12),0_2px_8px_rgba(100,80,60,0.08),0_1px_3px_rgba(100,80,60,0.06)]">
          {/* Warm paper texture overlay */}
          <div
            className="absolute inset-0 opacity-[0.15]"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='200' height='200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='paper'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='5' seed='2'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23paper)' opacity='0.4'/%3E%3C/svg%3E")`,
              mixBlendMode: 'multiply',
            }}
          />

          {/* Subtle paper fibers */}
          <div
            className="absolute inset-0 opacity-[0.08]"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='fibers'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='2.5' numOctaves='3' seed='5'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23fibers)' opacity='0.3'/%3E%3C/svg%3E")`,
              mixBlendMode: 'overlay',
            }}
          />

          {/* Warm paper edge */}
          <div className="absolute inset-0 border border-[#e0d5c0]/40" />

          {/* Subtle inner shadows for depth */}
          <div className="absolute inset-0 shadow-[inset_0_1px_2px_rgba(120,100,80,0.06),inset_0_-1px_2px_rgba(120,100,80,0.04)]" />

          {/* Envelope Flap - Top */}
          <motion.div
            className="absolute left-0 right-0 top-0 origin-top"
            initial={false}
            animate={{
              rotateX: isOpen ? -180 : 0,
              z: isOpen ? 20 : 0,
            }}
            transition={{
              duration: 1.2,
              ease: [0.22, 0.61, 0.36, 1],
              delay: isOpen ? 1 : 0, // Flap opens after seal breaks
            }}
            style={{
              transformStyle: "preserve-3d",
              perspective: 1000,
            }}
          >
            {/* Flap front face */}
            <svg
              width="540"
              height="189"
              viewBox="0 0 540 189"
              className="drop-shadow-[0_6px_16px_rgba(100,80,60,0.15)]"
              style={{ backfaceVisibility: "hidden" }}
            >
              <defs>
                {/* Paper texture pattern */}
                <filter id="flapTexture">
                  <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="4" seed="3" />
                  <feColorMatrix type="saturate" values="0" />
                </filter>
                <pattern id="paperPattern" x="0" y="0" width="200" height="200" patternUnits="userSpaceOnUse">
                  <rect width="200" height="200" filter="url(#flapTexture)" opacity="0.12" fill="#d4c4a8" />
                </pattern>
              </defs>
              <path
                d="M 0 0 L 270 189 L 540 0 Z"
                fill="#f5f1e8"
                stroke="#e0d5c0"
                strokeWidth="0.5"
              />
              {/* Paper texture overlay on flap */}
              <path
                d="M 0 0 L 270 189 L 540 0 Z"
                fill="url(#paperPattern)"
                opacity="0.4"
              />
              {/* Soft shading for dimension */}
              <path
                d="M 0 0 L 270 189 L 540 0 Z"
                fill="rgba(120, 100, 80, 0.03)"
              />
            </svg>

            {/* Flap back face (visible when opened) */}
            <svg
              width="540"
              height="189"
              viewBox="0 0 540 189"
              className="absolute left-0 top-0"
              style={{
                backfaceVisibility: "hidden",
                transform: "rotateX(180deg)",
              }}
            >
              <path
                d="M 0 0 L 270 189 L 540 0 Z"
                fill="#ebe6da"
                stroke="#e0d5c0"
                strokeWidth="0.5"
              />
              {/* Interior texture */}
              <path
                d="M 0 0 L 270 189 L 540 0 Z"
                fill="url(#paperPattern)"
                opacity="0.3"
              />
            </svg>
          </motion.div>

          {/* Wax Seal */}
          <motion.div
            className="absolute left-1/2 top-[68px] -translate-x-1/2"
            initial={false}
            animate={{
              scale: isOpen ? 0 : 1,
              opacity: isOpen ? 0 : 1,
              rotateZ: isOpen ? 180 : 0,
            }}
            transition={{
              duration: 0.5,
              ease: [0.22, 0.61, 0.36, 1],
              delay: isOpen ? 0.5 : 0, // 500ms pause before seal breaks
            }}
          >
            <div className="relative h-12 w-12">
              {/* Wax seal - warm burgundy */}
              <div className="h-full w-full rounded-full bg-[#8b4a4a] shadow-[0_3px_12px_rgba(139,74,74,0.4),0_1px_4px_rgba(139,74,74,0.3),inset_0_-1px_3px_rgba(0,0,0,0.15),inset_0_1px_1px_rgba(255,255,255,0.1)]" />
              
              {/* Wax texture */}
              <div 
                className="absolute inset-0 rounded-full opacity-20"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg width='50' height='50' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='wax'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1.2' numOctaves='3'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='50' height='50' filter='url(%23wax)' opacity='0.5'/%3E%3C/svg%3E")`,
                  mixBlendMode: 'overlay',
                }}
              />
              
              {/* Embossed initial */}
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-[18px] font-serif font-bold text-[#f5f1e8] opacity-80" style={{ textShadow: '0 1px 2px rgba(0,0,0,0.2)' }}>
                  H
                </span>
              </div>

              {/* Wax highlight */}
              <div className="absolute left-[30%] top-[25%] h-3 w-3 rounded-full bg-white/15 blur-[2px]" />
            </div>
          </motion.div>

          {/* Content area hint */}
          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, delay: 0.3 }}
                className="absolute inset-x-8 bottom-8 top-24"
              >
                <div className="h-full w-full border border-dashed border-[#c4b5a0]/40" />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.button>

      {/* Extended content when open */}
      <AnimatePresence>
        {isOpen && children && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, delay: 0.4, ease: [0.32, 0.72, 0, 1] }}
            className="mt-8"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
