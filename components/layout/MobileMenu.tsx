"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect } from "react";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/work", label: "Work" },
  { href: "/contact", label: "Contact" },
];

const menuVariants = {
  closed: {
    opacity: 0,
    transition: {
      duration: 0.2,
      ease: [0.32, 0.72, 0, 1],
    },
  },
  open: {
    opacity: 1,
    transition: {
      duration: 0.3,
      ease: [0.32, 0.72, 0, 1],
    },
  },
};

const itemVariants = {
  closed: { opacity: 0, y: 10 },
  open: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.1 + i * 0.03,
      duration: 0.4,
      ease: [0.32, 0.72, 0, 1],
    },
  }),
};

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const pathname = usePathname();

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          variants={menuVariants}
          initial="closed"
          animate="open"
          exit="closed"
          className="fixed inset-0 z-modal bg-neutral-50/95 backdrop-blur-2xl md:hidden"
          style={{ WebkitBackdropFilter: "blur(40px)" }}
        >
          <div className="flex h-full flex-col">
            {/* Header */}
            <div className="flex h-[60px] items-center justify-between px-6">
              <span className="text-[22px] font-medium tracking-tight text-neutral-950">
                Menu
              </span>
              <button
                onClick={onClose}
                className="flex h-10 w-10 items-center justify-center"
                aria-label="Close"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  className="text-neutral-950"
                >
                  <line x1="4" y1="4" x2="16" y2="16" />
                  <line x1="16" y1="4" x2="4" y2="16" />
                </svg>
              </button>
            </div>

            {/* Navigation */}
            <nav className="flex flex-1 flex-col justify-center px-6">
              <ul className="space-y-1">
                {navLinks.map((link, i) => {
                  const isActive = pathname === link.href;

                  return (
                    <motion.li key={link.href} custom={i} variants={itemVariants}>
                      <Link
                        href={link.href}
                        onClick={onClose}
                        className={`block py-4 text-[32px] font-medium tracking-tight transition-all duration-200 ${
                          isActive
                            ? "text-neutral-950"
                            : "text-neutral-400 hover:text-neutral-950"
                        }`}
                      >
                        {link.label}
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>
            </nav>

            {/* Footer */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="border-t border-neutral-200/50 px-6 py-8"
            >
              <Link
                href="/contact"
                onClick={onClose}
                className="block text-center text-[13px] tracking-wide text-neutral-500 transition-colors duration-200 hover:text-neutral-950"
              >
                Get in Touch
              </Link>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
