"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";

interface PageWrapperProps {
  children: ReactNode;
  className?: string;
}

export function PageWrapper({ children, className = "" }: PageWrapperProps) {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3, ease: [0.32, 0.72, 0, 1] }}
      className={`min-h-screen ${className}`}
    >
      {/* Top spacing for fixed navigation */}
      <div className="h-[60px]" />

      {/* Page content */}
      {children}
    </motion.main>
  );
}
